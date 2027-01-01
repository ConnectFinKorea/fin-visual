"""
Trading Multiple(PER · EV/EBITDA)용 DART 데이터 수집 → data/trading_fin.json

소스 (모두 OpenDART, 종목별 반복 호출 대신 '일괄다운로드' 위주로 접속량 최소화):
  1) 재무정보 일괄다운로드 (웹, 로그인 불필요)
     분기별 전 상장사 재무상태표(BS)·손익(PL)·현금흐름표(CF) 묶음 zip
  2) XBRL 주석 일괄다운로드 (웹)
     감가상각비·무형자산상각비 — 현금흐름표 본문에 없는 회사(대형주 다수)는 주석에만 있음
  3) list.json (API)        정기보고서 최초 접수일 = Trailing 분모가 바뀌는 날 (정정 제외)
  4) stockTotqySttus (API)  보통주·우선주 발행/자기/유통주식수 (최신 보고서)

계산:
  YTD = 보고서 당기 누적값 (연간보고서는 연간값)
  LTM(Y,q) = YTD(Y,q) + FY(Y-1) - YTD(Y-1,q)     (q=4 이면 FY 그대로)
  → 23.3Q 부터 LTM 산출 (22.3Q 누적·22년 연간은 23년 보고서의 전기 비교값 사용)
  연결 재무제표 우선, 없으면 별도. 금액 단위 백만원.

증분 (Railway 'Monthly DART/M' 에서 매월 실행):
  - 재무제표 묶음(분기당 수 MB)은 매번 전체 재처리
  - 주석 묶음(분기당 수백 MB)은 처음 보는 분기 또는 최근 4개 분기 중 파일이 바뀐 분기만 재처리,
    나머지는 기존 trading_fin.json 에 저장된 감가상각비 재사용
  - 접수일은 마지막 저장 접수일 -20일부터만 조회
  - 주식수는 최신 보고서가 새로 생긴 회사만 재조회

접속량 관리 (DART IP 차단 방지):
  - 웹 다운로드: 순차, 요청 간 3초 이상
  - API: 전역 초당 4건 이하, 동시 3스레드
  - 에러 페이지 / status 020(한도) / 연속 실패 시 즉시 중단 (재시도 루프로 두드리지 않음)

환경변수:
  DART_API_KEY (또는 OPENDART_API_KEY)   OpenDART 인증키
  TRADING_CACHE_DIR      다운로드 캐시 폴더 (기본 data/_trading_cache)
  TRADING_KEEP_NOTES=1   주석 zip 보관 (기본: 파싱 후 삭제, 파싱 결과만 캐시)
  TRADING_SKIP_SHARES=1  주식수 단계 생략 (테스트용)
  TRADING_SKIP_FILED=1   접수일 단계 생략 (테스트용)
  TRADING_PERIODS        처리할 분기 제한, 예: 2026_3Q,2026_2Q (테스트용)
  TRADING_OUT            산출 경로 (기본 data/trading_fin.json, 테스트용)
"""

import http.cookiejar
import io
import json
import os
import re
import sys
import threading
import time
import urllib.parse
import urllib.request
import zipfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date, datetime, timedelta, timezone

os.environ["PYTHONIOENCODING"] = "utf-8"
try:
    sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
except Exception:
    pass

API_KEY = (os.environ.get("DART_API_KEY") or os.environ.get("OPENDART_API_KEY") or "").strip()

KST = timezone(timedelta(hours=9))
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(REPO_ROOT, "data")
OUT_PATH = os.environ.get("TRADING_OUT") or os.path.join(DATA_DIR, "trading_fin.json")
CACHE_DIR = os.environ.get("TRADING_CACHE_DIR") or os.path.join(DATA_DIR, "_trading_cache")
KEEP_NOTES = os.environ.get("TRADING_KEEP_NOTES", "") == "1"
SKIP_SHARES = os.environ.get("TRADING_SKIP_SHARES", "") == "1"
SKIP_FILED = os.environ.get("TRADING_SKIP_FILED", "") == "1"
ONLY_PERIODS = {p.strip() for p in os.environ.get("TRADING_PERIODS", "").split(",") if p.strip()}

FIRST = (2023, 3)            # LTM 산출 시작 분기 (3년 추이 차트용)
NOTE_RECENT = 4              # 증분 시 파일명이 바뀌면 재처리할 최근 분기 수
NOTE_PARSE_VER = 2           # 주석 파싱 규칙이 바뀌면 올림 (파싱 캐시 무효화)
WEB = "https://opendart.fss.or.kr"
API = "https://opendart.fss.or.kr/api/"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
WEB_GAP = 3.0                # DART 웹 요청 간 최소 간격(초)
API_RATE = 4.0               # OpenDART API 전역 초당 호출 상한
API_WORKERS = 3
UNIT = 1_000_000             # 백만원

QMAP = {"FQ": 1, "HY": 2, "TQ": 3, "FY": 4}
REPRT = {1: "11013", 2: "11012", 3: "11014", 4: "11011"}
FIN_KEYS = ("금융기타", "보험", "은행", "증권")


class Abort(Exception):
    """DART 응답 이상 — 즉시 중단"""


def pkey(y, q):
    return f"{y}.{q}Q"


def parse_pkey(s):
    y, q = s.split(".")
    return int(y), int(q[0])


def prev_period(y, q):
    return (y, q - 1) if q > 1 else (y - 1, 4)


def num(s):
    if s is None:
        return None
    s = s.strip().replace(",", "")
    if not s or s == "-":
        return None
    neg = s.startswith("(") and s.endswith(")")
    s = s.strip("()")
    try:
        v = float(s)
    except ValueError:
        return None
    return -v if neg else v


def minus_year(d):
    """'YYYY-MM-DD' 1년 전 (2/29 → 2/28)"""
    y, m, dd = int(d[:4]), int(d[5:7]), int(d[8:10])
    if m == 2 and dd == 29:
        dd = 28
    return f"{y - 1:04d}-{m:02d}-{dd:02d}"


# ============================ DART 웹 (일괄다운로드) ============================

