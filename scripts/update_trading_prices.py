"""
Trading Multiple 차트용 일별 종가·상장주식수 수집 (KRX Open API) → data/trading_px_*.json

소스: KRX Open API 일별매매정보
  유가증권 stk_bydd_trd / 코스닥 ksq_bydd_trd  (헤더 AUTH_KEY, 날짜별 1콜 = 시장 전 종목)
  필드: TDD_CLSPRC(종가), CMPPREVDD_PRC(전일대비), LIST_SHRS(상장주식수)

산출 (data-snapshot 브랜치, 프론트는 회사 1곳 조회 시 recent + 해당 샤드 1개만 로드):
  trading_px_recent.json      당월(미마감 월) 전 종목. 매일 갱신
  trading_px_hist_NN.json     마감 월 누적 이력, 종목코드 샤드 NN = int(code, 36) % 40. 월 1회 갱신
  종목별 인코딩: {"c": [종가 | null, ...],           ← 파일의 dates 와 같은 순서
                 "s": [[i, 상장주식수], ...],       ← 변경 시점만
                 "a": [[i, 조정계수], ...]}         ← 액면분할·무상증자 등 (기준가/전일종가 ≠ 1 인 날)
  recent.last = {code: [최근 거래일, 종가, 전일대비, 상장주식수]}  ← 월이 바뀌어도 유지 (동종사 비교·현재가용)
  시가총액(t) = 종가(t) × 상장주식수(t)  — 원주가·원주식수 기준이라 분할 전후도 그대로 맞음

증분:
  recent 의 checked(마지막 확인 영업일 후보) 다음 평일 ~ 어제(KST) 만 조회.
  당일 종가는 다음날 반영되므로 어제까지. 어제가 빈 응답이면(공휴일 아님) 다음 실행에서 재시도.
  달이 바뀌면 마감된 월을 샤드로 이관 (샤드는 로컬 → 없으면 data-snapshot raw 에서 받음).

환경변수:
  KRX_API_KEY        KRX Open API 인증키 (없으면 경고 후 exit 0)
  GH_REPO            샤드 원격 조회용 (ConnectFinKorea/fin-visual)
  TRADING_PX_START   최초 수집 시작일 (기본 2023-11-01: 23.3Q LTM 최초 반영 직전)

push 대상 파일 목록은 data/_trading_px_changed.txt 에 기록 (래퍼가 읽어 한 커밋으로 push).
"""

import json
import os
import sys
import threading
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone

try:
    sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
except Exception:
    pass

KEY = (os.environ.get("KRX_API_KEY") or "").strip()
GH_REPO = (os.environ.get("GH_REPO") or "ConnectFinKorea/fin-visual").strip()
KST = timezone(timedelta(hours=9))
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(REPO_ROOT, "data")
RECENT = os.path.join(DATA_DIR, "trading_px_recent.json")
CHANGED = os.path.join(DATA_DIR, "_trading_px_changed.txt")
START = date.fromisoformat(os.environ.get("TRADING_PX_START") or "2023-11-01")
SHARDS = 40
WORKERS = 8                      # KRX 8개 동시요청 검증됨 (오류·제한 없음)
URLS = {"KOSPI": "https://data-dbg.krx.co.kr/svc/apis/sto/stk_bydd_trd",
        "KOSDAQ": "https://data-dbg.krx.co.kr/svc/apis/sto/ksq_bydd_trd"}


def shard_of(code):
    try:
        return int(code, 36) % SHARDS
    except ValueError:
        return 0


def hist_name(n):
    return f"trading_px_hist_{n:02d}.json"


def to_i(s):
    s = (s or "").replace(",", "").strip()
    try:
        return int(float(s))
    except ValueError:
        return None


# ---------------- KRX ----------------

_fail = [0]
_lock = threading.Lock()


