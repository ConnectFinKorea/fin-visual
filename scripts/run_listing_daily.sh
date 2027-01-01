#!/bin/bash
# Railway 'Listing/Daily' 진입점. 매일 23:00 KST(=14:00 UTC) cron 으로 실행.
# 1) KIND 에서 신규상장/상장폐지(최근 3개월, 스팩 제외)를 수집 → data/listing.json
# 2) KRX 일별 종가·상장주식수 (Trading Multiple 차트용) → data/trading_px_*.json
# → data-snapshot 브랜치 push. (무료 Railway 서비스 한도로 일별 작업을 이 서비스에 통합)
#
# 필요 환경변수:
#   GH_PAT       data-snapshot push용 GitHub PAT
#   GH_REPO      ConnectFinKorea/fin-visual
#   KRX_API_KEY  KRX Open API 인증키 (없으면 2단계만 경고 후 건너뜀)
#
# 동작:
#   - 최초 실행: data-snapshot 에 listing.json 이 없어 3개월 전체를 부트스트랩.
#   - 이후 매일: 기존 listing.json 을 읽어 "당일" 자료만 병합, 3개월 초과분은 잘라냄.

set -u

echo "================================================================"
echo "[Listing/Daily] 시작 $(date -u +%Y-%m-%dT%H:%M:%SZ)"
echo "================================================================"

EXIT=0
echo "[1/2] 신규상장/상장폐지 (KIND)"
if python scripts/update_listing.py; then
  bash scripts/push_to_snapshot.sh listing.json
else
  echo "  WARN: listing 수집 실패 — push 건너뜀"
  EXIT=1
fi

echo ""
echo "[2/2] Trading 일별 주가 (KRX Open API)"
bash scripts/fetch_from_snapshot.sh trading_px_recent.json
if python scripts/update_trading_prices.py; then
  if [ -s data/_trading_px_changed.txt ]; then
    # 평소엔 recent 1개, 월이 바뀐 첫 실행엔 이력 샤드 40개까지 한 커밋으로 push
    bash scripts/push_to_snapshot.sh $(cat data/_trading_px_changed.txt)
  fi
else
  echo "  WARN: 주가 수집 실패 — 다음 실행에서 이어서 수집"
  EXIT=1
fi

echo ""
echo "[Listing/Daily] 종료 $(date -u +%Y-%m-%dT%H:%M:%SZ)"
exit $EXIT