class DartWeb:
    def __init__(self):
        self.cj = http.cookiejar.CookieJar()
        self.op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.cj))
        self.op.addheaders = [("User-Agent", UA)]
        self.last = 0.0

    def _open(self, path, referer=None, xhr=False, timeout=60):
        gap = time.time() - self.last
        if gap < WEB_GAP:
            time.sleep(WEB_GAP - gap)
        req = urllib.request.Request(WEB + path)
        if referer:
            req.add_header("Referer", WEB + referer)
        if xhr:
            req.add_header("X-Requested-With", "XMLHttpRequest")
        try:
            return self.op.open(req, timeout=timeout)
        finally:
            self.last = time.time()

    def text(self, path, referer=None, xhr=False):
        with self._open(path, referer, xhr) as r:
            return r.read().decode("utf-8", "replace")

    def download(self, path, dest, referer):
        tmp = dest + ".part"
        with self._open(path, referer, timeout=900) as r, open(tmp, "wb") as f:
            while True:
                chunk = r.read(1 << 20)
                if not chunk:
                    break
                f.write(chunk)
        if not zipfile.is_zipfile(tmp):
            head = open(tmp, "rb").read(300).decode("utf-8", "replace")
            os.remove(tmp)
            raise Abort(f"zip 이 아닌 응답 (에러 페이지 추정) — 즉시 중단: {path}\n{head[:200]}")
        os.replace(tmp, dest)

    def list_stmt_files(self):
        self.text("/disclosureinfo/fnltt/dwld/main.do")
        html = self.text("/disclosureinfo/fnltt/dwld/list.do", "/disclosureinfo/fnltt/dwld/main.do", xhr=True)
        out = {}
        for y, d, kind, fn in re.findall(
                r"download_ext002\('(\d{4})','(FQ|HY|TQ|FY)',\s*'(BS|PL|CF|CE)',\s*'([^']+\.zip)'\)", html):
            out[(int(y), QMAP[d], kind)] = fn
        if not out:
            raise Abort("재무정보 일괄다운로드 목록이 비어 있음 — 페이지 구조 변경 또는 차단 의심")
        return out

    def list_note_files(self):
        self.text("/disclosureinfo/fnltt/xbrlnote/main.do")
        html = self.text("/disclosureinfo/fnltt/xbrlnote/list.do", "/disclosureinfo/fnltt/xbrlnote/main.do", xhr=True)
        out = {}
        for path, y, q in re.findall(r'href="(/xbrlNote/(\d{4})_(\d)Q_\d+\.zip)"', html):
            out[(int(y), int(q))] = path
        if not out:
            raise Abort("주석 일괄다운로드 목록이 비어 있음 — 페이지 구조 변경 또는 차단 의심")
        return out


# ============================ OpenDART API ============================

class RateLimiter:
    def __init__(self, rate):
        self.gap = 1.0 / rate
        self.lock = threading.Lock()
        self.next = 0.0

    def wait(self):
        with self.lock:
            now = time.time()
            t = max(now, self.next)
            self.next = t + self.gap
        if t > now:
            time.sleep(t - now)


_LIMIT = RateLimiter(API_RATE)
_FAILS = [0]
_FAIL_LOCK = threading.Lock()
_STOP = threading.Event()


def api(endpoint, **params):
    """OpenDART API 호출. 000 → dict, 013(데이터 없음) → None. 한도/연속 실패 → Abort"""
    if _STOP.is_set():
        raise Abort("이전 오류로 중단됨")
    params["crtfc_key"] = API_KEY
    url = API + endpoint + "?" + urllib.parse.urlencode(params)
    _LIMIT.wait()
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as r:
            js = json.loads(r.read().decode("utf-8"))
    except Exception as e:
        with _FAIL_LOCK:
            _FAILS[0] += 1
            if _FAILS[0] >= 8:
                _STOP.set()
                raise Abort(f"OpenDART 연속 실패 {_FAILS[0]}회 — 차단/장애 의심, 즉시 중단 ({e})")
        return None
    with _FAIL_LOCK:
        _FAILS[0] = 0
    st = js.get("status")
    if st == "000":
        return js
    if st == "013":
        return None
    if st in ("020", "011", "012", "901"):
        _STOP.set()
        raise Abort(f"OpenDART status {st} {js.get('message')} — 즉시 중단")
    return None


# ============================ 상장사 유니버스 ============================

def load_universe():
    """stock_code → corp_code. listed_stocks.json > industry_mapping.json > CORPCODE.xml"""
    m = {}
    for fn in ("listed_stocks.json", "industry_mapping.json"):
        p = os.path.join(DATA_DIR, fn)
        if os.path.exists(p):
            try:
                js = json.load(open(p, encoding="utf-8"))
                for c in js.get("companies", []):
                    sc, cc = (c.get("stock_code") or "").strip(), (c.get("corp_code") or "").strip()
                    if sc and cc:
                        m.setdefault(sc, cc)
            except Exception as e:
                print(f"  WARN: {fn} 읽기 실패 {e}")
    p = os.path.join(DATA_DIR, "CORPCODE.xml")
    if os.path.exists(p):
        xml = open(p, encoding="utf-8", errors="replace").read()
        for blk in re.findall(r"<list>(.*?)</list>", xml, re.S):
            a = re.search(r"<corp_code>(\d+)</corp_code>", blk)
            b = re.search(r"<stock_code>\s*([0-9A-Z]{6})\s*</stock_code>", blk)
            if a and b:
                m.setdefault(b.group(1), a.group(1))
    return m


# ============================ 재무제표 묶음 파싱 ============================

PL_CODES = {
    "rev": ("ifrs-full_Revenue",),
    "op":  ("dart_OperatingIncomeLoss",),
    "ni":  ("ifrs-full_ProfitLoss",),
    "nio": ("ifrs-full_ProfitLossAttributableToOwnersOfParent",),
}
PL_LABELS = {
    "rev": re.compile(r"^(매출액|영업수익|수익\(매출액\)|매출)$"),
    "op":  re.compile(r"^영업(이익|손익|손실|이익\(손실\))$"),
    "ni":  re.compile(r"^(당기|분기|반기)순(이익|손익|손실|이익\(손실\))$"),
}
CF_CODES = {
    "cf_da":   ("ifrs-full_AdjustmentsForDepreciationAndAmortisationExpense",),
    "cf_dep":  ("ifrs-full_AdjustmentsForDepreciationExpense",),
    "cf_am":   ("ifrs-full_AdjustmentsForAmortisationExpense",),
    "cf_rou":  ("dart_AdjustmentsForDepreciationRightofuseAssets",),
    "cf_ip":   ("dart_AdjustmentsForDepreciationInvestmentProperty",),
}
CF_LABELS = {
    "cf_dep": re.compile(r"^(유형자산)?감가상각비(에대한조정|조정)?$"),
    "cf_am":  re.compile(r"^무형자산(상각비|상각)(에대한조정|조정)?$"),
    "cf_rou": re.compile(r"^사용권자산(감가)?상각비(에대한조정|조정)?$"),
    "cf_ip":  re.compile(r"^투자부동산(감가)?상각비(에대한조정|조정)?$"),
}
BS_CODES = {
    "cash":   ("ifrs-full_CashAndCashEquivalents",),
    "sti":    ("ifrs-full_ShorttermDepositsNotClassifiedAsCashEquivalents",),
    "nci":    ("ifrs-full_NoncontrollingInterests",),
    "eqo":    ("ifrs-full_EquityAttributableToOwnersOfParent",),
    "eq":     ("ifrs-full_Equity",),
}
BS_LABELS = {
    "cash": re.compile(r"^현금및현금성자산$"),
    "sti":  re.compile(r"^단기금융상품$"),
    "nci":  re.compile(r"^비지배(주주)?지분$"),
}
DEBT_LEASE = {"ifrs-full_CurrentLeaseLiabilities", "ifrs-full_NoncurrentLeaseLiabilities", "ifrs-full_LeaseLiabilities",
              "dart_CurentPortionOfFinanceLeaseLiabilities", "dart_NonCurrentFinanceLeaseLiabilities"}