def fetch_day(mkt, d):
    """→ list(rows) | None(실패)"""
    url = f"{URLS[mkt]}?basDd={d.strftime('%Y%m%d')}"
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"AUTH_KEY": KEY, "User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=60) as r:
                js = json.loads(r.read().decode("utf-8"))
            rows = js.get("OutBlock_1")
            if rows is None:
                raise ValueError(f"OutBlock_1 없음: {str(js)[:200]}")
            return rows
        except Exception as e:
            err = e
            time.sleep(2 * (attempt + 1))
    with _lock:
        _fail[0] += 1
    print(f"    WARN {mkt} {d} 실패: {err}")
    return None


def kr_holidays(years):
    """공휴일 + KRX 연말 휴장일(그해 마지막 평일: 23-12-29, 24-12-31, 25-12-31 실측 확인)"""
    h = set()
    try:
        import holidays
        for y in years:
            h |= set(holidays.KR(years=y).keys())
    except Exception:
        pass
    for y in years:
        d = date(y, 12, 31)
        while d.weekday() >= 5 or d in h:
            d -= timedelta(days=1)
        h.add(d)
    return h


# ---------------- 저장 구조 ----------------

def empty_block():
    return {"dates": [], "px": {}}


def append_day(blk, dstr, rows_by_code):
    """blk 에 하루 추가. rows_by_code: code → (close, cmp, shares)"""
    i = len(blk["dates"])
    blk["dates"].append(dstr)
    px = blk["px"]
    for code, (close, cmp_, shares) in rows_by_code.items():
        e = px.get(code)
        if e is None:
            e = px[code] = {"c": [None] * i, "s": [], "a": []}
        e["c"].append(close)
    for code, e in px.items():
        if len(e["c"]) < i + 1:
            e["c"].append(None)


def last_close(e, hist_e=None):
    for v in reversed(e["c"]):
        if v is not None:
            return v
    if hist_e:
        for v in reversed(hist_e["c"]):
            if v is not None:
                return v
    return None


def last_shares(e, hist_e=None):
    if e["s"]:
        return e["s"][-1][1]
    if hist_e and hist_e["s"]:
        return hist_e["s"][-1][1]
    return None


def main():
    t0 = time.time()
    if os.path.exists(CHANGED):
        os.remove(CHANGED)
    if not KEY:
        print("WARN: KRX_API_KEY 없음 — 주가 수집 건너뜀 (Railway 변수 추가 필요)")
        return 0
    now = datetime.now(KST)
    yesterday = now.date() - timedelta(days=1)

    recent = None
    if os.path.exists(RECENT):
        try:
            recent = json.load(open(RECENT, encoding="utf-8"))
        except Exception as e:
            print(f"  WARN: recent 읽기 실패 → 처음부터 수집 ({e})")
    if recent and recent.get("dates") is not None:
        checked = date.fromisoformat(recent["checked"])
        print(f"[*] 기존 recent: {recent['dates'][0] if recent['dates'] else '-'} ~ {checked} (이력 {recent.get('hist_end')})")
    else:
        recent = {"start": START.isoformat(), "hist_end": None, "shards": SHARDS, "checked": None,
                  "dates": [], "px": {}, "nm": {}, "mk": {}}
        checked = START - timedelta(days=1)
        print(f"[*] 최초 수집: {START} ~ {yesterday}")

    days = []
    d = checked + timedelta(days=1)
    while d <= yesterday:
        if d.weekday() < 5:
            days.append(d)
        d += timedelta(days=1)
    hol = kr_holidays({x.year for x in days} | {yesterday.year})
    print(f"[1] KRX 조회 대상 평일 {len(days)}일 × 2시장")

    # 40일 단위로 받아 날짜 순서대로 반영. 실패·미반영일에서 멈춤 (checked 는 연속 구간까지만 전진)
    added = 0
    new_checked = checked
    stop = False
    with ThreadPoolExecutor(max_workers=WORKERS) as ex:
        for c0 in range(0, len(days), 40):
            chunk = days[c0:c0 + 40]
            futs = {(m, x): ex.submit(fetch_day, m, x) for x in chunk for m in URLS}
            results = {k: f.result() for k, f in futs.items()}
            for x in chunk:
                r = apply_day(recent, x, results[("KOSPI", x)], results[("KOSDAQ", x)], x == yesterday and x not in hol)
                if r is None:
                    stop = True
                    break
                added += r
                new_checked = x
            if c0 and c0 % 200 == 0:
                print(f"    {new_checked} 까지 반영 ({time.time() - t0:.0f}s)")
            if stop:
                break
    recent["checked"] = new_checked.isoformat()
    print(f"    거래일 {added}일 추가, 확인 완료 {new_checked} ({time.time() - t0:.0f}s, 실패 {_fail[0]}건)")
    return finish(recent, added, now, t0)


