"""
trading_fin.json(8MB, 파이프라인 원본) → 사이트(Valuation > Equity > Trading)용 경량 파일

  trading_idx.json     검색·KPI·동종 산업 비교: 회사별 기본정보 + 주식수 + 최근 LTM 행 2개
  trading_q_NN.json    추이 차트 분모: 회사별 LTM 분기 이력 (40샤드, 주가 샤드와 같은 규칙 int(code,36)%40)

행(ROW_COLS):
  p 분기 · end 분기말 · filed 정기보고서 접수일 · fe 1=접수일 추정(법정기한: 분기·반기 45일, 사업보고서 90일)
  fs C/S · ltm_* 최근 4개 분기 합 · cash/sti/borrow/bond/lease/debt/nci 분기말 잔액 · da_src/debt_src 출처
  nio_src "ni" = 지배주주순이익 미표시 행을 당기순이익으로 채움 (별도재무제표, 또는 분기말 비지배지분 0 인 연결 —
          비지배지분이 없으면 지배주주순이익 = 당기순이익)
  금액 단위 백만원 (trading_fin.json 그대로)

사용: python scripts/build_trading_web.py   (update_trading.py 직후, run_monthly_dart.sh 3단계)
"""

import json
import os
import re
import sys
from datetime import date, timedelta, datetime, timezone

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(REPO_ROOT, "data")
SRC = os.path.join(DATA_DIR, "trading_fin.json")
IDX = os.path.join(DATA_DIR, "trading_idx.json")
SHARDS = 40
KST = timezone(timedelta(hours=9))

ROW_COLS = ["p", "end", "filed", "fe", "fs", "ltm_rev", "ltm_op", "ltm_nio", "ltm_da", "ltm_ebitda",
            "cash", "sti", "borrow", "bond", "lease", "debt", "nci", "da_src", "debt_src", "nio_src"]
CODE_RE = re.compile(r"^[0-9A-Z]{6}$")


def shard_of(code):
    return int(code, 36) % SHARDS


def q_name(n):
    return f"trading_q_{n:02d}.json"


def est_filed(p, end):
    """접수일이 없는 행(스팩·비12월 결산·조회 누락 등) → 법정 제출기한으로 추정"""
    try:
        d = date.fromisoformat(end)
    except Exception:
        return None
    return (d + timedelta(days=90 if p.endswith("4Q") else 45)).isoformat()


def main():
    if not os.path.exists(SRC):
        print("ERROR: data/trading_fin.json 없음")
        return 1
    src = json.load(open(SRC, encoding="utf-8"))
    C = src["cols"]
    ix = {c: i for i, c in enumerate(C)}
    first = src.get("first_ltm_period") or "2023.3Q"
    ltm_keys = ["ltm_rev", "ltm_op", "ltm_nio", "ltm_da", "ltm_ebitda"]
    bs_keys = ["cash", "sti", "borrow", "bond", "lease", "debt", "nci"]

    idx = {}
    shards = {n: {} for n in range(SHARDS)}
    n_rows = n_est = 0
    for code, co in src["companies"].items():
        if not CODE_RE.match(code or ""):
            continue
        rows = []
        for r in co.get("q", []):
            p = r[ix["p"]]
            if p < first:
                continue
            if all(r[ix[k]] is None for k in ltm_keys + bs_keys):
                continue
            filed, fe = r[ix["filed"]], 0
            if not filed:
                filed, fe = est_filed(p, r[ix["end"]]), 1
                if not filed:
                    continue
            nio_src = None
            no_nci = r[ix["nci"]] == 0 or (r[ix["nci"]] is None and r[ix["eq"]] is not None
                                            and r[ix["eq"]] == r[ix["eqo"]])   # 자본총계 = 지배기업 소유주지분
            if r[ix["ltm_nio"]] is None and r[ix["ltm_ni"]] is not None and (r[ix["fs"]] == "S" or no_nci):
                nio_src = "ni"
            row = []
            for k in ROW_COLS:
                if k == "filed":
                    row.append(filed)
                elif k == "fe":
                    row.append(fe)
                elif k == "nio_src":
                    row.append(nio_src)
                elif k == "ltm_nio" and nio_src:
                    row.append(r[ix["ltm_ni"]])
                else:
                    row.append(r[ix[k]])
            rows.append(row)
            n_rows += 1
            n_est += fe
        if not rows:
            continue
        rows.sort(key=lambda x: x[0])
        sh = co.get("sh") or {}
        c, pf = sh.get("c"), sh.get("pf")
        idx[code] = {
            "n": co["n"], "m": co["mkt"], "f": co.get("fin", 0),
            "sh": ([*(c or [None, None, None]), *(pf or [None, None, None]), sh.get("p")] if (c or pf) else None),
            "r": rows[-2:],
        }
        shards[shard_of(code)][code] = rows

    gen = datetime.now(KST).isoformat(timespec="seconds")
    meta = {"generated_at": gen, "source_generated_at": src.get("generated_at"),
            "latest_period": src.get("latest_period"), "first_ltm_period": first,
            "unit": src.get("unit", "백만원"), "shards": SHARDS, "cols": ROW_COLS}
    out = {**meta, "sh_cols": ["c_issued", "c_treasury", "c_out", "pf_issued", "pf_treasury", "pf_out", "report"],
           "companies": idx}
    write_json(IDX, out)
    for n, comp in shards.items():
        write_json(os.path.join(DATA_DIR, q_name(n)), {**meta, "shard": n, "companies": comp})

    sz = os.path.getsize(IDX) / 1e6
    tot = sum(os.path.getsize(os.path.join(DATA_DIR, q_name(n))) for n in range(SHARDS)) / 1e6
    print(f"trading_idx.json {len(idx):,}개사 ({sz:.2f}MB) · trading_q_NN.json {SHARDS}개 ({tot:.1f}MB)"
          f" · LTM 행 {n_rows:,} (접수일 추정 {n_est:,})")
    return 0


def write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, path)


if __name__ == "__main__":
    sys.exit(main())