DEBT_BOND = {"ifrs-full_NoncurrentPortionOfNoncurrentBondsIssued", "ifrs-full_BondsIssued", "dart_BondsIssuedNominalValue",
             "dart_ConvertibleBonds", "dart_ConvertibleBondsNet", "dart_CurrentPortionOfConvertibleBonds",
             "dart_CurrentBondsIssued", "ifrs-full_CurrentBondsIssuedAndCurrentPortionOfNoncurrentBondsIssued",
             "dart_CurrentPortionOfNoncurrentBondsIssued", "dart_ExchangeableBonds", "dart_ExchangeableBondsNet",
             "dart_CurrentPortionOfExchangeableBond", "dart_BondWithWarrant", "dart_CurrentPortionOfBondWithWarrant"}
DEBT_BORROW = {"ifrs-full_ShorttermBorrowings", "ifrs-full_CurrentPortionOfLongtermBorrowings", "ifrs-full_LongtermBorrowings",
               "dart_LongTermBorrowingsGross", "ifrs-full_NoncurrentPortionOfNoncurrentLoansReceived",
               "ifrs-full_CurrentLoansReceivedAndCurrentPortionOfNoncurrentLoansReceived",
               "ifrs-full_CurrentBorrowingsAndCurrentPortionOfNoncurrentBorrowings", "dart_CurrentLoansReceived",
               "dart_CurrentPortionOfNoncurrentLoansReceived", "ifrs-full_Borrowings",
               "ifrs-full_OtherCurrentBorrowingsAndCurrentPortionOfOtherNoncurrentBorrowings", "ifrs-full_OtherBorrowings",
               "ifrs-full_LoansReceived", "ifrs-full_NoncurrentPortionOfOtherNoncurrentBorrowings",
               "dart_NoncurrentLoansReceived", "ifrs-full_NoncurrentPortionOfNoncurrentBorrowings"}
# 이자부 부채가 아닌 조정·평가 항목 (라벨 매칭 시 제외)
DEBT_EXCL = re.compile(r"할인|조정|할증|이자|보증|예수|충당|파생|미지급|상환권|계약|매입|비율|이연|전환권|평가|상환손실|발행비")


def debt_kind(code, label):
    if code in DEBT_LEASE:
        return "lease"
    if code in DEBT_BOND:
        return "bond"
    if code in DEBT_BORROW:
        return "borrow"
    if DEBT_EXCL.search(label):
        return None
    if "리스부채" in label:
        return "lease"
    if "사채" in label:
        return "bond"
    if re.search(r"차입금|차입부채|유동성장기부채", label):
        return "borrow"
    return None


def col_index(hdr):
    h = [x.strip().replace(" ", "") for x in hdr]

    def find(pred):
        for i in range(12, len(h)):
            if h[i] and pred(h[i]):
                return i
        return None

    cur = (find(lambda x: x.startswith("당기") and "누적" in x) or find(lambda x: x == "당기")
           or find(lambda x: x.startswith("당기") and "3개월" not in x))
    prev = (find(lambda x: x.startswith("전기") and "누적" in x)
            or find(lambda x: x.startswith("전기") and x not in ("전기", "전기말") and "3개월" not in x))
    pfy = find(lambda x: x in ("전기", "전기말"))
    return cur, prev, pfy


def zip_members(zpath):
    z = zipfile.ZipFile(zpath)
    for info in z.infolist():
        nm = info.filename if (info.flag_bits & 0x800) else info.filename.encode("cp437").decode("cp949", "replace")
        yield z, info, nm


def market_of(s):
    if "유가" in s:
        return "KOSPI"
    if "코스닥" in s:
        return "KOSDAQ"
    if "코넥스" in s:
        return "KONEX"
    return s


class Store:
    def __init__(self):
        self.flow = defaultdict(lambda: defaultdict(lambda: defaultdict(dict)))   # code→fs→(y,q)→field→(rank,v)
        self.bs = defaultdict(lambda: defaultdict(lambda: defaultdict(dict)))
        self.meta = defaultdict(lambda: {"name": "", "mkt": "", "fin": False, "end": {}})

    @staticmethod
    def put(d, field, rank, v):
        if v is None:
            return
        cur = d.get(field)
        if cur is None or rank < cur[0]:
            d[field] = (rank, v)