def apply_day(recent, x, a, b, strict_empty):
    """하루 반영 → 1(거래일 추가) | 0(휴장일) | None(실패·미반영: 중단)"""
    if a is None or b is None:
        print(f"    {x} 조회 실패 → 여기서 중단 (다음 실행에서 재시도)")
        return None
    if not a and not b:
        if strict_empty:
            print(f"    {x} 빈 응답(공휴일 아님) — 아직 미반영으로 보고 다음 실행에서 재시도")
            return None
        return 0                     # 휴장일
    rows = {}
    for mkt, lst in (("KOSPI", a), ("KOSDAQ", b)):
        for r in lst:
            code = (r.get("ISU_CD") or "").strip()
            close = to_i(r.get("TDD_CLSPRC"))
            if not code or not close:
                continue
            rows[code] = (close, to_i(r.get("CMPPREVDD_PRC")) or 0, to_i(r.get("LIST_SHRS")))
            recent["nm"][code] = (r.get("ISU_NM") or "").strip()
            recent["mk"][code] = mkt
            recent.setdefault("last", {})[code] = [x.isoformat(), close, rows[code][1], rows[code][2]]
    i = len(recent["dates"])
    # 조정계수·주식수 변경 판정 (직전 종가는 recent → 없으면 이력 샤드 마지막 값)
    for code, (close, cmp_, shares) in rows.items():
        e = recent["px"].get(code)
        pc = last_close(e) if e else None
        ps = last_shares(e) if e else None
        if pc is None:
            h = _hist_entry(code, recent)
            pc = last_close({"c": []}, h) if h else None
        rows[code] = (close, cmp_, shares, pc, ps)
    append_day(recent, x.isoformat(), {c: v[:3] for c, v in rows.items()})
    for code, (close, cmp_, shares, pc, ps) in rows.items():
        e = recent["px"][code]
        if shares and shares != ps:          # recent 안에서 자기완결 (첫 등장 시 항상 기록)
            e["s"].append([i, shares])
        base = close - cmp_
        if pc and base > 0:
            f = base / pc
            if abs(f - 1) > 0.005:          # 0.5% 미만은 호가단위 반올림 잡음 (스팩 등)
                e["a"].append([i, round(f, 6)])
    return 1


