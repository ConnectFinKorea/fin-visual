/**
 * FinVisual Market Worker — 메모 보드 API 전용
 *
 * 역할:
 *   메모 보드(fin-visual.com/memo/board)의 저장소. Cloudflare KV(binding: MARKET_KV, 키 "memos")
 *
 * 엔드포인트:
 *   GET/POST   /api/memos
 *   PUT/DELETE /api/memos/{id}
 *
 * 이력: 2026-12-29 5분 Cron 네이버 시세 수집(/api/snapshot·/api/refresh·/api/health) 제거.
 *   사이트 시세는 Railway가 만드는 snapshot.json(data-snapshot 브랜치)을 사용하며,
 *   이 수집은 결과가 쓰이지 않으면서 무료 요금제 CPU 한도를 초과하고 있었음.
 */

export default {
  // ====== HTTP Endpoint ======
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    // ====== Memo board (개발 아이디어 보드, 인증 없음) ======
    // 저장: KV 키 "memos" 에 JSON 배열. 모든 기기가 같은 데이터를 읽고 씀.
    if (url.pathname === "/api/memos" || url.pathname.startsWith("/api/memos/")) {
      return handleMemos(request, url, env, cors);
    }

    return new Response(
      "FinVisual Market Worker\n" +
      "Endpoints: /api/memos",
      { status: 200, headers: { "content-type": "text/plain" } }
    );
  },
};

// ====== Memo board CRUD (KV 키 "memos") ======
async function handleMemos(request, url, env, cors) {
  const MEMO_KEY = "memos";
  const j = (obj, status = 200) => new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...cors },
  });

  const list = (await env.MARKET_KV.get(MEMO_KEY, "json")) || [];

  // 컬렉션: /api/memos
  if (url.pathname === "/api/memos") {
    if (request.method === "GET") return j({ items: list });
    if (request.method === "POST") {
      let body = {};
      try { body = await request.json(); } catch (e) {}
      const item = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        title: String(body.title || "").slice(0, 200),
        body: String(body.body || "").slice(0, 20000),
        status: "open",
        progress: "idle",
      };
      list.push(item);
      await env.MARKET_KV.put(MEMO_KEY, JSON.stringify(list));
      return j(item, 201);
    }
    return j({ error: "method not allowed" }, 405);
  }

  // 개별 항목: /api/memos/{id}
  const id = decodeURIComponent(url.pathname.slice("/api/memos/".length));
  const idx = list.findIndex(m => m.id === id);
  if (idx === -1) return j({ error: "not found" }, 404);

  if (request.method === "PUT") {
    let body = {};
    try { body = await request.json(); } catch (e) {}
    const m = list[idx];
    if (typeof body.title === "string") m.title = body.title.slice(0, 200);
    if (typeof body.body === "string")  m.body  = body.body.slice(0, 20000);
    if (body.status === "open" || body.status === "done") m.status = body.status;
    if (body.progress === "active" || body.progress === "idle") m.progress = body.progress;
    await env.MARKET_KV.put(MEMO_KEY, JSON.stringify(list));
    return j(m);
  }
  if (request.method === "DELETE") {
    list.splice(idx, 1);
    await env.MARKET_KV.put(MEMO_KEY, JSON.stringify(list));
    return j({ ok: true });
  }
  return j({ error: "method not allowed" }, 405);
}