def parse_stmt_zip(st, zpath, y, q, kind):
    for z, info, nm in zip_members(zpath):
        if "_04_" in nm and kind == "CF" and any(k in nm for k in FIN_KEYS):
            continue   # 금융업 현금흐름표는 열 구성이 달라 감가상각비 추출 대상 아님
        fs = "C" if "연결" in nm else "S"
        fin = any(k in nm for k in FIN_KEYS)
        with z.open(info) as f:
            t = io.TextIOWrapper(f, encoding="cp949", errors="replace")
            hdr = t.readline().rstrip("\r\n").split("\t")
            ci, pi, fi = col_index(hdr)
            if ci is None:
                print(f"    WARN: 당기 열 없음 {nm} {hdr[12:]}")
                continue
            blocks = defaultdict(list)          # BS: 회사별 행 순서 보존 (부채 합계행 판정용)
            for line in t:
                r = line.rstrip("\r\n").split("\t")
                if len(r) <= ci:
                    continue
                sc = r[1].strip().strip("[]")
                if not sc:
                    continue
                m = st.meta[sc]
                m["name"] = m["name"] or r[2].strip()
                m["mkt"] = m["mkt"] or market_of(r[3])
                if fin:
                    m["fin"] = True
                end = r[7].strip()
                if end:
                    m["end"].setdefault((y, q), end)
                    m["end"].setdefault((y - 1, q), minus_year(end))
                code, raw = r[10].strip(), r[11]
                label = raw.strip().replace(" ", "")
                cur = num(r[ci])
                prv = num(r[pi]) if pi is not None and pi < len(r) else None
                pfy = num(r[fi]) if fi is not None and fi < len(r) else None

                if kind == "PL":
                    for field, codes in PL_CODES.items():
                        rank = None
                        if code in codes:
                            rank = 0
                        elif field in PL_LABELS and not code.startswith("ifrs-full_ProfitLossAttributable") \
                                and PL_LABELS[field].match(label):
                            rank = 0.5
                        if rank is None:
                            continue
                        st.put(st.flow[sc][fs][(y, q)], field, rank, cur)
                        if q < 4:
                            st.put(st.flow[sc][fs][(y - 1, q)], field, rank + 1, prv)
                        else:
                            st.put(st.flow[sc][fs][(y - 1, 4)], field, rank + 1, pfy)
                elif kind == "CF":
                    for field, codes in CF_CODES.items():
                        rank = 0 if code in codes else (0.5 if field in CF_LABELS and CF_LABELS[field].match(label) else None)
                        if rank is None:
                            continue
                        st.put(st.flow[sc][fs][(y, q)], field, rank, cur)
                        if q < 4:
                            st.put(st.flow[sc][fs][(y - 1, q)], field, rank + 1, prv)
                        else:
                            st.put(st.flow[sc][fs][(y - 1, 4)], field, rank + 1, pfy)
                elif kind == "BS":
                    for field, codes in BS_CODES.items():
                        rank = 0 if code in codes else (0.5 if field in BS_LABELS and BS_LABELS[field].match(label) else None)
                        if rank is None:
                            continue
                        st.put(st.bs[sc][fs][(y, q)], field, rank, cur)
                        st.put(st.bs[sc][fs][(y - 1, 4)], field, rank + 1, pfy)
                    depth = len(raw) - len(raw.lstrip(" "))
                    blocks[sc].append((depth, debt_kind(code, label), cur, pfy))
            if kind == "BS":
                for sc, blk in blocks.items():
                    for col, key, rank in ((2, (y, q), 0), (3, (y - 1, 4), 1)):
                        sums = debt_sums(blk, col)
                        if sums is None:
                            continue
                        d = st.bs[sc][fs][key]
                        for k, v in sums.items():
                            st.put(d, k, rank, v)


def debt_sums(blk, col):
    """하위에 다른 부채 행이 있는 행(합계행)은 제외하고 말단 행만 합산"""
    if all(b[col] is None for b in blk):
        return None
    sums = {"borrow": 0.0, "bond": 0.0, "lease": 0.0}
    n = len(blk)
    for i, b in enumerate(blk):
        d, k, v = b[0], b[1], b[col]
        if not k or v is None:
            continue
        j = i + 1
        child = False
        while j < n and blk[j][0] > d:
            if blk[j][1]:
                child = True
                break
            j += 1
        if not child:
            sums[k] += v
    return sums


# ============================ 주석 묶음 파싱 (감가상각비) ============================

NOTE_EL = {
    "adj_da": "ifrs-full_AdjustmentsForDepreciationAndAmortisationExpense",
    "adj_dep": "ifrs-full_AdjustmentsForDepreciationExpense",
    "adj_am": "ifrs-full_AdjustmentsForAmortisationExpense",
    "adj_rou": "dart_AdjustmentsForDepreciationRightofuseAssets",
    "adj_ip": "dart_AdjustmentsForDepreciationInvestmentProperty",
    "exp_da": "ifrs-full_DepreciationAndAmortisationExpense",
    "exp_dep": "ifrs-full_DepreciationExpense",
    "exp_am": "ifrs-full_AmortisationExpense",
    "ppe": "ifrs-full_DepreciationPropertyPlantAndEquipment",
    "ppe_rou": "ifrs-full_DepreciationPropertyPlantAndEquipmentIncludingRightofuseAssets",
    "rou": "ifrs-full_DepreciationRightofuseAssets",
    "ip": "ifrs-full_DepreciationInvestmentProperty",
    "int": "ifrs-full_AmortisationIntangibleAssetsOtherThanGoodwill",
}
# 잔액(instant) — 재무상태표 본문에 '금융부채' 합계만 있는 회사(LG디스플레이 등)의 차입금·사채·리스 보완용
NOTE_BS_EL = {
    "n_loans": ("ifrs-full_LoansReceived",),
    "n_st": ("ifrs-full_ShorttermBorrowings", "ifrs-full_CurrentLoansReceived"),
    "n_cpl": ("ifrs-full_CurrentPortionOfLongtermBorrowings", "ifrs-full_CurrentPortionOfNoncurrentLoansReceived",
              "ifrs-full_CurrentPortionOfOtherNoncurrentBorrowings"),
    "n_lt": ("ifrs-full_LongtermBorrowings", "ifrs-full_NoncurrentPortionOfNoncurrentLoansReceived",
             "ifrs-full_NoncurrentPortionOfOtherNoncurrentBorrowings"),
    "n_bond": ("ifrs-full_BondsIssued",),
    "n_bond_c": ("ifrs-full_CurrentBondsIssuedAndCurrentPortionOfNoncurrentBondsIssued",),
    "n_bond_nc": ("ifrs-full_NoncurrentPortionOfNoncurrentBondsIssued",),
    "n_lease": ("ifrs-full_LeaseLiabilities",),
    "n_lease_c": ("ifrs-full_CurrentLeaseLiabilities",),
    "n_lease_nc": ("ifrs-full_NoncurrentLeaseLiabilities",),
}
EL2KEY = {v: k for k, v in NOTE_EL.items()}
BSEL2KEY = {e: k for k, els in NOTE_BS_EL.items() for e in els}
CS_AXIS = "ifrs-full_ConsolidatedAndSeparateFinancialStatementsAxis"
# 합계로 취급하는 (축, 멤버) — '보고금액' 멤버는 차원 없는 값과 같음 (현금흐름 조정 주석이 주로 사용)
NEUTRAL_AXES = {("ifrs-full_CarryingAmountAccumulatedDepreciationAmortisationAndImpairmentAndGrossCarryingAmountAxis",
                 "dart_ReportedAmountMember")}


def months_between(a, b):
    da = date.fromisoformat(a)
    db = date.fromisoformat(b) + timedelta(days=1)
    return round((db - da).days / 30.4375)