def finish(recent, added, now, t0):
    changed = []
    if added or not os.path.exists(RECENT):
        changed.append("trading_px_recent.json")

    # ---- 마감 월 → 샤드 이관 ----
    cur_month = now.strftime("%Y-%m")
    cut = next((k for k, ds in enumerate(recent["dates"]) if ds[:7] >= cur_month), len(recent["dates"]))
    if cut > 0:
        roll_end = recent["dates"][cut - 1]
        print(f"[2] 마감 월 이관: {recent['dates'][0]} ~ {roll_end} → 샤드 {SHARDS}개")
        shards = {}
        for n in range(SHARDS):
            shards[n] = load_shard(n, recent.get("hist_end"))
            if shards[n] is None:
                print("  ABORT: 기존 샤드를 읽지 못해 이관 중단 (데이터 유실 방지). recent 만 저장")
                shards = None
                break
        if shards is not None:
            move_dates = recent["dates"][:cut]
            for n, sh in shards.items():
                sh["dates"].extend(move_dates)
                for code, e in sh["px"].items():
                    e["c"].extend([None] * cut)
            for code, e in recent["px"].items():
                sh = shards[shard_of(code)]
                base_i = len(sh["dates"]) - cut
                he = sh["px"].get(code)
                if he is None:
                    he = sh["px"][code] = {"c": [None] * len(sh["dates"]), "s": [], "a": []}
                he["c"][base_i:base_i + cut] = e["c"][:cut]
                for i, v in e["s"]:
                    if i < cut and (not he["s"] or he["s"][-1][1] != v):
                        he["s"].append([i + base_i, v])
                he["a"].extend([[i + base_i, v] for i, v in e["a"] if i < cut])
                e["c"] = e["c"][cut:]
                e["s"] = [[i - cut, v] for i, v in e["s"] if i >= cut]
                e["a"] = [[i - cut, v] for i, v in e["a"] if i >= cut]
            recent["dates"] = recent["dates"][cut:]
            # 당월 거래가 없는 종목(상장폐지 등)은 recent 에서 제거, 남는 종목은 주식수를 0번 위치에 다시 기록
            keep = {}
            for code, e in recent["px"].items():
                if not any(v is not None for v in e["c"]):
                    continue
                he = shards[shard_of(code)]["px"].get(code)
                if (not e["s"] or e["s"][0][0] != 0) and he and he["s"]:
                    e["s"].insert(0, [0, he["s"][-1][1]])
                keep[code] = e
            recent["px"] = keep
            recent["hist_end"] = roll_end
            for n, sh in shards.items():
                sh["end"] = roll_end
                sh["shard"] = n
                sh["shards"] = SHARDS
                write_json(os.path.join(DATA_DIR, hist_name(n)), sh)
                changed.append(hist_name(n))
            if "trading_px_recent.json" not in changed:
                changed.append("trading_px_recent.json")

    recent["updated"] = now.isoformat(timespec="seconds")
    recent["shards"] = SHARDS
    write_json(RECENT, recent)
    if changed:
        with open(CHANGED, "w", encoding="utf-8") as f:
            f.write(" ".join(changed))
    size = os.path.getsize(RECENT) / 1e6
    print(f"\n저장: recent {len(recent['dates'])}일·{len(recent['px']):,}종목 ({size:.1f}MB), 이력 끝 {recent['hist_end']}"
          f" | push 대상 {len(changed)}개 | {time.time() - t0:.0f}s")
    return 0 if _fail[0] == 0 else (0 if added else 1)


_hist_cache = {}


def _hist_entry(code, recent):
    """신규 진입 종목의 직전 종가·주식수를 이력 샤드에서 (월 경계 직후 recent 가 비었을 때)"""
    if not recent.get("hist_end"):
        return None
    n = shard_of(code)
    if n not in _hist_cache:
        _hist_cache[n] = load_shard(n, recent["hist_end"]) or {"px": {}}
    return _hist_cache[n]["px"].get(code)


def load_shard(n, hist_end):
    """로컬 data/ → 없으면 data-snapshot raw. 이력이 아직 없으면(hist_end None) 빈 샤드"""
    p = os.path.join(DATA_DIR, hist_name(n))
    if os.path.exists(p):
        try:
            sh = json.load(open(p, encoding="utf-8"))
            if sh.get("end") == hist_end:
                return sh
        except Exception:
            pass
    if hist_end is None:
        return empty_block()
    url = f"https://raw.githubusercontent.com/{GH_REPO}/data-snapshot/{hist_name(n)}"
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            sh = json.loads(r.read().decode("utf-8"))
        if sh.get("end") != hist_end:
            print(f"    WARN: 샤드 {n} end={sh.get('end')} ≠ recent.hist_end={hist_end}")
            return None
        return sh
    except Exception as e:
        print(f"    WARN: 샤드 {n} 원격 조회 실패 {e}")
        return None


def write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, path)


if __name__ == "__main__":
    sys.exit(main())
