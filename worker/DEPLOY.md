# FinVisual Market Worker 배포 가이드

메모 보드(`fin-visual.com/memo/board`)의 저장 API를 제공하는 Cloudflare Worker입니다.

- 엔드포인트: `GET/POST /api/memos`, `PUT/DELETE /api/memos/{id}`
- 주소: `https://api.fin-visual.com/api/memos` (커스텀 도메인, `app.js`의 `MEMO_API`)
- 저장소: Cloudflare KV `MARKET_KV`, 키 `memos` (JSON 배열)
- Cron 없음

> **이력 (2026-12-29):** 처음에는 5분마다 네이버 금융 시세를 수집해 `/api/snapshot`으로 제공했으나,
> 2026-05-04부터 사이트는 GitHub `data-snapshot` 브랜치의 `snapshot.json`(현재 Railway 생성)을 사용한다.
> 결과가 쓰이지 않는 수집이 무료 요금제 CPU 한도(10ms)를 초과해 Cron·수집 코드를 제거했다.

---

## 배포

```bash
cd "C:\Users\gmyhs\Desktop\MYSITE\Github\worker"
wrangler login        # 로그인 만료 시 (브라우저 열림)
wrangler deploy
```

배포 전 확인만 하려면 `wrangler deploy --dry-run`.

## Cron 관련 주의

`wrangler.toml`은 `[triggers] crons = []` 로 둔다.
`crons` 항목을 아예 지우면 `wrangler deploy`가 Cloudflare에 이미 등록된 Cron을 **그대로 둔다**.
빈 배열이어야 배포 시 기존 Cron이 삭제된다.

## 확인

```bash
curl https://api.fin-visual.com/api/memos
wrangler tail         # 실시간 로그
```

## 트러블슈팅

### CORS 오류
- Worker 응답 헤더에 `Access-Control-Allow-Origin: *` 이미 설정됨
- 그래도 막히면 브라우저 콘솔에서 정확한 메시지 확인