def parse_note_zip(zpath, y, q):
    """→ {cik: {"rd": 'YYYY-MM-DD', "sub": 'YYYY-MM-DD', "v": {fs: {"Y.qQ": {key: (rank, value)}}}}}"""
    z = zipfile.ZipFile(zpath)
    sub = {}
    with z.open("sub.tsv") as f:
        t = io.TextIOWrapper(f, encoding="utf-8", errors="replace")
        t.readline()
        for line in t:
            p = line.rstrip("\r\n").split("\t")
            if len(p) >= 3 and p[1]:
                sub[p[0]] = (f"{p[1][:4]}-{p[1][4:6]}-{p[1][6:8]}", p[2][:10])
    vals = defaultdict(list)
    with z.open("val.tsv") as f:
        t = io.TextIOWrapper(f, encoding="utf-8", errors="replace")
        t.readline()
        for line in t:
            p = line.split("\t", 8)
            if len(p) < 8:
                continue
            k = EL2KEY.get(p[2]) or BSEL2KEY.get(p[2])
            if not k:
                continue
            v = num(p[7])
            if v is None:
                continue
            vals[(p[0], p[4])].append((k, abs(v)))
    ctx = {}
    with z.open("cntxt.tsv") as f:
        t = io.TextIOWrapper(f, encoding="utf-8", errors="replace")
        t.readline()
        for line in t:
            p = line.rstrip("\r\n").split("\t")
            if len(p) < 10:
                continue
            key = (p[0], p[2])
            if key not in vals:
                continue
            c = ctx.setdefault(key, {"axes": set(), "mem": set(), "s": p[8], "e": p[9],
                                     "i": p[10] if len(p) > 10 else ""})
            if p[3] and (p[3], p[5]) not in NEUTRAL_AXES:
                c["axes"].add(p[3])
                c["mem"].add(p[5])
    out = {}
    for (cik, cid), lst in vals.items():
        c = ctx.get((cik, cid))
        if not c or cik not in sub:
            continue
        if c["axes"] - {CS_AXIS}:
            continue          # 부문·자산종류 등 다른 차원이 붙은 값은 합계가 아님
        if "ifrs-full_SeparateMember" in c["mem"]:
            fs = "S"
        elif "ifrs-full_ConsolidatedMember" in c["mem"]:
            fs = "C"
        else:
            fs = "U"
        rd = sub[cik][0]
        if c["s"] and c["e"]:                      # 기간(flow): 감가상각비
            lst = [(k, v) for k, v in lst if k in NOTE_EL]
            mon = months_between(c["s"], c["e"])
            if c["e"] == rd and mon == 3 * q:
                per, rank = (y, q), 0
            elif c["e"] == minus_year(rd) and mon == 3 * q:
                per, rank = (y - 1, q), 1
            else:
                continue
        elif c["i"] == rd:                         # 시점(instant): 당기말 차입금·사채·리스
            lst = [(k, v) for k, v in lst if k in NOTE_BS_EL]
            per, rank = (y, q), 0
        else:
            continue
        if not lst:
            continue
        o = out.setdefault(cik, {"rd": rd, "sub": sub[cik][1], "v": {}})
        d = o["v"].setdefault(fs, {}).setdefault(pkey(*per), {})
        for k, v in lst:
            if k not in d or rank < d[k][0] or (rank == d[k][0] and v > d[k][1]):
                d[k] = (rank, v)
    return out


def pick_da(g):
    """감가상각비 합계 선택 → (da, dep, am, src) | None.  g(key) → 값 또는 None"""
    if g("cf_da"):
        return g("cf_da"), None, None, "cf:da"
    if g("cf_dep"):
        dep = g("cf_dep") + (g("cf_rou") or 0) + (g("cf_ip") or 0)
        am = g("cf_am") or g("adj_am") or g("exp_am") or g("int") or g("prev_am") or 0
        return dep + am, dep, am, "cf:dep+am"
    if g("adj_da"):
        return g("adj_da"), None, None, "note:adj_da"
    if g("adj_dep"):
        dep = g("adj_dep") + (g("adj_rou") or 0) + (g("adj_ip") or 0)
        am = g("adj_am") or g("exp_am") or g("int") or 0
        return dep + am, dep, am, "note:adj"
    if g("exp_da"):
        return g("exp_da"), None, None, "note:exp_da"
    if g("exp_dep"):
        dep = g("exp_dep")
        am = g("exp_am") or g("int") or 0
        return dep + am, dep, am, "note:exp"
    ppe = g("ppe_rou") or ((g("ppe") or 0) + (g("rou") or 0))
    if ppe:
        dep = ppe + (g("ip") or 0)
        am = g("int") or 0
        return dep + am, dep, am, "note:movement"
    if g("prev_da"):                 # 이번에 재파싱하지 않은 분기: 직전 산출물 값 (출처 표기 유지)
        return g("prev_da"), g("prev_dep"), g("prev_am"), g("prev_src")
    return None


def note_debt(g):
    """주석 잔액 → (borrow, bond, lease). 같은 금액이 여러 태그로 중복 기재되므로 그룹 내 최댓값 사용"""
    parts = [g("n_st"), g("n_cpl"), g("n_lt")]
    comp = sum(x or 0 for x in parts) if any(x is not None for x in parts) else None
    borrow = max([x for x in (g("n_loans"), comp) if x is not None], default=None)
    bc = [g("n_bond_c"), g("n_bond_nc")]
    bsum = sum(x or 0 for x in bc) if any(x is not None for x in bc) else None
    bond = g("n_bond") if g("n_bond") is not None else bsum
    lc = [g("n_lease_c"), g("n_lease_nc")]
    lsum = sum(x or 0 for x in lc) if any(x is not None for x in lc) else None
    lease = g("n_lease") if g("n_lease") is not None else lsum
    if borrow is None and bond is None:          # 이번에 재파싱하지 않은 분기: 직전 산출물 값
        borrow, bond = g("prev_borrow"), g("prev_bond")
    if lease is None:
        lease = g("prev_lease")
    return borrow, bond, lease


# ============================ 접수일 (list.json) ============================

RPT_RE = re.compile(r"(사업보고서|반기보고서|분기보고서)\s*\((\d{4})\.(\d{2})\)")


def fetch_filings(since, until):
    """→ {(corp_code, 'YYYY-MM'): 'YYYY-MM-DD'} 최초 원본 접수일 (정정 제외, 없으면 정정 포함 최초)"""
    orig, anyd = {}, {}
    d0 = since
    calls = 0
    while d0 <= until:
        d1 = min(d0 + timedelta(days=89), until)
        for cls in ("Y", "K", "N"):
            page = 1
            while True:
                js = api("list.json", bgn_de=d0.strftime("%Y%m%d"), end_de=d1.strftime("%Y%m%d"),
                         pblntf_ty="A", corp_cls=cls, page_no=page, page_count=100)
                calls += 1
                if not js:
                    break
                for it in js.get("list", []):
                    nm = it.get("report_nm", "")
                    m = RPT_RE.search(nm)
                    if not m:
                        continue
                    key = (it.get("corp_code", ""), f"{m.group(2)}-{m.group(3)}")
                    rd = it.get("rcept_dt", "")
                    rd = f"{rd[:4]}-{rd[4:6]}-{rd[6:8]}"
                    if key not in anyd or rd < anyd[key]:
                        anyd[key] = rd
                    if not nm.lstrip().startswith("[") and (key not in orig or rd < orig[key]):
                        orig[key] = rd
                if page >= int(js.get("total_page", 1)):
                    break
                page += 1
        print(f"    접수일 {d0}~{d1} 누적 {len(anyd):,}건 (API {calls}회)")
        d0 = d1 + timedelta(days=1)
    for k, v in anyd.items():
        orig.setdefault(k, v)
    return orig


