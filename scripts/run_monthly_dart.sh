#!/bin/bash
# Railway 'Monthly DART/M' 통합 파이프라인 진입점.
# 매월 1일 cron으로 실행되어 industry_mapping → revenue → financial_status → trading_fin 순서로 갱신.
# 각 단계는 독립 실패 모드: 앞 단계가 실패해도 다음 단계는 진행함.
# 마지막 단계 종료 코드를 그대로 리턴.

set -u

echo "================================================================"
echo "[Monthly DART/M] 시작 $(date -u +%Y-%m-%dT%H:%M:%SZ)"
echo "================================================================"

# 0. 외부 의존 데이터 (data-snapshot 브랜치)를 data/ 폴더로 수신.
#    listed_stocks.json: Revenue/Financial이 universe로 사용.
#    industry_mapping.json: fetch_dart_industry.py 실패 시 fallback으로 보존.
echo ""
echo "[0/3] 의존 데이터 수신"
bash scripts/fetch_from_snapshot.sh listed_stocks.json industry_mapping.json trading_fin.json

# 1. Industry Mapping — DART corpCode.xml + company.json 산업코드 → KSIC 11차 매핑.
#    Financials보다 먼저 돌려서 신규 상장사가 후속 단계에 즉시 반영되도록.
echo ""
echo "================================================================"
echo "[1/3] Industry Mapping (DART corpCode.xml + KSIC 11차)"
echo "================================================================"
if python scripts/fetch_dart_industry.py; then
  bash scripts/push_to_snapshot.sh industry_mapping.json
else
  echo "  WARN: industry_mapping 실패 — 직전 매핑 유지하고 다음 단계 진행"
fi

# 2. Financials (통합) — 종목당 fnlttSinglAcntAll 보고서를 한 번만 호출해
#    매출(분기/반기/연간 단독) + 재무상태표/손익계산서 연말값을 동시 추출.
#    (구 update_revenue.py + update_financial_status.py 의 중복 호출 제거판)
#    한도 도달/저성공 시에도 exit 0 (cron 'crashed' 제거 방지). 자체 self-heal·재개 내장.
echo ""
echo "================================================================"
echo "[2/3] Financials (매출 + BS/IS 통합, DART fnlttSinglAcntAll)"
echo "================================================================"
LAST_EXIT=0
if python scripts/update_financials.py; then
  bash scripts/push_to_snapshot.sh revenue.json
  bash scripts/push_to_snapshot.sh financial_status.json
else
  echo "  WARN: financials 실패 (치명적 오류)"
  LAST_EXIT=1
fi

# 3. Trading (PER · EV/EBITDA Trailing 분모) — OpenDART 재무정보·XBRL 주석 '일괄다운로드' 묶음으로
#    전 상장사 분기 손익·감가상각비·순차입금·비지배지분 + 정기보고서 접수일 + 주식수.
#    직전 trading_fin.json 을 받아 증분 처리 (주석 묶음은 새 분기/최근 4분기 변경분만 재처리).
#    DART 웹 요청 간 3초, API 초당 4건, 에러 페이지·한도 응답 시 즉시 중단.
echo ""
echo "================================================================"
echo "[3/3] Trading (DART 일괄다운로드 → trading_fin.json)"
echo "================================================================"
if python scripts/update_trading.py; then
  # 사이트용 경량 파일 (trading_idx.json + trading_q_NN.json 40샤드) — 바뀐 파일만 커밋됨
  if python scripts/build_trading_web.py; then
    bash scripts/push_to_snapshot.sh trading_fin.json trading_idx.json $(cd data && ls trading_q_*.json)
  else
    echo "  WARN: 사이트용 파일 생성 실패 — trading_fin.json 만 push"
    bash scripts/push_to_snapshot.sh trading_fin.json
  fi
else
  echo "  WARN: trading 실패 — 직전 trading_fin.json 유지"
  LAST_EXIT=1
fi

echo ""
echo "[Monthly DART/M] 종료 $(date -u +%Y-%m-%dT%H:%M:%SZ)"
exit $LAST_EXIT