# ============================ 주식수 (stockTotqySttus) ============================

def to_int(s):
    s = (s or "").replace(",", "").strip()
    return int(s) if s.isdigit() else None


def fetch_shares(corp_code, periods_desc):
    """최신 보고서부터 최대 3개 시도. → {"p": 'Y.qQ', "c": [발행,자기,유통], "pf": [...]} | None"""
    for (y, q) in periods_desc[:3]:
        js = api("stockTotqySttus.json", corp_code=corp_code, bsns_year=str(y), reprt_code=REPRT[q])
        if not js:
            continue
        com = tot = None
        for it in js.get("list", []):
            row = [to_int(it.get("istc_totqy")), to_int(it.get("tesstk_co")), to_int(it.get("distb_stock_co"))]
            se = (it.get("se") or "").replace(" ", "")
            if se == "합계":
                tot = row
            elif com is None and ("보통주" in se or se.startswith("의결권있는")):
                # '보통주' / '의결권이있는주식(보통주)' / '의결권 있는 주식' 등 (우선주 = 합계 - 보통주)
                com = row
        if com and com[0]:
            if com[1] is None:
                com[1] = 0
            if com[2] is None:
                com[2] = com[0] - com[1]
            pf = None
            if tot and tot[0] and tot[0] > com[0]:
                pf = [tot[0] - com[0], max((tot[1] or 0) - com[1], 0), None]
                pf[2] = pf[0] - pf[1]
            return {"p": pkey(y, q), "c": com, "pf": pf}
    return None


# ============================ 메인 ============================

def main():
    t0 = time.time()
    now = datetime.now(KST)
    if not API_KEY:
        print("ERROR: DART_API_KEY(또는 OPENDART_API_KEY) 없음")
        return 1
    os.makedirs(CACHE_DIR, exist_ok=True)
    prev = {}
    if os.path.exists(OUT_PATH):
        try:
            prev = json.load(open(OUT_PATH, encoding="utf-8"))
            print(f"[*] 기존 trading_fin.json: {len(prev.get('companies', {})):,}개사 (증분 모드)")
        except Exception as e:
            print(f"  WARN: 기존 산출물 읽기 실패 → 전체 수집 ({e})")
            prev = {}
    pman = prev.get("manifest", {})

    web = DartWeb()
    print("[1] 일괄다운로드 목록 조회")
    stmt_files = web.list_stmt_files()
    note_files = web.list_note_files()
    periods = sorted({(y, q) for (y, q, k) in stmt_files if (y, q) >= FIRST})
    if ONLY_PERIODS:
        periods = [p for p in periods if f"{p[0]}_{p[1]}Q" in ONLY_PERIODS]
    print(f"    재무제표 분기 {len(periods)}개: {pkey(*periods[0])} ~ {pkey(*periods[-1])}"
          f" | 주석 분기 {len([p for p in note_files if p >= FIRST])}개")

    # ---- 2) 재무제표 묶음 (BS/PL/CF) ----
    print("[2] 재무제표 묶음 다운로드·파싱")
    st = Store()
    manifest = {"stmt": {}, "note": dict(pman.get("note", {}))}
    stmt_dir = os.path.join(CACHE_DIR, "stmt")
    os.makedirs(stmt_dir, exist_ok=True)
    for (y, q) in periods:
        names = []
        for kind in ("BS", "PL", "CF"):
            fn = stmt_files.get((y, q, kind))
            if not fn:
                print(f"    {pkey(y, q)} {kind} 파일 없음")
                continue
            dest = os.path.join(stmt_dir, fn)
            if not os.path.exists(dest):
                for old in os.listdir(stmt_dir):          # 같은 분기·종류 구버전 정리
                    if old.startswith(f"{y}_{q}Q_{kind}_"):
                        os.remove(os.path.join(stmt_dir, old))
                web.download(f"/cmm/downloadFnlttZip.do?fl_nm={fn}", dest, "/disclosureinfo/fnltt/dwld/main.do")
                print(f"    받음 {fn} ({os.path.getsize(dest) / 1e6:.1f}MB)")
            parse_stmt_zip(st, dest, y, q, kind)
            names.append(fn)
        manifest["stmt"][f"{y}_{q}Q"] = names
    print(f"    파싱 완료: {len(st.meta):,}개 종목 ({time.time() - t0:.0f}s)")

    # ---- 3) 주석 묶음 (감가상각비) ----
    print("[3] 주석 묶음(감가상각비)")
    univ = load_universe()
    cc2sc = {}
    for sc in st.meta:
        cc = univ.get(sc)
        if cc:
            cc2sc[cc] = sc
    notes = defaultdict(lambda: defaultdict(lambda: defaultdict(dict)))   # sc→fs→(y,q)→key→(rank,v)
    sub_dates = {}                                                       # (sc,(y,q)) → 제출일 (접수일 보조)
    # 기존 산출물의 주석 기반 값 재사용 — 이번에 다시 파싱하지 않은 분기의 보완용 (prev_* 키는 최후 순위)
    cols = prev.get("cols", [])
    if cols:
        ix = {c: i for i, c in enumerate(cols)}
        mu = lambda x: None if x is None else x * UNIT
        for sc, co in prev.get("companies", {}).items():
            for row in co.get("q", []):
                d = notes[sc][row[ix["fs"]]][parse_pkey(row[ix["p"]])]
                src = row[ix["da_src"]] or ""
                if src.startswith("note") and row[ix["da"]] is not None:
                    d["prev_da"], d["prev_dep"], d["prev_am"] = (5, mu(row[ix["da"]])), (5, mu(row[ix["dep"]])), (5, mu(row[ix["am"]]))
                    d["prev_src"] = (5, src)
                elif src == "cf:dep+am" and row[ix["am"]]:
                    d["prev_am"] = (5, mu(row[ix["am"]]))     # 본문 감가상각비 + 주석 무형자산상각비
                dsrc = (row[ix["debt_src"]] if "debt_src" in ix else None) or ""
                if dsrc == "note":
                    d["prev_borrow"], d["prev_bond"] = (5, mu(row[ix["borrow"]])), (5, mu(row[ix["bond"]]))
                if "note" in dsrc and row[ix["lease"]] is not None:
                    d["prev_lease"] = (5, mu(row[ix["lease"]]))
    note_dir = os.path.join(CACHE_DIR, "note")
    os.makedirs(note_dir, exist_ok=True)
    recent = set(periods[-NOTE_RECENT:])
    for (y, q) in periods:
        path = note_files.get((y, q))
        if not path:
            print(f"    {pkey(y, q)} 주석 파일 없음")
            continue
        fn = path.rsplit("/", 1)[1]
        cache_json = os.path.join(note_dir, fn.replace(".zip", f".v{NOTE_PARSE_VER}.json"))
        done_before = pman.get("note", {}).get(f"{y}_{q}Q")
        if prev and done_before and (done_before == fn or (y, q) not in recent) and not os.path.exists(cache_json):
            continue          # 기존 산출물 값 재사용
        if os.path.exists(cache_json):
            parsed = json.load(open(cache_json, encoding="utf-8"))
        else:
            zp = os.path.join(note_dir, fn)
            if not os.path.exists(zp):
                web.download(path, zp, "/disclosureinfo/fnltt/xbrlnote/main.do")
                print(f"    받음 {fn} ({os.path.getsize(zp) / 1e6:.0f}MB)")
            tp = time.time()
            parsed = parse_note_zip(zp, y, q)
            json.dump(parsed, open(cache_json, "w", encoding="utf-8"), ensure_ascii=False)
            print(f"    파싱 {fn}: {len(parsed):,}개사 ({time.time() - tp:.0f}s)")
            if not KEEP_NOTES:
                os.remove(zp)
        for cik, o in parsed.items():
            sc = cc2sc.get(cik)
            if not sc:
                continue
            sub_dates[(sc, (y, q))] = o["sub"]
            for fs, per_map in o["v"].items():
                for pk, kv in per_map.items():
                    d = notes[sc][fs][parse_pkey(pk)]
                    for k, (rank, v) in kv.items():
                        Store.put(d, k, rank, v)
        manifest["note"][f"{y}_{q}Q"] = fn

    # ---- 4) 접수일 ----
    filings = {}
    if not SKIP_FILED:
        print("[4] 정기보고서 접수일 (list.json)")
        last = None
        if cols:
            ix = {c: i for i, c in enumerate(cols)}
            for co in prev.get("companies", {}).values():
                for row in co.get("q", []):
                    f = row[ix["filed"]]
                    if f and (last is None or f > last):
                        last = f
        since = (date.fromisoformat(last) - timedelta(days=20)) if last else date(FIRST[0], 10, 1)
        filings = fetch_filings(since, now.date())
        # 기존 접수일 유지 (조회 구간 밖)
        if cols:
            ix = {c: i for i, c in enumerate(cols)}
            for sc, co in prev.get("companies", {}).items():
                cc = co.get("cc")
                for row in co.get("q", []):
                    if row[ix["filed"]] and row[ix["end"]]:
                        filings.setdefault((cc, row[ix["end"]][:7]), row[ix["filed"]])

    # ---- 5) 회사별 조립 ----
    print("[5] 회사별 YTD·LTM·재무상태 조립")
    first_row = (FIRST[0] - 1, FIRST[1])       # 22.3Q (LTM 계산용 비교값부터 저장)
    COLS = ["p", "end", "filed", "fs",
            "rev", "op", "ni", "nio", "da", "dep", "am",
            "ltm_rev", "ltm_op", "ltm_ni", "ltm_nio", "ltm_da", "ltm_ebitda",
            "cash", "sti", "borrow", "bond", "lease", "debt", "nci", "eqo", "eq",
            "da_src", "debt_src"]
    companies = {}
    stats = defaultdict(int)
    for sc, meta in st.meta.items():
        fsets = st.flow.get(sc, {})
        latest = periods[-1]
        sbs = st.bs.get(sc, {})
        keys = sorted({k for fs in ("C", "S") for k in list(fsets.get(fs, {}).keys()) + list(sbs.get(fs, {}).keys())
                       if k >= first_row})
        # 연결 우선: 회사의 최근 2개 분기 중 연결 손익이 있으면 연결
        own = [k for k in keys if any("ni" in fsets.get(f, {}).get(k, {}) for f in ("C", "S"))][-2:]
        main_fs = "C" if any("ni" in fsets.get("C", {}).get(k, {}) for k in own) else "S"
        if main_fs == "S" and not fsets.get("S") and not sbs.get("S"):
            main_fs = "C"
        other = "S" if main_fs == "C" else "C"

        def fs_score(f, k):
            if "ni" in fsets.get(f, {}).get(k, {}):
                return 2
            return 1 if (fsets.get(f, {}).get(k) or sbs.get(f, {}).get(k)) else 0
        ytd = {}       # (y,q) → dict
        for k in keys:
            fs = main_fs if fs_score(main_fs, k) >= fs_score(other, k) else other
            fl = fsets.get(fs, {}).get(k, {})
            g = lambda f: fl[f][1] if f in fl else None
            vals = {f: g(f) for f in ("rev", "op", "ni", "nio")}
            if fs == "S" and vals["nio"] is None:
                vals["nio"] = vals["ni"]                 # 별도재무제표: 비지배 없음
            nd = notes.get(sc, {})
            nmap = {}
            for nfs in (fs, "U"):
                for kk, (rank, v) in nd.get(nfs, {}).get(k, {}).items():
                    if kk not in nmap:
                        nmap[kk] = v

            def gg(key):
                if key.startswith("cf_"):
                    x = g(key)
                    return abs(x) if x is not None else None
                return nmap.get(key)
            pk_ = pick_da(gg)
            if pk_:
                vals["da"], vals["dep"], vals["am"], vals["src"] = pk_
            else:
                vals["da"] = vals["dep"] = vals["am"] = vals["src"] = None
            bsd = sbs.get(fs, {}).get(k, {}) or sbs.get(main_fs, {}).get(k, {})
            for f in ("cash", "sti", "borrow", "bond", "lease", "nci", "eqo", "eq"):
                vals[f] = bsd[f][1] if f in bsd else None
            # 차입금: 본문 말단행 → 본문에 차입금·사채가 없으면 주석 잔액 / 리스부채가 본문에 없으면 주석
            nb, nbo, nl = note_debt(lambda key: nmap.get(key))
            dsrc = "bs" if any(vals[f] is not None for f in ("borrow", "bond", "lease")) else None
            if not (vals["borrow"] or vals["bond"]) and (nb or nbo):
                vals["borrow"], vals["bond"] = nb or 0, nbo or 0
                dsrc = "note"
            if not vals["lease"] and nl:
                vals["lease"] = nl
                dsrc = "note" if dsrc == "note" else "bs+note_lease"
            vals["dsrc"] = dsrc
            vals["fs"] = fs
            ytd[k] = vals

        def ltm(k, f):
            y, q = k
            a = ytd.get(k, {}).get(f)
            if q == 4:
                return a
            b, c = ytd.get((y - 1, 4), {}).get(f), ytd.get((y - 1, q), {}).get(f)
            if a is None or b is None or c is None:
                return None
            return a + b - c

        cc = univ.get(sc)
        rows = []
        for k in keys:
            v = ytd[k]
            end = meta["end"].get(k)
            filed = None
            if end:
                filed = filings.get((cc, end[:7])) if cc else None
                if not filed and k >= FIRST:
                    filed = sub_dates.get((sc, k))
            lt = {f: ltm(k, f) for f in ("rev", "op", "ni", "nio", "da")}
            ebitda = lt["op"] + lt["da"] if lt["op"] is not None and lt["da"] is not None else None
            debt = None
            if any(v[f] is not None for f in ("borrow", "bond", "lease")):
                debt = sum(v[f] or 0 for f in ("borrow", "bond", "lease"))
            mm = lambda x: None if x is None else round(x / UNIT)
            rows.append([pkey(*k), end, filed, v["fs"],
                         mm(v["rev"]), mm(v["op"]), mm(v["ni"]), mm(v["nio"]), mm(v["da"]), mm(v["dep"]), mm(v["am"]),
                         mm(lt["rev"]), mm(lt["op"]), mm(lt["ni"]), mm(lt["nio"]), mm(lt["da"]), mm(ebitda),
                         mm(v["cash"]), mm(v["sti"]), mm(v["borrow"]), mm(v["bond"]), mm(v["lease"]), mm(debt),
                         mm(v["nci"]), mm(v["eqo"]), mm(v["eq"]), v["src"], v["dsrc"]])
        if not rows:
            continue
        co = {"n": meta["name"], "cc": cc, "mkt": meta["mkt"], "fin": 1 if meta["fin"] else 0, "fs": main_fs, "q": rows}
        old = prev.get("companies", {}).get(sc, {})
        if old.get("sh"):
            co["sh"] = old["sh"]
        if old.get("sh_try"):
            co["sh_try"] = old["sh_try"]
        companies[sc] = co
        last_row = rows[-1]
        if parse_pkey(last_row[0]) == latest:
            stats["latest"] += 1
            stats["ltm_nio"] += last_row[COLS.index("ltm_nio")] is not None
            stats["ltm_ebitda"] += last_row[COLS.index("ltm_ebitda")] is not None
            stats["debt"] += last_row[COLS.index("debt")] is not None
            stats["filed"] += last_row[COLS.index("filed")] is not None

    # ---- 6) 주식수 ----
    if not SKIP_SHARES:
        print("[6] 주식수 (stockTotqySttus)")
        todo = []
        for sc, co in companies.items():
            if not co.get("cc") or co["mkt"] not in ("KOSPI", "KOSDAQ", "KONEX"):
                continue
            pers = [parse_pkey(r[0]) for r in co["q"] if r[COLS.index("filed")] and parse_pkey(r[0]) >= FIRST]
            if not pers:
                continue
            pers.sort(reverse=True)
            if co.get("sh_try") == pkey(*pers[0]) and co.get("sh"):
                continue
            todo.append((sc, co["cc"], pers))
        print(f"    조회 대상 {len(todo):,}개사 (최대 {len(todo) * 2:,}회 호출)")
        done = 0
        with ThreadPoolExecutor(max_workers=API_WORKERS) as ex:
            futs = {ex.submit(fetch_shares, cc, pers): (sc, pers) for sc, cc, pers in todo}
            try:
                for fu in as_completed(futs):
                    sc, pers = futs[fu]
                    res = fu.result()
                    companies[sc]["sh_try"] = pkey(*pers[0])
                    if res:
                        companies[sc]["sh"] = res
                    done += 1
                    if done % 300 == 0:
                        print(f"    {done:,}/{len(todo):,} ({time.time() - t0:.0f}s)")
            except Abort as e:
                print(f"  ABORT: {e}")
                for f in futs:
                    f.cancel()
        stats["shares"] = sum(1 for co in companies.values() if co.get("sh"))

    out = {
        "generated_at": now.isoformat(),
        "source": "OpenDART 재무정보 일괄다운로드(BS/PL/CF) + XBRL 주석 일괄다운로드 + list.json + stockTotqySttus",
        "unit": "백만원",
        "first_ltm_period": pkey(*FIRST),
        "latest_period": pkey(*periods[-1]),
        "notes": {
            "ytd": "rev·op·ni·nio·da·dep·am = 보고서 당기 누적(연간은 연간)",
            "ltm": "YTD(Y,q) + FY(Y-1) - YTD(Y-1,q), ltm_ebitda = ltm_op + ltm_da",
            "bs": "분기말 잔액. debt = borrow(차입금) + bond(사채·CB·EB·BW) + lease(리스부채), 합계행 제외 말단 합산",
            "fs": "C=연결, S=별도 (연결 우선)",
            "filed": "정기보고서 최초 원본 접수일 (정정 제외)",
            "sh": "c/pf = 보통주/우선주 [발행주식총수, 자기주식, 유통주식수], p = 기준 보고서",
            "da_src": "cf:* = 현금흐름표 본문, note:* = XBRL 주석",
            "debt_src": "bs = 재무상태표 본문, note = 본문에 차입금 행이 없어 주석 잔액 사용, bs+note_lease = 리스부채만 주석",
        },
        "manifest": manifest,
        "cols": COLS,
        "companies": companies,
    }
    tmp = OUT_PATH + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, OUT_PATH)
    n = stats["latest"] or 1
    print(f"\n저장: {OUT_PATH} ({os.path.getsize(OUT_PATH) / 1e6:.1f}MB, {len(companies):,}개사)")
    print(f"  최신분기 {pkey(*periods[-1])} 보유 {stats['latest']:,}개사 | LTM 지배순이익 {stats['ltm_nio'] / n:.0%}"
          f" · LTM EBITDA {stats['ltm_ebitda'] / n:.0%} · 차입금 {stats['debt'] / n:.0%} · 접수일 {stats['filed'] / n:.0%}"
          f" | 주식수 {stats.get('shares', 0):,}개사 | {time.time() - t0:.0f}s")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Abort as e:
        print(f"ABORT: {e}")
        sys.exit(2)
