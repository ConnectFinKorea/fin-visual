// ============== Navigation Map ==============
const NAV = {
  market: {
    label: "Market",
    landing: "market-cap",   // 상단 Market 클릭 시 진입 페이지 (사모펀드 화면 구성 전까지 Tree Map)
    groups: [
      { name: "Primary Market", items: [
        { id: "market-pef",     label: "사모펀드" },
        { id: "market-listing", label: "IPO" },
      ]},
      { name: "Secondary Market", items: [
        { id: "market-cap",     label: "Tree Map" },
        { id: "market-amount",  label: "회사검색" },
      ]},
      { name: "Financial", items: [
        { id: "market-revenue",   label: "매출액" },
        { id: "market-fin-status",label: "재무현황" },
        { id: "market-newreg",    label: "Dart 신규등록" },
      ]},
    ],
  },
  valuation: {
    label: "Valuation",
    groups: [
      { name: "Equity",    items: [
        { id: "val-trading", label: "Trading" },
        { id: "val-income",  label: "Income" },
      ]},
      { name: "Mezzanine", items: [
        { id: "val-rcps", label: "RCPS" },
        { id: "val-bw",   label: "BW" },
        { id: "val-cb",   label: "CB" },
      ]},
    ],
  },
  macro: {
    label: "Macro Eco",
    groups: [
      { name: "Indicator", items: [
        { id: "macro-prime",     label: "Prime Rate" },
        { id: "macro-bond",      label: "Bond(10YR)" },
        { id: "macro-inflation", label: "GDP/Inflation" },
        { id: "macro-unemp",     label: "실업률" },
      ]},
    ],
  },
  news: {
    label: "News",
    groups: [
      { name: "Source", items: [
        { id: "news-thebell", label: "TheBell" },
        { id: "news-naver",   label: "네이버파이넨셜" },
      ]},
    ],
  },
  memo: {
    label: "Memo",
    groups: [
      { name: "Board", items: [
        { id: "memo-board", label: "아이디어" },
      ]},
    ],
  },
};

// ============== Dummy Data ==============
const TOP_INDUSTRIES = [
  { name: "반도체", total: "1,890조", delta: -1.5, companies: [
    { name: "삼성전자", cap: "977조", pct: -1.2 },
    { name: "SK하이닉스", cap: "575조", pct: 1.5 },
    { name: "삼성전기", cap: "12조", pct: 0.8 },
    { name: "DB하이텍", cap: "5조", pct: -2.1 },
  ], rise: ["피에스케이 (▲5.2%)", "원익IPS (▲3.8%)"]},
  { name: "완성차 제조업", total: "120조", delta: -1.5, companies: [
    { name: "현대차", cap: "91조", pct: -1.2 },
    { name: "기아", cap: "42조", pct: 1.5 },
  ], rise: ["KG모빌리티 (▲4.1%)"]},
  { name: "자동차 부품산업", total: "45조", delta: -0.8, companies: [
    { name: "현대모비스", cap: "21조", pct: -0.6 },
    { name: "한온시스템", cap: "5조", pct: -1.5 },
  ], rise: ["에스엘 (▲3.2%)"]},
  { name: "의약품 제조업", total: "180조", delta: 2.1, companies: [
    { name: "삼성바이오로직스", cap: "69조", pct: 2.4 },
    { name: "셀트리온", cap: "43조", pct: 1.8 },
  ], rise: ["알테오젠 (▲6.7%)"]},
  { name: "은행업", total: "95조", delta: 0.4, companies: [
    { name: "KB금융", cap: "32조", pct: 0.6 },
    { name: "신한지주", cap: "29조", pct: 0.3 },
  ], rise: ["JB금융지주 (▲2.4%)"]},
  { name: "통신업", total: "38조", delta: -0.3, companies: [
    { name: "SK텔레콤", cap: "16조", pct: -0.2 },
    { name: "KT", cap: "12조", pct: -0.5 },
  ], rise: ["LG유플러스 (▲1.2%)"]},
  { name: "이차전지", total: "150조", delta: 3.2, companies: [
    { name: "LG에너지솔루션", cap: "92조", pct: 3.5 },
    { name: "삼성SDI", cap: "32조", pct: 2.1 },
  ], rise: ["에코프로비엠 (▲5.8%)"]},
  { name: "철강업", total: "30조", delta: -1.8, companies: [
    { name: "POSCO홀딩스", cap: "18조", pct: -2.0 },
    { name: "현대제철", cap: "5조", pct: -1.2 },
  ], rise: ["세아베스틸지주 (▲1.5%)"]},
  { name: "조선업", total: "55조", delta: 1.2, companies: [
    { name: "HD현대중공업", cap: "48조", pct: 1.5 },
    { name: "삼성중공업", cap: "12조", pct: 0.8 },
  ], rise: ["한화오션 (▲2.8%)"]},
  { name: "유통업", total: "25조", delta: -0.5, companies: [
    { name: "신세계", cap: "8조", pct: -0.7 },
    { name: "이마트", cap: "5조", pct: -0.3 },
  ], rise: ["BGF리테일 (▲1.8%)"]},
  { name: "기타 산업", total: "650조", delta: 0.2, companies: [
    { name: "기타 상장사 다수", cap: "650조", pct: 0.2 },
  ], rise: []},
];

// ============== Routing Map ==============
// URL 경로 → pageId 매핑 (트리 구조)
const ROUTES = {
  "/":                                       "home",
  "/market":                                 "market-cap",       // NAV.market.landing
  "/market/primary":                         "market-pef",       // 그룹 진입 시 첫 항목
  "/market/primary/private-equity":          "market-pef",
  "/market/primary/ipo":                     "market-listing",
  "/market/secondary":                       "market-cap",
  "/market/secondary/market-cap":            "market-cap",
  "/market/secondary/amount":                "market-amount",
  "/market/financial":                       "market-revenue",
  "/market/financial/revenue":               "market-revenue",
  "/market/financial/financial-status":      "market-fin-status",
  "/market/financial/dart-new":              "market-newreg",
  // 구 URL 호환 (2026-12 Equity → Primary/Secondary Market 개편 전 경로)
  "/market/equity":                          "market-cap",
  "/market/equity/market-cap":               "market-cap",
  "/market/equity/amount":                   "market-amount",
  "/market/equity/change":                   "market-amount",
  "/market/equity/listing":                  "market-listing",
  "/market/equity/newreg":                   "market-newreg",
  "/market/financial/operating-income":      "market-fin-status",
  "/valuation":                              "val-trading",
  "/valuation/equity":                       "val-trading",
  "/valuation/equity/trading":               "val-trading",
  "/valuation/equity/income":                "val-income",
  "/valuation/mezzanine":                    "val-rcps",
  "/valuation/mezzanine/rcps":               "val-rcps",
  "/valuation/mezzanine/bw":                 "val-bw",
  "/valuation/mezzanine/cb":                 "val-cb",
  "/macro":                                  "macro-prime",
  "/macro/prime-rate":                       "macro-prime",
  "/macro/bond":                             "macro-bond",
  "/macro/inflation":                        "macro-inflation",
  "/macro/unemployment":                     "macro-unemp",
  "/news":                                   "news-thebell",
  "/news/thebell":                           "news-thebell",
  "/news/naver-financial":                   "news-naver",
  "/memo":                                   "memo-board",
  "/memo/board":                             "memo-board",
};

// pageId → URL 정규형 (가장 구체적인 경로)
const PAGE_TO_URL = {
  "home":            "/",
  "market-pef":      "/market/primary/private-equity",
  "market-listing":  "/market/primary/ipo",
  "market-cap":      "/market/secondary/market-cap",
  "market-amount":   "/market/secondary/amount",
  "market-revenue":    "/market/financial/revenue",
  "market-fin-status": "/market/financial/financial-status",
  "market-newreg":     "/market/financial/dart-new",
  "val-trading":     "/valuation/equity/trading",
  "val-income":      "/valuation/equity/income",
  "val-rcps":        "/valuation/mezzanine/rcps",
  "val-bw":          "/valuation/mezzanine/bw",
  "val-cb":          "/valuation/mezzanine/cb",
  "macro-prime":     "/macro/prime-rate",
  "macro-bond":      "/macro/bond",
  "macro-inflation": "/macro/inflation",
  "macro-unemp":     "/macro/unemployment",
  "news-thebell":    "/news/thebell",
  "news-naver":      "/news/naver-financial",
  "memo-board":      "/memo/board",
};

// pageId → 브라우저 탭 타이틀
const PAGE_TITLES = {
  "home":            "FinVisual",
  "market-pef":      "사모펀드 · FinVisual",
  "market-listing":  "IPO · FinVisual",
  "market-cap":      "Tree Map · FinVisual",
  "market-amount":   "회사검색 · FinVisual",
  "market-revenue":    "매출액 · FinVisual",
  "market-fin-status": "재무현황 · FinVisual",
  "market-newreg":     "Dart 신규등록 · FinVisual",
  "val-trading":     "Trading Multiple · FinVisual",
  "val-income":      "Income Approach · FinVisual",
  "val-rcps":        "RCPS · FinVisual",
  "val-bw":          "BW · FinVisual",
  "val-cb":          "CB · FinVisual",
  "macro-prime":     "Prime Rate · FinVisual",
  "macro-bond":      "10Y Bond · FinVisual",
  "macro-inflation": "Inflation · FinVisual",
  "macro-unemp":     "Unemployment · FinVisual",
  "news-thebell":    "TheBell · FinVisual",
  "news-naver":      "네이버파이넨셜 · FinVisual",
  "memo-board":      "Memo · FinVisual",
};

function urlForPage(pageId) { return PAGE_TO_URL[pageId] || "/"; }
function pageForUrl(path) {
  // 끝의 / 제거 (단, 루트 / 는 유지)
  const clean = path.length > 1 ? path.replace(/\/$/, "") : path;
  return ROUTES[clean] || "home";
}

// ============== State ==============
let currentPage = "home";

// ============== Renderer ==============
const $main    = document.getElementById("main");
const $sidebar = document.getElementById("sidebar");
const $dropdown= document.getElementById("dropdown");
const $navBtns = document.querySelectorAll(".nav-btn");

function pageOf(id) {
  for (const tab of Object.keys(NAV)) {
    for (const g of NAV[tab].groups) {
      const item = g.items.find(i => i.id === id);
      if (item) return { tab, group: g.name, item };
    }
  }
  return null;
}

function renderSidebar(tab) {
  if (!tab) {
    $sidebar.innerHTML = `<div class="sb-title">FinVisual</div>
      <div class="sb-group-name">Welcome</div>
      <div class="sb-link active">홈</div>`;
    return;
  }
  const data = NAV[tab];
  let html = `<div class="sb-title">${data.label}</div>`;
  for (const g of data.groups) {
    html += `<div class="sb-group">
      <div class="sb-group-name">${g.name}</div>`;
    for (const it of g.items) {
      const cls = it.id === currentPage ? "sb-link active" : "sb-link";
      html += `<a class="${cls}" data-page="${it.id}">${it.label}</a>`;
    }
    html += `</div>`;
  }
  $sidebar.innerHTML = html;
  $sidebar.querySelectorAll(".sb-link[data-page]").forEach(el => {
    el.addEventListener("click", () => navigate(el.dataset.page));
  });
}

function renderHome() {
  $main.innerHTML = `
    <div class="home">
      <h1>Welcome to <span class="accent">Financial Playground</span></h1>
      <p>Thanks for coming to <span style="color: var(--primary); font-weight: 700;">Financial Playground.</span></p>
      <p>The purpose of this website is to visualize equity market's movement, and to spot changes across the industries.</p>
      <p>I'm very appreciate your comment on this website</p>
      <p class="footnote">(First written in 26.04.29)</p>
    </div>`;
}

function fmtPct(v) {
  const tri = v >= 0 ? "▲" : "▼";
  const cls = v >= 0 ? "delta-up" : "delta-down";
  return `<span class="${cls}">${tri}${Math.abs(v).toFixed(1)}%</span>`;
}

// ============== Market Cap Treemap (finviz 스타일) ==============
// 데이터 소스: GitHub Actions가 data-snapshot 브랜치에 갱신
//   - industry_mapping.json: 월 1회 (DART → KSIC 11차)
//   - listed_stocks.json:    매일 23:59 KST (DART CORPCODE)
//   - snapshot.json:         평일 09-16 KST 정시 (네이버 금융)
const GH_USER = "ConnectFinKorea";
const GH_REPO = "fin-visual";
const DATA_BRANCH = "data-snapshot";
const RAW_BASE = `https://raw.githubusercontent.com/${GH_USER}/${GH_REPO}/${DATA_BRANCH}`;
// 1분 단위 캐시버스팅 (raw.githubusercontent CDN max-age=300 회피)
const CACHE_BUST = () => `?t=${Math.floor(Date.now() / 60000)}`;
const SNAPSHOT_URL = () => `${RAW_BASE}/snapshot.json${CACHE_BUST()}`;
const MAPPING_URL = () => `${RAW_BASE}/industry_mapping.json${CACHE_BUST()}`;
const MAPPING_URL_FALLBACK = "/data/industry_mapping.json";
const REVENUE_URL = () => `${RAW_BASE}/revenue.json${CACHE_BUST()}`;
const FIN_STATUS_URL = () => `${RAW_BASE}/financial_status.json${CACHE_BUST()}`;
const NEWS_THEBELL_URL = () => `${RAW_BASE}/news_thebell.json${CACHE_BUST()}`;
const LISTING_URL = () => `${RAW_BASE}/listing.json${CACHE_BUST()}`;
const LISTING_URL_FALLBACK = "/data/listing.json";   // main 브랜치 시드 (data-snapshot 미존재 시)
const NEWREG_URL = () => `${RAW_BASE}/newreg.json${CACHE_BUST()}`;
const NEWREG_URL_FALLBACK = "/data/newreg.json";
const MACRO_URL = () => `${RAW_BASE}/macro.json${CACHE_BUST()}`;
const MACRO_URL_FALLBACK = "/data/macro.json";   // 로컬/시드 fallback (data-snapshot 미존재 시)

async function renderMarketCap() {
  $main.innerHTML = `
    <div class="page-title">Tree Map <span class="crumb">/ Market · Secondary Market</span></div>
    <div class="treemap-meta">
      <span id="tm-status">데이터 로딩 중...</span>
      <span class="treemap-legend">
        <span class="lg-up"></span>상승
        <span class="lg-down"></span>하락
      </span>
    </div>
    <div id="treemap-container" class="treemap-container"></div>
    <div class="treemap-footnote">
      박스 크기 = 시가총액 · 색상 = 일별 등락률 ·
      대분류는 한국표준산업분류 11차 기준 ·
      대분류별 시총 상위 5개 + 기타로 합산
    </div>
  `;

  const $status = document.getElementById("tm-status");
  try {
    const [mapping, snapshot] = await Promise.all([
      fetchMapping(),
      fetch(SNAPSHOT_URL()).then(r => {
        if (!r.ok) throw new Error("snapshot.json 로드 실패 (data-snapshot 브랜치 확인)");
        return r.json();
      }),
    ]);
    drawTreemap(mapping, snapshot);
    const ts = new Date(snapshot.timestamp || Date.now()).toLocaleString("ko-KR");
    $status.textContent = `${snapshot.count?.toLocaleString() || 0}개 종목 · 업데이트 ${ts}`;
  } catch (err) {
    $status.innerHTML = `<span style="color:var(--red)">로드 실패: ${err.message}</span>`;
    document.getElementById("treemap-container").innerHTML =
      `<div class="treemap-fallback">
        <p>실시간 데이터를 불러올 수 없습니다.</p>
        <p style="font-size:11px; color: var(--text-3);">
          확인할 항목:<br>
          · GitHub Actions data-snapshot 브랜치에 snapshot.json 존재 여부<br>
          · GitHub Actions 워크플로 실행 상태 (Actions 탭)
        </p>
      </div>`;
  }
}

async function fetchMapping() {
  // 1순위: data-snapshot 브랜치 (월 1회 갱신, 가장 최신)
  try {
    const r = await fetch(MAPPING_URL());
    if (r.ok) return r.json();
  } catch (_) { /* fallback */ }
  // 2순위: main 브랜치의 시드 파일 (CF Pages 정적 서빙)
  const r = await fetch(MAPPING_URL_FALLBACK);
  if (!r.ok) throw new Error("industry_mapping.json 로드 실패");
  return r.json();
}

function drawTreemap(mapping, snapshot) {
  const container = document.getElementById("treemap-container");
  if (typeof d3 === "undefined") {
    container.innerHTML = `<p style="color:var(--red)">D3.js 로드 실패</p>`;
    return;
  }

  // 1) stock_code → 분류 정보 매핑
  const codeToInfo = {};
  for (const c of mapping.companies) {
    codeToInfo[c.stock_code] = c;
  }

  // 2) 시세 + 분류 결합
  const enriched = [];
  for (const it of snapshot.items || []) {
    const info = codeToInfo[it.code];
    if (!info || !info.major_code || it.mcap <= 0) continue;
    enriched.push({
      code: it.code,
      name: it.name || info.name,
      mcap: it.mcap,
      change: isFinite(it.change) ? it.change : 0,
      major_code: info.major_code,
      major_name: info.major_name,
      market: it.market || info.market,
    });
  }

  // 3) 대분류로 그룹화
  const groups = {};
  for (const e of enriched) {
    if (!groups[e.major_code]) {
      groups[e.major_code] = {
        code: e.major_code,
        name: e.major_name,
        companies: [],
      };
    }
    groups[e.major_code].companies.push(e);
  }

  // 4) 각 분류 내 시총 정렬, 상위 5 + 기타로 압축, 시총 합계·가중평균 등락률 계산
  const groupArr = Object.values(groups);
  for (const g of groupArr) {
    g.companies.sort((a, b) => b.mcap - a.mcap);
    if (g.companies.length > 5) {
      const tail = g.companies.slice(5);
      const tailSum = tail.reduce((s, c) => s + c.mcap, 0);
      const tailChg = tailSum > 0
        ? tail.reduce((s, c) => s + c.change * c.mcap, 0) / tailSum
        : 0;
      g.companies = g.companies.slice(0, 5);
      g.companies.push({
        code: "_OTHER_" + g.code,
        name: "기타",
        mcap: tailSum,
        change: tailChg,
        isOther: true,
      });
    }
    g.totalMcap = g.companies.reduce((s, c) => s + c.mcap, 0);
    g.weightedChange = g.totalMcap > 0
      ? g.companies.reduce((s, c) => s + c.change * c.mcap, 0) / g.totalMcap
      : 0;
  }
  groupArr.sort((a, b) => b.totalMcap - a.totalMcap);

  // 5) 컨테이너 사이즈 + 모바일 판정
  const W = container.clientWidth || 800;
  const H = Math.max(420, Math.min(window.innerHeight - 220, W * 0.72));
  const isMobile = W < 600;

  // 색상 함수: 등락률 → R/G/B (red↑ blue↓)
  const colorFor = (chg) => {
    if (!isFinite(chg)) return "#888";
    const t = Math.min(1, Math.abs(chg) / 4);
    if (chg >= 0) {
      return `rgb(200, ${Math.round(140 - t*70)}, ${Math.round(140 - t*70)})`;
    } else {
      return `rgb(${Math.round(140 - t*70)}, ${Math.round(140 - t*70)}, 200)`;
    }
  };

  // 5-b) 전체 시장 시총 합 (산업별 비중 표시용)
  const totalMarketMcap = groupArr.reduce((s, g) => s + g.totalMcap, 0);

  // 작은 종목 텍스트 표시 임계값 (5,000억원 = 5e11 KRW)
  const SMALL_MCAP_THRESHOLD_KRW = 5000 * 1e8;

  // 6) Pass 1 — 카테고리(대분류) 위치 계산
  // 카테고리 크기는 totalMcap (top5 + 기타 합산) 기준
  const catRoot = d3.hierarchy({
    children: groupArr.map(g => ({ ...g, value: g.totalMcap }))
  })
    .sum(d => d.value || 0)
    .sort((a, b) => b.value - a.value);

  d3.treemap()
    .tile(d3.treemapSquarify.ratio(1.5))
    .size([W, H])
    .paddingOuter(2)
    .paddingInner(2)
    .round(true)(catRoot);

  // 7) Pass 2 — 각 카테고리 내부에서 top5 회사들 + 기타 strip 배치
  const TITLE_H = isMobile ? 16 : 20;   // 카테고리 제목용 상단 패딩
  const OTHER_H = isMobile ? 16 : 18;   // 기타 strip 고정 높이
  const cells = [];                     // 회사 셀 (시각화 대상)
  const otherStrips = [];               // 기타 strip (시각화 대상)

  for (const cat of catRoot.children || []) {
    const catW = cat.x1 - cat.x0;
    const catH = cat.y1 - cat.y0;
    const g = cat.data;
    const top5 = g.companies.filter(c => !c.isOther);
    const otherCo = g.companies.find(c => c.isOther);

    // 너무 작으면 회사 셀 생략
    if (catW < 24 || catH < TITLE_H + 12) continue;

    // 기타 strip을 둘 공간이 있으면 예약, 아니면 회사가 전 공간 사용
    const hasOtherSpace = otherCo && (catH >= TITLE_H + OTHER_H + 8);
    const innerH = hasOtherSpace ? catH - TITLE_H - OTHER_H : catH - TITLE_H;
    const innerY0 = cat.y0 + TITLE_H;

    // top5에 대해 별도 treemap 실행
    if (top5.length > 0 && innerH > 6 && catW > 6) {
      const subRoot = d3.hierarchy({
        children: top5.map(c => ({ ...c, value: c.mcap }))
      })
        .sum(d => d.value || 0)
        .sort((a, b) => b.value - a.value);

      d3.treemap()
        .tile(d3.treemapSquarify.ratio(1.5))
        .size([catW - 2, innerH])
        .paddingInner(1)
        .round(true)(subRoot);

      for (const leaf of subRoot.leaves()) {
        cells.push({
          x0: cat.x0 + 1 + leaf.x0,
          y0: innerY0 + leaf.y0,
          x1: cat.x0 + 1 + leaf.x1,
          y1: innerY0 + leaf.y1,
          name: leaf.data.name,
          change: leaf.data.change,
          mcap: leaf.data.mcap,
        });
      }
    }

    // 기타 strip
    if (hasOtherSpace) {
      otherStrips.push({
        x0: cat.x0 + 1,
        y0: cat.y1 - OTHER_H - 1,
        x1: cat.x1 - 1,
        y1: cat.y1 - 1,
        mcap: otherCo.mcap,
        change: otherCo.change,
      });
    }
  }

  // 8) SVG 렌더링
  d3.select(container).selectAll("*").remove();
  const svg = d3.select(container)
    .append("svg")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("width", "100%")
    .style("height", H + "px")
    .style("font-family", "inherit");

  // 8-a) 카테고리 외곽 + 제목
  const catG = svg.selectAll("g.cat")
    .data(catRoot.children || [])
    .join("g")
    .attr("class", "tm-cat")
    .attr("transform", d => `translate(${d.x0},${d.y0})`);

  catG.append("rect")
    .attr("width",  d => Math.max(0, d.x1 - d.x0))
    .attr("height", d => Math.max(0, d.y1 - d.y0))
    .attr("fill", "transparent")
    .attr("stroke", "var(--text-2)")
    .attr("stroke-width", 0.5);

  catG.append("text")
    .attr("x", 4)
    .attr("y", isMobile ? 11 : 13)
    .style("font-size", isMobile ? "9px" : "10.5px")
    .style("font-weight", 700)
    .style("fill", "var(--text)")
    .text(d => {
      const w = d.x1 - d.x0;
      if (w < 60) return "";
      const g = d.data;
      const sign = g.weightedChange >= 0 ? "+" : "";
      const pct = `${sign}${g.weightedChange.toFixed(1)}%`;
      const share = totalMarketMcap > 0
        ? (g.totalMcap / totalMarketMcap * 100).toFixed(1) + "%"
        : "";
      const txt = `${g.name} (${share} · ${pct})`;
      return w < 220 ? truncate(txt, Math.floor(w / (isMobile ? 6.2 : 7))) : txt;
    });

  // 8-b) 회사 셀 (top5)
  // 셀별 표시 속성 사전 계산 (이름 자동 폰트 + 임계값)
  for (const c of cells) {
    const w = c.x1 - c.x0, h = c.y1 - c.y0;
    c._aboveThresh = c.mcap >= SMALL_MCAP_THRESHOLD_KRW;
    c._showText = c._aboveThresh && w >= 38 && h >= 18;
    if (c._showText) {
      const fit = fitNameText(c.name, w - 8, 10.5, 7.5);
      c._nameSize = fit.size;
      c._nameText = fit.text;
    }
  }

  const leafG = svg.selectAll("g.leaf")
    .data(cells)
    .join("g")
    .attr("class", "tm-leaf")
    .attr("transform", d => `translate(${d.x0},${d.y0})`);

  leafG.append("rect")
    .attr("width",  d => Math.max(0, d.x1 - d.x0))
    .attr("height", d => Math.max(0, d.y1 - d.y0))
    .attr("fill", d => colorFor(d.change))
    .attr("stroke", "var(--card)")
    .attr("stroke-width", 0.5);

  // 회사명 - 박스 폭에 맞춰 폰트 자동 조정
  leafG.append("text")
    .attr("x", 4).attr("y", 12)
    .style("font-size", d => d._showText ? d._nameSize.toFixed(1) + "px" : "0")
    .style("font-weight", 700)
    .style("fill", "#ffffff")
    .style("pointer-events", "none")
    .text(d => d._showText ? d._nameText : "");

  // 등락률
  leafG.append("text")
    .attr("x", 4).attr("y", 24)
    .style("font-size", "9.5px")
    .style("fill", "rgba(255,255,255,0.92)")
    .style("pointer-events", "none")
    .text(d => {
      const w = d.x1 - d.x0, h = d.y1 - d.y0;
      if (!d._aboveThresh || w < 50 || h < 30) return "";
      const sign = d.change >= 0 ? "+" : "";
      return `${sign}${d.change.toFixed(2)}%`;
    });

  // 시총
  leafG.append("text")
    .attr("x", 4).attr("y", 36)
    .style("font-size", "9px")
    .style("fill", "rgba(255,255,255,0.78)")
    .style("pointer-events", "none")
    .text(d => {
      const w = d.x1 - d.x0, h = d.y1 - d.y0;
      if (!d._aboveThresh || w < 70 || h < 44) return "";
      return formatMcap(d.mcap);
    });

  leafG.append("title")
    .text(d => {
      const sign = d.change >= 0 ? "+" : "";
      return `${d.name}\n시총: ${formatMcap(d.mcap)}\n등락률: ${sign}${d.change.toFixed(2)}%`;
    });

  // 8-c) 기타 strip (카테고리 하단 고정 높이)
  const otherG = svg.selectAll("g.tm-other")
    .data(otherStrips)
    .join("g")
    .attr("class", "tm-other")
    .attr("transform", d => `translate(${d.x0},${d.y0})`);

  otherG.append("rect")
    .attr("width",  d => Math.max(0, d.x1 - d.x0))
    .attr("height", d => Math.max(0, d.y1 - d.y0))
    .attr("fill", d => colorFor(d.change))
    .attr("fill-opacity", 0.55)
    .attr("stroke", "var(--card)")
    .attr("stroke-width", 0.5);

  // 기타 strip 텍스트: 좌측 "기타", 우측 "시총 · 등락률"
  otherG.append("text")
    .attr("x", 5)
    .attr("y", d => (d.y1 - d.y0) / 2 + 3.5)
    .style("font-size", isMobile ? "9px" : "10px")
    .style("font-weight", 700)
    .style("fill", "#ffffff")
    .style("pointer-events", "none")
    .text(d => {
      const w = d.x1 - d.x0;
      if (w < 36) return "";
      return "기타";
    });

  otherG.append("text")
    .attr("x", d => (d.x1 - d.x0) - 5)
    .attr("y", d => (d.y1 - d.y0) / 2 + 3.5)
    .attr("text-anchor", "end")
    .style("font-size", isMobile ? "9px" : "10px")
    .style("fill", "#ffffff")
    .style("pointer-events", "none")
    .text(d => {
      const w = d.x1 - d.x0;
      if (w < 80) return "";
      const sign = d.change >= 0 ? "+" : "";
      return `${formatMcap(d.mcap)} · ${sign}${d.change.toFixed(2)}%`;
    });

  otherG.append("title")
    .text(d => {
      const sign = d.change >= 0 ? "+" : "";
      return `기타 종목 합산\n시총: ${formatMcap(d.mcap)}\n가중평균 등락률: ${sign}${d.change.toFixed(2)}%`;
    });
}

function truncate(s, n) {
  if (!s) return "";
  return s.length > n ? s.slice(0, Math.max(1, n - 1)) + "…" : s;
}

// snapshot.json 의 mcap 단위는 KRW (원). 표시용으로 억원/조원 변환.
// 1만억(=1조) 미만이면 억원 단위, 그 이상이면 조원 단위. 천단위 콤마.
function formatMcap(krw) {
  if (!isFinite(krw) || krw < 0) return "";
  const eok = krw / 1e8;          // 억원 환산
  if (eok >= 10000) {
    const jo = eok / 10000;       // 조원
    return jo.toLocaleString("ko-KR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "조원";
  }
  return Math.round(eok).toLocaleString("ko-KR") + "억원";
}

// 회사명 글씨 크기를 박스에 맞춰 자동 축소. 최소 폰트로도 부족하면 말줄임.
function fitNameText(name, availWidth, baseSize, minSize) {
  const charW = (sz) => sz * 0.62;            // 한/영 혼합 평균 폭
  const needBase = name.length * charW(baseSize);
  if (needBase <= availWidth) return { size: baseSize, text: name };
  const scaled = baseSize * availWidth / needBase;
  if (scaled >= minSize) return { size: scaled, text: name };
  // 최소 폰트로도 못 담을 만큼 긴 이름 → 말줄임
  const maxChars = Math.max(1, Math.floor(availWidth / charW(minSize)));
  const trunc = name.length > maxChars
    ? name.slice(0, Math.max(1, maxChars - 1)) + "…"
    : name;
  return { size: minSize, text: trunc };
}

// 윈도우 리사이즈 시 트리맵 재렌더 (현재 페이지가 트리맵인 경우)
let _resizeTimer;
window.addEventListener("resize", () => {
  if (currentPage !== "market-cap") return;
  clearTimeout(_resizeTimer);
  _resizeTimer = setTimeout(() => renderMarketCap(), 200);
});

// ============== 회사검색 페이지 (Market · Secondary Market · 회사검색, 구 변동액) ==============
// Tree Map(시가총액 트리맵)과 동일 데이터 (snapshot.json + industry_mapping.json) 사용.
// 좌: 산업별 변동, 우: 회사별 변동 (산업 선택 시).
async function renderMarketAmount() {
  $main.innerHTML = `<div class="amt-loading" id="amt-loading">데이터 로딩 중...</div>`;
  try {
    const [mapping, snapshot] = await Promise.all([
      fetchMapping(),
      fetch(SNAPSHOT_URL()).then(r => {
        if (!r.ok) throw new Error("snapshot.json 로드 실패");
        return r.json();
      }),
    ]);
    const data = computeAmountData(mapping, snapshot);
    if (!data.industries.length) {
      $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">데이터 없음</div>`;
      return;
    }
    drawAmountTables(data, snapshot);
  } catch (err) {
    $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
  }
}

function computeAmountData(mapping, snapshot) {
  const codeToInfo = {};
  for (const c of mapping.companies) codeToInfo[c.stock_code] = c;

  const companies = [];
  for (const it of snapshot.items || []) {
    const info = codeToInfo[it.code];
    if (!info || !info.major_code || !(it.mcap > 0)) continue;
    const chg = isFinite(it.change) ? it.change : 0;
    // 전일 시총 = 현재시총 / (1 + 등락률/100). 등락률 -100% 같은 경우 방어.
    const denom = 1 + chg / 100;
    const prev_mcap = denom > 0 ? it.mcap / denom : it.mcap;
    companies.push({
      code: it.code,
      name: it.name || info.name || "",
      mcap: it.mcap,
      prev_mcap,
      delta: it.mcap - prev_mcap,
      change: chg,
      major_code: info.major_code,
      major_name: info.major_name,
    });
  }

  // 대분류 그룹화
  const groups = {};
  for (const c of companies) {
    if (!groups[c.major_code]) {
      groups[c.major_code] = {
        code: c.major_code,
        name: c.major_name,
        companies: [],
      };
    }
    groups[c.major_code].companies.push(c);
  }
  for (const g of Object.values(groups)) {
    g.companies.sort((a, b) => b.mcap - a.mcap);
    g.totalMcap = g.companies.reduce((s, c) => s + c.mcap, 0);
    g.prevMcap  = g.companies.reduce((s, c) => s + c.prev_mcap, 0);
    g.delta     = g.totalMcap - g.prevMcap;
    g.changePct = g.prevMcap > 0 ? (g.delta / g.prevMcap) * 100 : 0;
  }
  const industries = Object.values(groups).sort((a, b) => b.totalMcap - a.totalMcap);
  return { industries, totalCount: companies.length };
}

const AMOUNT_TOP_N = 20;

function drawAmountTables(data, snapshot) {
  // ===== 산업별: 상위 N + 기타 =====
  let indRows;
  if (data.industries.length <= AMOUNT_TOP_N) {
    indRows = data.industries.slice();
  } else {
    indRows = data.industries.slice(0, AMOUNT_TOP_N);
    const tail = data.industries.slice(AMOUNT_TOP_N);
    const tailMcap = tail.reduce((s, g) => s + g.totalMcap, 0);
    const tailPrev = tail.reduce((s, g) => s + g.prevMcap, 0);
    indRows.push({
      code: "_OTHER",
      name: "기타",
      companies: tail.flatMap(g => g.companies),
      totalMcap: tailMcap,
      prevMcap:  tailPrev,
      delta:     tailMcap - tailPrev,
      changePct: tailPrev > 0 ? ((tailMcap - tailPrev) / tailPrev * 100) : 0,
      isOther: true,
    });
  }

  const allMcap  = data.industries.reduce((s, g) => s + g.totalMcap, 0);
  const allPrev  = data.industries.reduce((s, g) => s + g.prevMcap, 0);
  const allDelta = allMcap - allPrev;
  const allPct   = allPrev > 0 ? (allDelta / allPrev * 100) : 0;

  // 좌측 툴바: 회사검색 타이틀 + 업데이트 시각 (우측 검색바와 같은 높이)
  const ts = new Date(snapshot.timestamp || Date.now()).toLocaleString("ko-KR");
  const statusText = `${data.totalCount.toLocaleString()}개 종목 · 업데이트 ${ts}`;

  let leftHtml = `
    <div class="amount-toolbar amount-title-bar">
      <div class="page-title">회사검색 <span class="crumb">/ Market · Secondary Market</span></div>
      <div class="amount-meta">${escapeHtml(statusText)}</div>
    </div>
    <div class="amount-card">
      <h4>산업별 변동 <span class="amt-sub">(시총 상위 ${AMOUNT_TOP_N})</span></h4>
      <div class="amount-row head">
        <span class="rank">순위</span>
        <span>산업명</span>
        <span class="num">시가총액</span>
        <span class="num">변동액</span>
        <span class="num">변동률</span>
      </div>
      <div class="amount-row selected" id="amt-ind-selected">
        <span class="rank">·</span>
        <span class="ent-name placeholder">회사명 입력 시 해당 산업 표시</span>
        <span class="num"></span>
        <span class="num"></span>
        <span class="num"></span>
      </div>
  `;
  indRows.forEach((g, i) => {
    leftHtml += `<div class="amount-row${g.isOther ? ' other' : ''}" data-industry="${escapeAttr(g.name)}">
      <span class="rank">${g.isOther ? "·" : (i + 1)}</span>
      <span class="ent-name">${escapeHtml(g.name)}</span>
      <span class="num">${formatMcap(g.totalMcap)}</span>
      <span class="num ${deltaClass(g.delta)}">${formatDelta(g.delta)}</span>
      <span class="num ${deltaClass(g.delta)}">${formatPct(g.changePct)}</span>
    </div>`;
  });
  leftHtml += `<div class="amount-row total">
    <span class="rank">·</span>
    <span class="ent-name">합계</span>
    <span class="num">${formatMcap(allMcap)}</span>
    <span class="num ${deltaClass(allDelta)}">${formatDelta(allDelta)}</span>
    <span class="num ${deltaClass(allDelta)}">${formatPct(allPct)}</span>
  </div>`;
  leftHtml += `</div>`;

  // ===== 회사별: 검색바(2등분) + 카드(표) (초기엔 1위 산업) =====
  const initialIndustry = data.industries[0]?.name || "";

  // 검색바는 카드 밖, 좌측 절반 = 회사명 입력, 우측 절반 = 검색 결과 산업명 표시
  const rightHtml = `
    <div class="amount-toolbar amount-search">
      <div class="search-block">
        <label for="amt-company">회사명</label>
        <span class="sep">:</span>
        <input type="text" id="amt-company"
               placeholder="회사명을 입력하세요"
               autocomplete="off" />
      </div>
      <div class="search-block search-result">
        <label>산업</label>
        <span class="sep">:</span>
        <span id="amt-industry-display">${escapeHtml(initialIndustry)}</span>
      </div>
    </div>
    <div class="amount-card">
      <h4>회사별 변동 <span class="amt-sub">(시총 상위 ${AMOUNT_TOP_N})</span></h4>
      <div id="amt-companies-table"></div>
    </div>
  `;

  $main.innerHTML = `
    <div class="amount-split" id="amount-split">
      <div class="amount-left">${leftHtml}</div>
      <div class="amount-right">${rightHtml}</div>
    </div>
    <div class="amount-footnote">
      변동액 = 현재 시가총액 − 전일 종가 기준 시가총액 (등락률에서 역산) ·
      산업 분류: 한국표준산업분류 11차 대분류 ·
      각 표 상위 20개 + 기타로 합산
    </div>
  `;
  const split = document.getElementById("amount-split");

  // 초기: 1위 산업 회사 표 표시 (선택된 회사 없음)
  setSelection(initialIndustry, null);

  // 좌측 산업 행 클릭 → 해당 산업 선택 (회사 선택은 해제)
  split.querySelectorAll(".amount-row[data-industry]").forEach(row => {
    if (row.classList.contains("other") || row.classList.contains("head") || row.classList.contains("total") || row.classList.contains("selected")) return;
    row.addEventListener("click", () => {
      setSelection(row.dataset.industry, null);
    });
  });

  // 우측 입력 — 회사명 검색. 매칭 시 그 회사 + 회사가 속한 산업을 선택.
  const $input = document.getElementById("amt-company");
  const handleSearch = () => {
    const v = $input.value.trim();
    if (!v) return;
    const lower = v.toLowerCase();
    let exact = null, partial = null;
    for (const ind of data.industries) {
      for (const c of ind.companies) {
        if (!c.name) continue;
        if (c.name === v) { exact = { ind, c }; break; }
        if (!partial && c.name.toLowerCase().includes(lower)) partial = { ind, c };
      }
      if (exact) break;
    }
    const result = exact || partial;
    if (result) {
      setSelection(result.ind.name, result.c);
    }
  };
  $input.addEventListener("change", handleSearch);
  $input.addEventListener("keydown", e => { if (e.key === "Enter") handleSearch(); });

  function setSelection(industryName, company) {
    // 1) 좌측 행 active 표시 + 우측 산업명 디스플레이 갱신
    split.querySelectorAll(".amount-row[data-industry]").forEach(r => {
      r.classList.toggle("active", r.dataset.industry === industryName);
    });
    const $disp = document.getElementById("amt-industry-display");
    if ($disp) $disp.textContent = industryName;

    // 2) 좌측 선택 row 갱신 (선택된 산업의 합산 정보, 시총 기준 실제 순위)
    const indIdx = data.industries.findIndex(g => g.name === industryName);
    const ind = indIdx >= 0 ? data.industries[indIdx] : null;
    const $leftSel = document.getElementById("amt-ind-selected");
    if ($leftSel && ind) {
      $leftSel.innerHTML = `
        <span class="rank">${indIdx + 1}</span>
        <span class="ent-name">${escapeHtml(ind.name)}</span>
        <span class="num">${formatMcap(ind.totalMcap)}</span>
        <span class="num ${deltaClass(ind.delta)}">${formatDelta(ind.delta)}</span>
        <span class="num ${deltaClass(ind.delta)}">${formatPct(ind.changePct)}</span>
      `;
    }

    // 3) 우측 회사 표 렌더 (선택 회사 정보 포함)
    drawCompanyTable(industryName, data, company);
  }
}

function drawCompanyTable(industryName, data, selectedCompany) {
  const $tbl = document.getElementById("amt-companies-table");
  if (!$tbl) return;
  const ind = data.industries.find(g => g.name === industryName);
  if (!ind) {
    $tbl.innerHTML = `<div class="amt-empty">해당 산업을 찾을 수 없습니다.</div>`;
    return;
  }

  let rows;
  if (ind.companies.length <= AMOUNT_TOP_N) {
    rows = ind.companies.slice();
  } else {
    rows = ind.companies.slice(0, AMOUNT_TOP_N);
    const tail = ind.companies.slice(AMOUNT_TOP_N);
    const tailMcap = tail.reduce((s, c) => s + c.mcap, 0);
    const tailPrev = tail.reduce((s, c) => s + c.prev_mcap, 0);
    rows.push({
      code: "_OTHER_CO",
      name: "기타",
      mcap: tailMcap,
      prev_mcap: tailPrev,
      delta: tailMcap - tailPrev,
      change: tailPrev > 0 ? ((tailMcap - tailPrev) / tailPrev * 100) : 0,
      isOther: true,
    });
  }

  let html = `
    <div class="amount-row head">
      <span class="rank">순위</span>
      <span>회사명</span>
      <span class="num">시가총액</span>
      <span class="num">변동액</span>
      <span class="num">변동률</span>
    </div>
  `;

  // 선택 row: 검색한 회사 정보 (없으면 placeholder).
  // 순위 = 해당 산업 내 시총 정렬 기준 실제 순위.
  if (selectedCompany) {
    const coIdx = ind.companies.findIndex(c => c.code === selectedCompany.code);
    const coRank = coIdx >= 0 ? (coIdx + 1) : "·";
    html += `<div class="amount-row selected">
      <span class="rank">${coRank}</span>
      <span class="ent-name">${escapeHtml(selectedCompany.name)}</span>
      <span class="num">${formatMcap(selectedCompany.mcap)}</span>
      <span class="num ${deltaClass(selectedCompany.delta)}">${formatDelta(selectedCompany.delta)}</span>
      <span class="num ${deltaClass(selectedCompany.change)}">${formatPct(selectedCompany.change)}</span>
    </div>`;
  } else {
    html += `<div class="amount-row selected">
      <span class="rank">·</span>
      <span class="ent-name placeholder">회사명을 입력하세요</span>
      <span class="num"></span>
      <span class="num"></span>
      <span class="num"></span>
    </div>`;
  }

  rows.forEach((c, i) => {
    html += `<div class="amount-row${c.isOther ? " other" : ""}">
      <span class="rank">${c.isOther ? "·" : (i + 1)}</span>
      <span class="ent-name">${escapeHtml(c.name)}</span>
      <span class="num">${formatMcap(c.mcap)}</span>
      <span class="num ${deltaClass(c.delta)}">${formatDelta(c.delta)}</span>
      <span class="num ${deltaClass(c.change)}">${formatPct(c.change)}</span>
    </div>`;
  });
  html += `<div class="amount-row total">
    <span class="rank">·</span>
    <span class="ent-name">합계</span>
    <span class="num">${formatMcap(ind.totalMcap)}</span>
    <span class="num ${deltaClass(ind.delta)}">${formatDelta(ind.delta)}</span>
    <span class="num ${deltaClass(ind.delta)}">${formatPct(ind.changePct)}</span>
  </div>`;
  $tbl.innerHTML = html;
}

// ============== 사모펀드 페이지 (Market · Primary Market · 사모펀드) ==============
// 데이터: main 브랜치 data/pef_funds.json (정적 · 엑셀 변환 .claude/pef_site/export_pef_json.py)
//   { as_of, unit:"억원", source, funds:[{gp, name, reg, term, commit,
//                                         inv:[{co, date, amt, type, src}]}] }
//   gp = 엑셀 B열 GP명 그대로 · funds 순서 = 약정액 큰 순 · inv 빈 배열 = 투자처 미확인 펀드
// 화면: KPI(필터 결과 기준) → 투자 내역 표(투자 1건 = 1행).
//   GP명·PEF명칭·투자회사·투자형태 열 제목 ▾ = 엑셀 자동필터 방식(검색 + 값 체크, 다른 열 필터 반영)
const PEF_URL = "/data/pef_funds.json";
const PEF_PAGE_SIZE = 15;
const PEF_NONE_CO = "(투자처 미확인)";
const PEF_BLANK = "(빈 값)";
const PEF_COLS = {
  gp:   { label: "GP명",    get: r => r.f.gp },
  name: { label: "PEF명칭", get: r => r.f.name },
  co:   { label: "투자회사", get: r => (r.inv ? r.inv.co : PEF_NONE_CO) },
  type: { label: "투자형태", get: r => (r.inv && r.inv.type) || PEF_BLANK },
};
let pefCache = null;
let pefPanel = null;   // 열린 필터 패널 { el, col }

async function fetchPef() {
  if (pefCache) return pefCache;
  const r = await fetch(PEF_URL);
  if (!r.ok) throw new Error("pef_funds.json 로드 실패");
  pefCache = await r.json();
  return pefCache;
}

function pefClosePanel() {
  if (pefPanel) { pefPanel.el.remove(); pefPanel = null; }
}
// 필터 패널: 바깥 클릭·Esc 로 닫기 (전역 1회 등록)
document.addEventListener("mousedown", e => {
  if (pefPanel && !pefPanel.el.contains(e.target) && !e.target.closest(".flt-btn")) pefClosePanel();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") pefClosePanel(); });

async function renderPrivateEquity() {
  pefClosePanel();
  $main.innerHTML = `<div class="amt-loading">데이터 로딩 중...</div>`;
  let data;
  try {
    data = await fetchPef();
  } catch (err) {
    $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
    return;
  }
  if (currentPage !== "market-pef") return;   // 로딩 중 다른 페이지로 이동

  const funds = data.funds || [];
  const rows = [];                             // 투자 1건 = 1행, 미확인 펀드 = 1행(inv:null)
  funds.forEach(f => {
    if (!f.inv.length) rows.push({ f, inv: null });
    else f.inv.forEach(inv => rows.push({ f, inv }));
  });
  const asOf = (data.as_of || "").slice(0, 7).replace("-", ".");
  const th = (col, cls) => `<th class="${cls}">${PEF_COLS[col].label}<button type="button"
      class="flt-btn" data-col="${col}" title="${PEF_COLS[col].label} 필터">▾</button></th>`;

  $main.innerHTML = `
    <div class="amount-toolbar amount-title-bar">
      <div class="page-title">사모펀드 <span class="crumb">/ Market · Primary Market</span></div>
      <div class="amount-meta">기관전용 사모집합투자기구 ${funds.length.toLocaleString()}개 · ${escapeHtml(asOf)}월말 기준</div>
    </div>

    <div class="pef-kpis" id="pef-kpis"></div>
    <div id="pef-fund-info"></div>
    <div class="pef-flt-bar" id="pef-flt-bar" hidden></div>

    <div class="newreg-tablewrap">
      <table class="newreg pef-table">
        <thead>
          <tr>
            ${th("gp", "l")}
            ${th("name", "l")}
            ${th("co", "l")}
            <th class="c">투자일</th>
            <th>금액<span class="th-unit">(억원)</span></th>
            ${th("type", "l")}
            <th class="c">출처</th>
          </tr>
        </thead>
        <tbody id="pef-body"></tbody>
      </table>
    </div>
    <div class="listing-pager" id="pef-pager"></div>
    <div class="amount-footnote">
      자료: ${escapeHtml(data.source || "")} · 금액 단위 억원 · 펀드 순서 = 약정액 큰 순 ·
      열 제목 ▾ = 필터 · GP 수는 공동 업무집행사원 포함 ·
      투자형태 '(추정)' = 공시·기사로 확정되지 않은 추정 · 같은 투자 건이 여러 펀드에 나뉘어 기재될 수 있음
    </div>
  `;

  const filters = { gp: null, name: null, co: null, type: null };   // null = 필터 없음, Set = 선택값
  const pass = (r, skip) => Object.keys(filters).every(k =>
    k === skip || !filters[k] || filters[k].has(PEF_COLS[k].get(r)));

  function draw() {
    const view = rows.filter(r => pass(r));
    drawPefKpis(view);
    const fundSet = new Set(view.map(r => r.f));
    drawPefFundInfo(fundSet.size === 1 ? [...fundSet][0] : null);
    // 열 제목 ▾ 활성 표시 + 적용 중 필터 안내줄
    const on = Object.keys(filters).filter(k => filters[k]);
    $main.querySelectorAll(".flt-btn").forEach(b => b.classList.toggle("on", !!filters[b.dataset.col]));
    const $bar = document.getElementById("pef-flt-bar");
    $bar.hidden = !on.length;
    $bar.innerHTML = on.length
      ? `필터 적용: <b>${on.map(k => PEF_COLS[k].label).join(" · ")}</b>
         <button type="button" id="pef-flt-reset">모두 해제</button>` : "";
    if (on.length) document.getElementById("pef-flt-reset").onclick = () => {
      Object.keys(filters).forEach(k => { filters[k] = null; });
      draw();
    };
    paginateListing(view, "pef-body", "pef-pager", pefRow, {
      pageSize: PEF_PAGE_SIZE,
      empty: `<tr><td colspan="7" class="amt-empty">조건에 맞는 데이터가 없습니다.</td></tr>`,
    });
  }

  $main.querySelectorAll(".flt-btn").forEach(btn => btn.addEventListener("click", () => {
    const col = btn.dataset.col;
    if (pefPanel && pefPanel.col === col) { pefClosePanel(); return; }
    openPefFilter(col, btn, rows.filter(r => pass(r, col)), filters[col], sel => {
      filters[col] = sel;
      draw();
    });
  }));
  $main.addEventListener("scroll", pefClosePanel, { passive: true });

  draw();
}

// 엑셀 자동필터 방식 패널. base = 다른 열 필터를 통과한 행, cur = 이 열의 현재 선택(Set|null)
function openPefFilter(col, btn, base, cur, apply) {
  pefClosePanel();
  const get = PEF_COLS[col].get;
  const counts = new Map();
  base.forEach(r => { const v = get(r); counts.set(v, (counts.get(v) || 0) + 1); });
  const isSpecial = v => v === PEF_NONE_CO || v === PEF_BLANK;
  const values = [...counts.keys()].sort((a, b) =>
    (isSpecial(a) - isSpecial(b)) || a.localeCompare(b, "ko"));
  const initial = () => (cur ? values.filter(v => cur.has(v)) : values);
  const checked = new Set(initial());
  let q = "";

  const el = document.createElement("div");
  el.className = "flt-panel";
  el.innerHTML = `
    <input class="flt-search" type="text" placeholder="${PEF_COLS[col].label} 검색" autocomplete="off" />
    <label class="flt-item flt-all"><input type="checkbox" /><span class="flt-val">(모두 선택)</span></label>
    <div class="flt-list">${values.map((v, i) => `<label class="flt-item">
      <input type="checkbox" data-i="${i}" />
      <span class="flt-val" title="${escapeAttr(v)}">${escapeHtml(v)}</span>
      <span class="flt-cnt">${counts.get(v).toLocaleString()}</span></label>`).join("")}</div>
    <div class="flt-empty" hidden>검색 결과가 없습니다.</div>
    <div class="flt-actions">
      <button type="button" class="flt-clear">필터 해제</button>
      <button type="button" class="flt-cancel">취소</button>
      <button type="button" class="flt-ok">확인</button>
    </div>`;
  $main.appendChild(el);   // position:fixed — 페이지 이동 시 $main 과 함께 사라짐
  pefPanel = { el, col };

  const rect = btn.getBoundingClientRect();
  const W = el.offsetWidth, H = el.offsetHeight;
  el.style.left = Math.max(8, Math.min(rect.left - 8, window.innerWidth - W - 8)) + "px";
  el.style.top = (rect.bottom + 4 + H > window.innerHeight
    ? Math.max(8, rect.top - H - 4) : rect.bottom + 4) + "px";

  const items = [...el.querySelectorAll(".flt-list .flt-item")];
  const boxes = items.map(it => it.querySelector("input"));
  const $all = el.querySelector(".flt-all input");
  const $q = el.querySelector(".flt-search");
  const $ok = el.querySelector(".flt-ok");
  const $empty = el.querySelector(".flt-empty");
  const visible = () => values.map((_, i) => i).filter(i => !q || values[i].toLowerCase().includes(q));

  function sync() {
    const vis = visible();
    const visSet = new Set(vis);
    items.forEach((it, i) => { it.hidden = !visSet.has(i); boxes[i].checked = checked.has(values[i]); });
    const n = vis.filter(i => checked.has(values[i])).length;
    $all.checked = vis.length > 0 && n === vis.length;
    $all.indeterminate = n > 0 && n < vis.length;
    $empty.hidden = vis.length > 0;
    $ok.disabled = n === 0;
  }
  // 검색하면 검색 결과 전체 선택(엑셀과 동일), 검색어 지우면 원래 선택으로
  $q.addEventListener("input", () => {
    q = $q.value.trim().toLowerCase();
    checked.clear();
    (q ? visible().map(i => values[i]) : initial()).forEach(v => checked.add(v));
    sync();
  });
  $q.addEventListener("keydown", e => { if (e.key === "Enter" && !$ok.disabled) $ok.click(); });
  $all.addEventListener("change", () => {
    visible().forEach(i => ($all.checked ? checked.add(values[i]) : checked.delete(values[i])));
    sync();
  });
  el.querySelector(".flt-list").addEventListener("change", e => {
    const v = values[+e.target.dataset.i];
    if (e.target.checked) checked.add(v); else checked.delete(v);
    sync();
  });
  $ok.addEventListener("click", () => {
    const pool = q ? visible().map(i => values[i]) : values;   // 검색 중이면 보이는 값만
    const sel = pool.filter(v => checked.has(v));
    pefClosePanel();
    apply(sel.length === values.length ? null : new Set(sel));
  });
  el.querySelector(".flt-cancel").addEventListener("click", pefClosePanel);
  el.querySelector(".flt-clear").addEventListener("click", () => { pefClosePanel(); apply(null); });

  sync();
  $q.focus();
}

function drawPefKpis(view) {
  const fundSet = new Set(view.map(r => r.f));
  const gpSet = new Set();                     // GP명(B열)의 공동 GP까지 개별 집계
  fundSet.forEach(f => f.gp.split(",").forEach(g => { if (g.trim()) gpSet.add(g.trim()); }));
  const commit = [...fundSet].reduce((s, f) => s + (f.commit || 0), 0);
  const nInv = view.filter(r => r.inv).length;
  const [cv, cu] = commit >= 10000
    ? [(commit / 10000).toFixed(1), "조원"]
    : [Math.round(commit).toLocaleString(), "억원"];
  document.getElementById("pef-kpis").innerHTML = [
    ["GP", gpSet.size.toLocaleString(), "곳"],
    ["펀드", fundSet.size.toLocaleString(), "개"],
    ["약정액", cv, cu],
    ["투자 건수", nInv.toLocaleString(), "건"],
  ].map(([label, v, unit]) => `<div class="kpi-card pef-kpi">
      <span class="kpi-label">${label}</span>
      <span class="kpi-value">${v}</span><span class="kpi-unit">${unit}</span>
    </div>`).join("");
}

// 필터 결과가 펀드 1개일 때 펀드 정보 표시
function drawPefFundInfo(f) {
  const el = document.getElementById("pef-fund-info");
  if (!f) { el.innerHTML = ""; return; }
  const parts = [
    `GP ${escapeHtml(f.gp)}`,
    `등록일 ${escapeHtml(f.reg)}`,
    `존속기간 ${escapeHtml(f.term || "미확인")}`,
    `약정액 ${pefAmt(f.commit)}억원`,
    `투자 ${f.inv.length}건`,
  ];
  el.innerHTML = `<div class="newreg-notice">
      <div class="nr-main">${escapeHtml(f.name)}</div>
      <div class="nr-sub">${parts.join(" · ")}</div>
    </div>`;
}

// 같은 펀드의 연속 행은 GP명·PEF명칭을 첫 행에만 표시 (엑셀 '정리' 시트와 같은 방식).
// PEF명칭 아래 회색 작은 글씨 = 등록일 (만기) · 약정액
function pefRow(r, i, arr) {
  const f = r.f, inv = r.inv;
  const first = i === 0 || arr[i - 1].f !== f;
  const sub = `${f.reg}${f.term ? ` (${f.term})` : ""} · ${pefAmt(f.commit)}억원`;
  const fundCells = first
    ? `<td class="td-name" title="${escapeAttr(f.gp)}">${escapeHtml(f.gp)}</td>
       <td class="td-fund"><span class="pef-fund-name">${escapeHtml(f.name)}</span><span
         class="pef-fund-sub">${escapeHtml(sub)}</span></td>`
    : `<td class="pef-blank"></td><td class="pef-blank"></td>`;
  const cls = first ? ' class="pef-first"' : "";
  if (!inv) return `<tr${cls}>${fundCells}<td class="pef-unk" colspan="5">투자처 미확인</td></tr>`;
  const src = inv.src
    ? `<a class="pef-src" href="${escapeAttr(inv.src)}" target="_blank" rel="noopener noreferrer"
         title="${escapeAttr(inv.src)}">${/dart\.fss\.or\.kr/.test(inv.src) ? "DART" : "링크"}</a>`
    : "";
  return `<tr${cls}>${fundCells}
    <td class="td-co" title="${escapeAttr(inv.co)}">${escapeHtml(inv.co)}</td>
    <td class="td-date">${inv.date ? escapeHtml(inv.date) : '<span class="nr-null">-</span>'}</td>
    <td>${inv.amt == null ? '<span class="nr-null">-</span>' : pefAmt(inv.amt)}</td>
    <td class="td-type" title="${escapeAttr(inv.type)}">${
      inv.type ? escapeHtml(inv.type).replace(/\(추정\)/g, '<span class="pef-est">(추정)</span>')
               : '<span class="nr-null">-</span>'}</td>
    <td class="td-src">${src}</td>
  </tr>`;
}

function pefAmt(v) {
  return v == null ? "-" : Number(v).toLocaleString("en-US", { maximumFractionDigits: 1 });
}

// ============== IPO 페이지 (Market · Primary Market · IPO, 구 신규상장/폐지) ==============
// 데이터 소스: data-snapshot 브랜치 listing.json (Railway 워커가 KIND에서 매일 갱신).
//   { timestamp, reference_date, new_listings:[{name,date,sector}], delistings:[{name,date,reason}] }
// 좌: 신규상장(회사명/상장일/업종), 우: 상장폐지(회사명/폐지일자/폐지사유). 스팩 제외.
const LISTING_PAGE_SIZE = 15;

async function renderListing() {
  $main.innerHTML = `<div class="amt-loading" id="listing-loading">데이터 로딩 중...</div>`;
  let data;
  try {
    data = await fetchListing();
  } catch (err) {
    $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
    return;
  }

  const byDateDesc = (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  const news = (data.new_listings || []).slice().sort(byDateDesc);
  const dels = (data.delistings || []).slice().sort(byDateDesc);
  const refDate = data.reference_date || (news[0] && news[0].date) || "";
  const todayNew = news.filter(r => r.date === refDate).length;
  const todayDel = dels.filter(r => r.date === refDate).length;
  const ts = data.timestamp ? new Date(data.timestamp).toLocaleString("ko-KR") : "";

  $main.innerHTML = `
    <div class="page-title">IPO <span class="crumb">/ Market · Primary Market</span></div>
    <div class="listing-meta">자료: KIND · 기준일 ${escapeHtml(refDate)} · 최근 3개월 · 스팩(SPAC) 제외${ts ? " · 업데이트 " + escapeHtml(ts) : ""}</div>

    <div class="listing-kpis">
      <div class="kpi-card kpi-new">
        <span class="kpi-label">신규상장</span>
        <span class="kpi-value">${todayNew}</span><span class="kpi-unit">건</span>
        <span class="kpi-date">${escapeHtml(refDate)}</span>
      </div>
      <div class="kpi-card kpi-del">
        <span class="kpi-label">상장폐지</span>
        <span class="kpi-value">${todayDel}</span><span class="kpi-unit">건</span>
        <span class="kpi-date">${escapeHtml(refDate)}</span>
      </div>
    </div>

    <div class="amount-split listing-split">
      <div class="amount-left">
        <div class="amount-card">
          <h4>신규상장 <span class="amt-sub">(최근 3개월 · ${news.length}건)</span></h4>
          <div class="listing-row listing-new head">
            <span class="l-name">회사명</span>
            <span class="l-date">상장일</span>
            <span class="l-sector">업종</span>
          </div>
          <div class="listing-rows" id="listing-new-rows"></div>
          <div class="listing-pager" id="listing-new-pager"></div>
        </div>
      </div>
      <div class="amount-right">
        <div class="amount-card">
          <h4>상장폐지 <span class="amt-sub">(최근 3개월 · ${dels.length}건)</span></h4>
          <div class="listing-row listing-del head">
            <span class="l-name">회사명</span>
            <span class="l-date">폐지일자</span>
            <span class="l-reason">폐지사유</span>
          </div>
          <div class="listing-rows" id="listing-del-rows"></div>
          <div class="listing-pager" id="listing-del-pager"></div>
        </div>
      </div>
    </div>
    <div class="amount-footnote">
      자료: 한국거래소 KIND · 최근 3개월 · 스팩(SPAC) 제외 · 상장폐지 사유 전체 포함 ·
      KPI = 기준일 당일 건수 · 매일 23:00(KST) 갱신
    </div>
  `;

  const newRow = r => {
    const today = r.date === refDate;
    return `<div class="listing-row listing-new${today ? " today" : ""}">
      <span class="l-name">${escapeHtml(r.name)}${today ? '<span class="badge-today">NEW</span>' : ""}</span>
      <span class="l-date">${escapeHtml(r.date)}</span>
      <span class="l-sector" title="${escapeAttr(r.sector || "")}">${escapeHtml(r.sector || "")}</span>
    </div>`;
  };
  const delRow = r => {
    const today = r.date === refDate;
    return `<div class="listing-row listing-del${today ? " today" : ""}">
      <span class="l-name">${escapeHtml(r.name)}</span>
      <span class="l-date">${escapeHtml(r.date)}</span>
      <span class="l-reason">${escapeHtml(r.reason || "")}</span>
    </div>`;
  };

  paginateListing(news, "listing-new-rows", "listing-new-pager", newRow);
  paginateListing(dels, "listing-del-rows", "listing-del-pager", delRow);
}

async function fetchListing() {
  // 1순위: data-snapshot 브랜치 (Railway 워커가 매일 갱신)
  try {
    const r = await fetch(LISTING_URL());
    if (r.ok) return r.json();
  } catch (_) { /* fallback */ }
  // 2순위: main 브랜치 시드 파일
  const r = await fetch(LISTING_URL_FALLBACK);
  if (!r.ok) throw new Error("listing.json 로드 실패");
  return r.json();
}

// 페이지당 15건(기본) + 페이지넘김. opts.pageSize = 페이지당 건수, opts.empty = 데이터 없을 때 HTML
// rowFn(item, i, pageItems) — i·pageItems 는 현재 페이지 기준
function paginateListing(items, rowsId, pagerId, rowFn, opts = {}) {
  const size = opts.pageSize || LISTING_PAGE_SIZE;
  const $rows = document.getElementById(rowsId);
  const $pager = document.getElementById(pagerId);
  if (!$rows || !$pager) return;
  if (!items.length) {
    $rows.innerHTML = opts.empty || `<div class="amt-empty">해당 기간 데이터가 없습니다.</div>`;
    $pager.innerHTML = "";
    return;
  }
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  let page = Math.max(1, Math.min(totalPages, opts.page || 1));   // opts.page: 시작 페이지
  function draw() {
    const start = (page - 1) * size;
    $rows.innerHTML = items.slice(start, start + size).map(rowFn).join("");
    // 10개 페이지 단위 윈도우 표시. 페이지가 많으면 « 처음 · ‹ 이전그룹 · › 다음그룹 · » 끝.
    const WIN = 10;
    const gStart = Math.floor((page - 1) / WIN) * WIN + 1;
    const gEnd = Math.min(gStart + WIN - 1, totalPages);
    const many = totalPages > WIN;
    let h = "";
    if (many) {
      h += `<button class="pg-btn" data-go="1" ${page === 1 ? "disabled" : ""}>«</button>`;
      h += `<button class="pg-btn" data-go="${gStart - 1}" ${gStart === 1 ? "disabled" : ""}>‹</button>`;
    } else {
      h += `<button class="pg-btn" data-go="${page - 1}" ${page === 1 ? "disabled" : ""}>‹</button>`;
    }
    for (let p = gStart; p <= gEnd; p++)
      h += `<button class="pg-btn${p === page ? " active" : ""}" data-go="${p}">${p}</button>`;
    if (many) {
      h += `<button class="pg-btn" data-go="${gEnd + 1}" ${gEnd >= totalPages ? "disabled" : ""}>›</button>`;
      h += `<button class="pg-btn" data-go="${totalPages}" ${page === totalPages ? "disabled" : ""}>»</button>`;
    } else {
      h += `<button class="pg-btn" data-go="${page + 1}" ${page === totalPages ? "disabled" : ""}>›</button>`;
    }
    h += `<span class="pg-info">${start + 1}–${Math.min(start + size, items.length)} / ${items.length.toLocaleString()}건</span>`;
    $pager.innerHTML = h;
    $pager.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
      page = Math.max(1, Math.min(totalPages, +b.dataset.go));
      draw();
    });
  }
  draw();
}

// ============== Dart 신규등록 페이지 (Market · Financial · Dart 신규등록, 구 신규등록) ==============
// 데이터 소스: data-snapshot 브랜치 newreg.json (Railway 워커가 매주 갱신).
//   { reference_date, rows:[{회사명, corp_code, rcept_no, 보고서명, 접수일, 외부감사인,
//                            자산총액, 부채총액, 자본총액, 매출액, 영업이익, 당기순이익}] }
// 신규등록 = 조회기준일 시점 감사보고서 이력이 최신 1개 기간뿐인 회사. 재무수치 단위 백만원.
async function renderNewreg() {
  $main.innerHTML = `<div class="amt-loading">데이터 로딩 중...</div>`;
  let data;
  try {
    data = await fetchNewreg();
  } catch (err) {
    $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
    return;
  }
  const rows = (data.rows || []).slice().sort(
    (a, b) => (a.접수일 < b.접수일 ? 1 : a.접수일 > b.접수일 ? -1 : 0));
  const refDate = data.reference_date || "";
  const ts = data.timestamp ? new Date(data.timestamp).toLocaleString("ko-KR") : "";

  $main.innerHTML = `
    <div class="page-title">Dart 신규등록 <span class="crumb">/ Market · Financial</span></div>
    <div class="newreg-footnote">
      자료: 금융감독원 DART · 감사보고서/연결감사보고서 · 재무수치 우선순위 연결→별도 · 스팩(SPAC) 제외 ·
      Dart 신규등록 = 조회기준일 시점 감사보고서 이력이 최신 1개 기간뿐인 회사 · 매주 금요일 21:00(KST) 갱신${ts ? " · 업데이트 " + escapeHtml(ts) : ""}
    </div>
    <div class="newreg-notice">
      <div class="nr-main">아래 회사는 DART내 감사보고서가 신규로 등록된 회사임</div>
      <div class="nr-sub">(조회기준일 : ${escapeHtml(refDate)})</div>
    </div>
    <div class="newreg-tablewrap">
      <table class="newreg">
        <thead>
          <tr>
            <th class="l">회사명</th>
            <th class="l">보고서명</th>
            <th class="c">접수일</th>
            <th class="l">외부감사인</th>
            <th>자산총액<span class="th-unit">(백만원)</span></th>
            <th>부채총액<span class="th-unit">(백만원)</span></th>
            <th>자본총액<span class="th-unit">(백만원)</span></th>
            <th>매출액<span class="th-unit">(백만원)</span></th>
            <th>영업이익<span class="th-unit">(백만원)</span></th>
            <th>당기순이익<span class="th-unit">(백만원)</span></th>
          </tr>
        </thead>
        <tbody id="newreg-body"></tbody>
      </table>
    </div>
    <div class="listing-pager" id="newreg-pager"></div>
  `;
  paginateListing(rows, "newreg-body", "newreg-pager", newregRow);
}

function newregRow(r) {
  return `<tr>
    <td class="td-name" title="${escapeAttr(r.회사명 || "")}">${escapeHtml(r.회사명 || "")}</td>
    <td class="td-report">${newregReport(r.보고서명)}</td>
    <td class="td-date">${newregDate(r.접수일)}</td>
    <td class="td-auditor" title="${escapeAttr(r.외부감사인 || "")}">${escapeHtml(r.외부감사인 || "")}</td>
    <td>${newregMillion(r.자산총액)}</td>
    <td>${newregMillion(r.부채총액)}</td>
    <td>${newregMillion(r.자본총액)}</td>
    <td>${newregMillion(r.매출액)}</td>
    <td>${newregMillion(r.영업이익)}</td>
    <td>${newregMillion(r.당기순이익)}</td>
  </tr>`;
}

function newregMillion(won) {
  if (won === null || won === undefined) return `<span class="nr-null">-</span>`;
  const m = Math.round(won / 1e6);
  const s = Math.abs(m).toLocaleString("en-US");
  return m < 0 ? `<span class="nr-neg">(${s})</span>` : s;
}
function newregDate(d) {
  return (d && d.length === 8) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : (d || "");
}
function newregReport(nm) {
  nm = nm || "";
  const fix = /\[기재정정\]/.test(nm);
  const base = nm.replace(/\[기재정정\]/, "").trim();
  const m = base.match(/^(.*?)\s*(\(\d{4}\.\d{2}\))?$/);
  const type = (m && m[1]) || base;
  const period = (m && m[2]) || "";
  const con = /연결/.test(type);
  return `<span class="${con ? "rp-con" : ""}">${escapeHtml(type)}</span>` +
         (period ? ` <span class="rp-period">${escapeHtml(period)}</span>` : "") +
         (fix ? `<span class="rp-fix">정정</span>` : "");
}

async function fetchNewreg() {
  try {
    const r = await fetch(NEWREG_URL());
    if (r.ok) return r.json();
  } catch (_) { /* fallback */ }
  const r = await fetch(NEWREG_URL_FALLBACK);
  if (!r.ok) throw new Error("newreg.json 로드 실패");
  return r.json();
}

function deltaClass(v) {
  if (!isFinite(v) || v === 0) return "";
  return v > 0 ? "delta-up" : "delta-down";
}

function formatDelta(krw) {
  if (!isFinite(krw)) return "-";
  if (krw === 0) return "0";
  const sign = krw > 0 ? "+" : "−";
  return sign + formatMcap(Math.abs(krw));
}

function formatPct(pct) {
  if (!isFinite(pct)) return "-";
  const sign = pct > 0 ? "+" : pct < 0 ? "" : "";  // 음수는 자체 부호
  return `${sign}${pct.toFixed(2)}%`;
}

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function escapeAttr(s) { return escapeHtml(s); }

// ============== 매출액 페이지 (Market · Financial · 매출액) ==============
// 데이터: industry_mapping.json + snapshot.json (시총 정렬용) + revenue.json (DART 매출)
// 좌: 산업별 매출액, 우: 회사별 매출액 (산업 선택 시).
async function renderMarketRevenue() {
  $main.innerHTML = `<div class="amt-loading" id="amt-loading">매출액 데이터 로딩 중...</div>`;
  try {
    const [mapping, snapshot, revenue] = await Promise.all([
      fetchMapping(),
      fetch(SNAPSHOT_URL()).then(r => {
        if (!r.ok) throw new Error("snapshot.json 로드 실패");
        return r.json();
      }),
      fetch(REVENUE_URL()).then(r => {
        if (!r.ok) throw new Error("revenue.json 로드 실패 — 매출액 워크플로 1회 실행 필요");
        return r.json();
      }),
    ]);
    const data = computeRevenueData(mapping, snapshot, revenue);
    if (!data.industries.length) {
      $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">매출액 데이터 없음</div>`;
      return;
    }
    drawRevenueTables(data, revenue);
  } catch (err) {
    $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
  }
}

function computeRevenueData(mapping, snapshot, revenue) {
  const codeToInfo = {};
  for (const c of mapping.companies) codeToInfo[c.stock_code] = c;
  const codeToSnap = {};
  for (const it of snapshot.items || []) codeToSnap[it.code] = it;

  const companies = [];
  for (const r of revenue.companies || []) {
    const sc = (r.stock_code || "").trim().padStart(6, "0");
    const info = codeToInfo[sc];
    if (!info || !info.major_code) continue;
    const cur = r.current?.revenue;
    const prev = r.previous?.revenue;
    if (cur == null || cur <= 0) continue;
    const change = (prev != null && prev > 0) ? ((cur - prev) / prev) * 100 : null;
    const snap = codeToSnap[sc];
    companies.push({
      code: sc,
      name: info.name || r.name || "",
      mcap: snap?.mcap || 0,
      revenue: cur,
      revenue_date: r.current?.report_date || "",
      revenue_type: r.current?.report_type || "",
      prev_revenue: prev,
      prev_date: r.previous?.report_date || "",
      change_pct: change,
      major_code: info.major_code,
      major_name: info.major_name,
    });
  }

  // 대분류 그룹화 (시총 기준 정렬용 + 회사 정렬용)
  const groups = {};
  for (const c of companies) {
    if (!groups[c.major_code]) {
      groups[c.major_code] = { code: c.major_code, name: c.major_name, companies: [] };
    }
    groups[c.major_code].companies.push(c);
  }
  for (const g of Object.values(groups)) {
    g.companies.sort((a, b) => b.mcap - a.mcap);
    g.totalMcap = g.companies.reduce((s, c) => s + (c.mcap || 0), 0);
    g.totalRevenue = g.companies.reduce((s, c) => s + (c.revenue || 0), 0);
    g.totalPrevRevenue = g.companies.reduce((s, c) => s + (c.prev_revenue || 0), 0);
    g.changePct = (g.totalPrevRevenue > 0)
      ? ((g.totalRevenue - g.totalPrevRevenue) / g.totalPrevRevenue) * 100
      : null;
  }
  const industries = Object.values(groups).sort((a, b) => b.totalMcap - a.totalMcap);
  return { industries, totalCount: companies.length };
}

const REVENUE_TOP_N = 20;

function drawRevenueTables(data, revenue) {
  // 산업별: 시총 기준 상위 20 + 기타
  let indRows;
  if (data.industries.length <= REVENUE_TOP_N) {
    indRows = data.industries.slice();
  } else {
    indRows = data.industries.slice(0, REVENUE_TOP_N);
    const tail = data.industries.slice(REVENUE_TOP_N);
    const tailRev = tail.reduce((s, g) => s + g.totalRevenue, 0);
    const tailPrev = tail.reduce((s, g) => s + g.totalPrevRevenue, 0);
    indRows.push({
      code: "_OTHER",
      name: "기타",
      companies: tail.flatMap(g => g.companies),
      totalRevenue: tailRev,
      totalPrevRevenue: tailPrev,
      changePct: tailPrev > 0 ? ((tailRev - tailPrev) / tailPrev * 100) : null,
      isOther: true,
    });
  }

  const allRev  = data.industries.reduce((s, g) => s + g.totalRevenue, 0);
  const allPrev = data.industries.reduce((s, g) => s + g.totalPrevRevenue, 0);
  const allPct  = allPrev > 0 ? ((allRev - allPrev) / allPrev * 100) : null;

  const ts = revenue.generated_at
    ? new Date(revenue.generated_at).toLocaleString("ko-KR")
    : "-";
  const statusText = `${data.totalCount.toLocaleString()}개 종목 · 갱신 ${ts}`;
  const initialIndustry = data.industries[0]?.name || "";

  // 좌측 HTML
  let leftHtml = `
    <div class="amount-toolbar amount-title-bar">
      <div class="page-title">매출액 <span class="crumb">/ Market · Financial</span></div>
      <div class="amount-meta">${escapeHtml(statusText)}</div>
    </div>
    <div class="amount-card">
      <h4>산업별 매출액 <span class="amt-sub">(시총 상위 ${REVENUE_TOP_N})</span></h4>
      <div class="rev-row head">
        <span>산업</span>
        <span class="num">매출액</span>
        <span class="date">일자</span>
        <span class="num">전기 매출액</span>
        <span class="date">일자</span>
        <span class="num">Change(%)</span>
      </div>
      <div class="rev-row selected" id="rev-ind-selected">
        <span class="ent-name placeholder">회사명 입력 시 해당 산업 표시</span>
        <span class="num"></span>
        <span class="date"></span>
        <span class="num"></span>
        <span class="date"></span>
        <span class="num"></span>
      </div>
  `;
  indRows.forEach(g => {
    leftHtml += `<div class="rev-row${g.isOther ? ' other' : ''}" data-industry="${escapeAttr(g.name)}">
      <span class="ent-name">${escapeHtml(g.name)}</span>
      <span class="num">${formatRevenue(g.totalRevenue)}</span>
      <span class="date">—</span>
      <span class="num">${g.totalPrevRevenue ? formatRevenue(g.totalPrevRevenue) : "-"}</span>
      <span class="date">—</span>
      <span class="num ${revChangeClass(g.changePct)}">${formatRevPct(g.changePct)}</span>
    </div>`;
  });
  leftHtml += `<div class="rev-row total">
    <span class="ent-name">합계</span>
    <span class="num">${formatRevenue(allRev)}</span>
    <span class="date">—</span>
    <span class="num">${allPrev ? formatRevenue(allPrev) : "-"}</span>
    <span class="date">—</span>
    <span class="num ${revChangeClass(allPct)}">${formatRevPct(allPct)}</span>
  </div></div>`;

  // 우측 HTML
  const rightHtml = `
    <div class="amount-toolbar amount-search">
      <div class="search-block">
        <label for="rev-company">회사명</label>
        <span class="sep">:</span>
        <input type="text" id="rev-company" placeholder="회사명을 입력하세요" autocomplete="off" />
      </div>
      <div class="search-block search-result">
        <label>산업</label>
        <span class="sep">:</span>
        <span id="rev-industry-display">${escapeHtml(initialIndustry)}</span>
      </div>
    </div>
    <div class="amount-card">
      <h4>회사별 매출액 <span class="amt-sub">(선택 산업 내 시총 상위 ${REVENUE_TOP_N})</span></h4>
      <div id="rev-companies-table"></div>
    </div>
  `;

  $main.innerHTML = `
    <div class="amount-split rev-split" id="revenue-split">
      <div class="amount-left">${leftHtml}</div>
      <div class="amount-right">${rightHtml}</div>
    </div>
    <div class="amount-footnote">
      매출액 = DART 단일회사 주요계정(fnlttSinglAcntAll) 당기/전기 누적 매출 ·
      산업 분류: 한국표준산업분류 11차 대분류 ·
      각 표 시총 기준 상위 20개 + 기타로 합산
    </div>
  `;
  const split = document.getElementById("revenue-split");

  setSelection(initialIndustry, null);

  split.querySelectorAll(".rev-row[data-industry]").forEach(row => {
    if (row.classList.contains("other") || row.classList.contains("head") || row.classList.contains("total") || row.classList.contains("selected")) return;
    row.addEventListener("click", () => setSelection(row.dataset.industry, null));
  });

  // 우측 입력 — 회사명 검색. 매칭 시 그 회사 + 회사가 속한 산업을 선택.
  const $input = document.getElementById("rev-company");
  const handleSearch = () => {
    const v = $input.value.trim();
    if (!v) return;
    const lower = v.toLowerCase();
    let exact = null, partial = null;
    for (const ind of data.industries) {
      for (const c of ind.companies) {
        if (!c.name) continue;
        if (c.name === v) { exact = { ind, c }; break; }
        if (!partial && c.name.toLowerCase().includes(lower)) partial = { ind, c };
      }
      if (exact) break;
    }
    const result = exact || partial;
    if (result) setSelection(result.ind.name, result.c);
  };
  $input.addEventListener("change", handleSearch);
  $input.addEventListener("keydown", e => { if (e.key === "Enter") handleSearch(); });

  function setSelection(industryName, company) {
    split.querySelectorAll(".rev-row[data-industry]").forEach(r => {
      r.classList.toggle("active", r.dataset.industry === industryName);
    });
    const $disp = document.getElementById("rev-industry-display");
    if ($disp) $disp.textContent = industryName;

    // 좌측 선택 row 갱신 (선택된 산업의 매출액 합산 정보)
    const ind = data.industries.find(g => g.name === industryName);
    const $leftSel = document.getElementById("rev-ind-selected");
    if ($leftSel && ind) {
      $leftSel.innerHTML = `
        <span class="ent-name">${escapeHtml(ind.name)}</span>
        <span class="num">${formatRevenue(ind.totalRevenue)}</span>
        <span class="date">—</span>
        <span class="num">${ind.totalPrevRevenue ? formatRevenue(ind.totalPrevRevenue) : "-"}</span>
        <span class="date">—</span>
        <span class="num ${revChangeClass(ind.changePct)}">${formatRevPct(ind.changePct)}</span>
      `;
    }

    drawRevenueCompanyTable(industryName, data, company);
  }
}

function drawRevenueCompanyTable(industryName, data, selectedCompany) {
  const $tbl = document.getElementById("rev-companies-table");
  if (!$tbl) return;
  const ind = data.industries.find(g => g.name === industryName);
  if (!ind) {
    $tbl.innerHTML = `<div class="amt-empty">해당 산업을 찾을 수 없습니다.</div>`;
    return;
  }

  let rows;
  if (ind.companies.length <= REVENUE_TOP_N) {
    rows = ind.companies.slice();
  } else {
    rows = ind.companies.slice(0, REVENUE_TOP_N);
    const tail = ind.companies.slice(REVENUE_TOP_N);
    const tailRev = tail.reduce((s, c) => s + (c.revenue || 0), 0);
    const tailPrev = tail.reduce((s, c) => s + (c.prev_revenue || 0), 0);
    rows.push({
      code: "_OTHER_CO",
      name: "기타",
      revenue: tailRev,
      prev_revenue: tailPrev,
      revenue_date: "",
      prev_date: "",
      change_pct: tailPrev > 0 ? ((tailRev - tailPrev) / tailPrev * 100) : null,
      isOther: true,
    });
  }

  let html = `
    <div class="rev-row head">
      <span>회사명</span>
      <span class="num">매출액</span>
      <span class="date">일자</span>
      <span class="num">전기 매출액</span>
      <span class="date">일자</span>
      <span class="num">Change(%)</span>
    </div>
  `;

  // 선택 row: 검색한 회사의 매출액을 상단에 강조 (없으면 placeholder).
  // 해당 산업 내 시총 상위 20에 들지 않아도 항상 표시.
  if (selectedCompany) {
    html += `<div class="rev-row selected">
      <span class="ent-name">${escapeHtml(selectedCompany.name)}</span>
      <span class="num">${formatRevenue(selectedCompany.revenue)}</span>
      <span class="date">${formatYYMMDD(selectedCompany.revenue_date)}</span>
      <span class="num">${selectedCompany.prev_revenue ? formatRevenue(selectedCompany.prev_revenue) : "-"}</span>
      <span class="date">${formatYYMMDD(selectedCompany.prev_date)}</span>
      <span class="num ${revChangeClass(selectedCompany.change_pct)}">${formatRevPct(selectedCompany.change_pct)}</span>
    </div>`;
  } else {
    html += `<div class="rev-row selected">
      <span class="ent-name placeholder">회사명을 입력하세요</span>
      <span class="num"></span>
      <span class="date"></span>
      <span class="num"></span>
      <span class="date"></span>
      <span class="num"></span>
    </div>`;
  }

  rows.forEach(c => {
    html += `<div class="rev-row${c.isOther ? ' other' : ''}">
      <span class="ent-name">${escapeHtml(c.name)}</span>
      <span class="num">${formatRevenue(c.revenue)}</span>
      <span class="date">${c.isOther ? "—" : formatYYMMDD(c.revenue_date)}</span>
      <span class="num">${c.prev_revenue ? formatRevenue(c.prev_revenue) : "-"}</span>
      <span class="date">${c.isOther ? "—" : formatYYMMDD(c.prev_date)}</span>
      <span class="num ${revChangeClass(c.change_pct)}">${formatRevPct(c.change_pct)}</span>
    </div>`;
  });
  html += `<div class="rev-row total">
    <span class="ent-name">합계</span>
    <span class="num">${formatRevenue(ind.totalRevenue)}</span>
    <span class="date">—</span>
    <span class="num">${ind.totalPrevRevenue ? formatRevenue(ind.totalPrevRevenue) : "-"}</span>
    <span class="date">—</span>
    <span class="num ${revChangeClass(ind.changePct)}">${formatRevPct(ind.changePct)}</span>
  </div>`;
  $tbl.innerHTML = html;
}

function formatRevenue(krw) {
  if (!isFinite(krw) || krw == null) return "-";
  return formatMcap(krw);  // 동일 포맷 (억원/조원)
}

function formatRevPct(pct) {
  if (pct == null || !isFinite(pct)) return "-";
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(2)}%`;
}

function revChangeClass(pct) {
  if (pct == null || !isFinite(pct) || pct === 0) return "";
  return pct > 0 ? "delta-up" : "delta-down";
}

// "2026-03-31" → "26.03.31"
function formatYYMMDD(s) {
  if (!s) return "—";
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return s;
  return `${m[1].slice(2)}.${m[2]}.${m[3]}`;
}

// ============== 재무현황 페이지 (Market · Financial · 재무현황) ==============
// 좌: 재무상태표 (자산/부채/자본 총계), 우: 손익계산서 (10계정)
// 산업명 OR 회사명 검색 (autocomplete) — 한쪽 입력 시 다른쪽 입력 disabled
const BS_LABELS = ["자산총계", "부채총계", "자본총계"];
const IS_LABELS = [
  "매출액", "매출원가", "판매관리비", "영업이익",
  "영업외수익", "영업외비용", "영업외손익",
  "법인세차감전손익", "법인세", "당기순이익",
];

async function renderFinancialStatus() {
  $main.innerHTML = `<div class="amt-loading">재무현황 데이터 로딩 중...</div>`;
  try {
    const [mapping, finStatus] = await Promise.all([
      fetchMapping(),
      fetch(FIN_STATUS_URL()).then(r => {
        if (!r.ok) throw new Error("financial_status.json 로드 실패 — 워크플로 1회 실행 필요");
        return r.json();
      }),
    ]);
    const data = computeFinStatusData(mapping, finStatus);
    if (!data.companies.length) {
      $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">재무현황 데이터 없음</div>`;
      return;
    }
    drawFinStatusPage(data, finStatus);
  } catch (err) {
    $main.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
  }
}

function computeFinStatusData(mapping, finStatus) {
  const codeToInfo = {};
  for (const c of mapping.companies) codeToInfo[c.stock_code] = c;

  const companies = [];
  for (const r of finStatus.companies || []) {
    const sc = (r.stock_code || "").trim().padStart(6, "0");
    const info = codeToInfo[sc];
    if (!info || !info.major_code) continue;
    companies.push({
      code: sc,
      name: info.name || r.name || "",
      industry: info.major_name,
      industry_code: info.major_code,
      bs: r.bs || {},
      is: r.is || {},
      report_year: r.report_year,
      y0_date: r.y0_date || null,   // 당기 기준일 (DART 기말일)
      y1_date: r.y1_date || null,   // 전기 기준일
    });
  }

  const groups = {};
  for (const c of companies) {
    if (!groups[c.industry_code]) {
      groups[c.industry_code] = {
        code: c.industry_code, name: c.industry, companies: [],
      };
    }
    groups[c.industry_code].companies.push(c);
  }
  for (const g of Object.values(groups)) {
    g.bs = aggregateAccounts(g.companies.map(c => c.bs), BS_LABELS);
    g.is = aggregateAccounts(g.companies.map(c => c.is), IS_LABELS);
    // 산업 합산은 구성사 결산일이 섞일 수 있어 최빈 기준일을 대표값으로 사용
    g.y0_date = modeOf(g.companies.map(c => c.y0_date));
    g.y1_date = modeOf(g.companies.map(c => c.y1_date));
  }
  // 자산총계(직전) 기준으로 산업 정렬
  const industries = Object.values(groups).sort((a, b) =>
    (b.bs["자산총계"]?.y0 || 0) - (a.bs["자산총계"]?.y0 || 0)
  );
  return { industries, companies, target_year: finStatus.target_year };
}

// 최빈값(가장 자주 나오는 비어있지 않은 값) — 산업 합산 대표 기준일 산출용
function modeOf(arr) {
  const counts = {};
  let best = null, bestN = 0;
  for (const v of arr) {
    if (!v) continue;
    counts[v] = (counts[v] || 0) + 1;
    if (counts[v] > bestN) { bestN = counts[v]; best = v; }
  }
  return best;
}

// 결산일 폴백: 데이터에 실제 기준일이 없을 때 사업보고서 연도로 'YYYY.12.31' 유추
function finDateOr(actual, year) {
  if (actual) return actual;
  return (year != null && isFinite(year)) ? `${year}.12.31` : "";
}

// 표시용 단축: 'YYYY.MM.DD' → 'YY.MM.DD' (저장값은 그대로 유지, 화면에서만 축약)
function fmtFinDateShort(s) {
  if (!s) return "";
  return String(s).replace(/^\d{2}(\d{2})\./, "$1.");
}

function aggregateAccounts(accountDicts, labels) {
  const out = {};
  for (const label of labels) {
    let sum0 = 0, sum1 = 0, n0 = 0, n1 = 0;
    for (const d of accountDicts) {
      const v = d[label];
      if (!v) continue;
      if (v.y0 != null) { sum0 += v.y0; n0 += 1; }
      if (v.y1 != null) { sum1 += v.y1; n1 += 1; }
    }
    out[label] = {
      y0: n0 > 0 ? sum0 : null,
      y1: n1 > 0 ? sum1 : null,
    };
  }
  return out;
}

function drawFinStatusPage(data, finStatus) {
  const ts = finStatus.generated_at
    ? new Date(finStatus.generated_at).toLocaleString("ko-KR")
    : "-";
  const reportYear = finStatus.target_year || "-";
  const statusText = `${data.companies.length.toLocaleString()}개 종목 · ${reportYear} 사업보고서 기준 · 갱신 ${ts}`;

  $main.innerHTML = `
    <div class="amount-toolbar amount-title-bar">
      <div class="page-title">재무현황 <span class="crumb">/ Market · Financial</span></div>
      <div class="amount-meta">${escapeHtml(statusText)}</div>
    </div>

    <div class="amount-toolbar amount-search fin-search">
      <div class="search-block" id="fin-industry-block">
        <label for="fin-industry">산업</label>
        <span class="sep">:</span>
        <input type="text" id="fin-industry" placeholder="산업명을 입력하세요" autocomplete="off" />
      </div>
      <div class="search-block" id="fin-company-block">
        <label for="fin-company">회사명</label>
        <span class="sep">:</span>
        <input type="text" id="fin-company" placeholder="회사명을 입력하세요" autocomplete="off" />
      </div>
    </div>

    <div class="amount-split">
      <div class="amount-left">
        <div class="amount-card">
          <h4>재무상태표 <span class="amt-sub" id="fin-bs-sub">선택 없음</span></h4>
          <div id="fin-bs-table"></div>
        </div>
      </div>
      <div class="amount-right">
        <div class="amount-card">
          <h4>손익계산서 <span class="amt-sub" id="fin-is-sub">선택 없음</span></h4>
          <div id="fin-is-table"></div>
        </div>
      </div>
    </div>
    <div class="amount-footnote">
      재무상태표·손익계산서 = DART 단일회사 주요계정(fnlttSinglAcntAll) 사업보고서 기준 ·
      산업 분류: 한국표준산업분류 11차 대분류 ·
      산업명 입력 시 해당 산업 전체 합산 / 회사명 입력 시 개별 표시 ·
      한쪽 입력 시 다른쪽은 자동 비활성
    </div>
  `;

  // 초기 — 둘 다 빈 상태, 빈 테이블만 표시
  drawFinTable("fin-bs-table", null, BS_LABELS, null);
  drawFinTable("fin-is-table", null, IS_LABELS, null);

  setupFinSearch(data);
}

function setupFinSearch(data) {
  const $ind = document.getElementById("fin-industry");
  const $co  = document.getElementById("fin-company");
  const $indBlock = document.getElementById("fin-industry-block");
  const $coBlock  = document.getElementById("fin-company-block");

  const industryNames = data.industries.map(g => g.name);
  const companyNames  = data.companies.map(c => c.name);
  const targetYear    = data.target_year;

  const setDisabled = (block, on) => {
    block.classList.toggle("disabled", on);
    const inp = block.querySelector("input");
    if (inp) inp.disabled = on;
  };

  // 산업 입력 → 데이터 표시 + 회사 비활성화
  const applyIndustry = (name) => {
    const ind = data.industries.find(g => g.name === name);
    if (!ind) return;
    $ind.value = name;
    $co.value = "";
    setDisabled($coBlock, true);
    setDisabled($indBlock, false);
    document.getElementById("fin-bs-sub").textContent = `(산업 합산: ${ind.name})`;
    document.getElementById("fin-is-sub").textContent = `(산업 합산: ${ind.name})`;
    const dates = {
      y0: finDateOr(ind.y0_date, targetYear),
      y1: finDateOr(ind.y1_date, targetYear != null ? targetYear - 1 : null),
    };
    drawFinTable("fin-bs-table", ind.bs, BS_LABELS, dates);
    drawFinTable("fin-is-table", ind.is, IS_LABELS, dates);
  };

  // 회사 입력 → 데이터 표시 + 산업 비활성화 (산업 input에는 회사가 속한 산업 자동 표시)
  const applyCompany = (name) => {
    const co = data.companies.find(c => c.name === name);
    if (!co) return;
    $co.value = co.name;
    $ind.value = co.industry;
    setDisabled($indBlock, true);
    setDisabled($coBlock, false);
    document.getElementById("fin-bs-sub").textContent = `(${co.name} · ${co.industry})`;
    document.getElementById("fin-is-sub").textContent = `(${co.name} · ${co.industry})`;
    const dates = {
      y0: finDateOr(co.y0_date, co.report_year),
      y1: finDateOr(co.y1_date, co.report_year != null ? co.report_year - 1 : null),
    };
    drawFinTable("fin-bs-table", co.bs, BS_LABELS, dates);
    drawFinTable("fin-is-table", co.is, IS_LABELS, dates);
  };

  // 입력값을 사용자가 직접 지운 경우 — 둘 다 비면 음영 해제 + 빈 표 복원
  $ind.addEventListener("input", () => {
    if (!$ind.value.trim()) {
      setDisabled($coBlock, false);
      if (!$co.value.trim()) {
        document.getElementById("fin-bs-sub").textContent = "선택 없음";
        document.getElementById("fin-is-sub").textContent = "선택 없음";
        drawFinTable("fin-bs-table", null, BS_LABELS, null);
        drawFinTable("fin-is-table", null, IS_LABELS, null);
      }
    }
  });
  $co.addEventListener("input", () => {
    if (!$co.value.trim()) {
      setDisabled($indBlock, false);
      $ind.value = "";  // 회사 검색을 지웠으면 자동 채워졌던 산업명도 제거
      document.getElementById("fin-bs-sub").textContent = "선택 없음";
      document.getElementById("fin-is-sub").textContent = "선택 없음";
      drawFinTable("fin-bs-table", null, BS_LABELS, null);
      drawFinTable("fin-is-table", null, IS_LABELS, null);
    }
  });

  attachAutocomplete($ind, industryNames, applyIndustry);
  attachAutocomplete($co,  companyNames,  applyCompany);
}

function drawFinTable(elemId, accounts, labels, dates) {
  const $tbl = document.getElementById(elemId);
  if (!$tbl) return;
  const dY0 = fmtFinDateShort(dates?.y0);   // 당기 일자
  const dY1 = fmtFinDateShort(dates?.y1);   // 전기 일자
  let html = `
    <div class="fin-row head">
      <span>계정명</span>
      <span class="num">전기</span>
      <span class="num fin-date">일자</span>
      <span class="num">당기</span>
      <span class="num fin-date">일자</span>
      <span class="num">YoY(%)</span>
    </div>
  `;
  for (const label of labels) {
    const v = accounts?.[label];
    const y0 = v?.y0, y1 = v?.y1;
    const yoy = (y0 != null && y1 != null && y1 !== 0)
      ? ((y0 - y1) / Math.abs(y1)) * 100
      : null;
    // 기준일은 해당 칸에 값이 있을 때만 표기
    const dispY1 = (y1 != null) ? dY1 : "";
    const dispY0 = (y0 != null) ? dY0 : "";
    html += `<div class="fin-row">
      <span class="acct-name">${escapeHtml(label)}</span>
      <span class="num">${formatFinAmount(y1)}</span>
      <span class="num fin-date">${escapeHtml(dispY1)}</span>
      <span class="num">${formatFinAmount(y0)}</span>
      <span class="num fin-date">${escapeHtml(dispY0)}</span>
      <span class="num ${revChangeClass(yoy)}">${formatRevPct(yoy)}</span>
    </div>`;
  }
  $tbl.innerHTML = html;
}

// 음수까지 처리하는 금액 포매터 (IS의 손실/적자 대응). 빈값 → "" .
function formatFinAmount(krw) {
  if (krw == null || !isFinite(krw)) return "";
  if (krw === 0) return "0";
  const abs = Math.abs(krw);
  const eok = abs / 1e8;
  let s;
  if (eok >= 10000) {
    s = (eok / 10000).toLocaleString("ko-KR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "조원";
  } else {
    s = Math.round(eok).toLocaleString("ko-KR") + "억원";
  }
  return (krw < 0 ? "−" : "") + s;
}

// 재사용 가능한 autocomplete (검색 input 하단에 dropdown 표시).
// items: 후보 문자열 배열, onSelect(selectedString) 콜백.
function attachAutocomplete(input, items, onSelect) {
  const wrap = input.closest(".search-block");
  if (!wrap) return;
  let dropdown = null;
  let activeIdx = -1;
  let curMatches = [];

  const close = () => {
    if (dropdown) { dropdown.remove(); dropdown = null; }
    activeIdx = -1; curMatches = [];
  };
  const open = () => {
    if (dropdown) return;
    dropdown = document.createElement("div");
    dropdown.className = "ac-dropdown";
    wrap.appendChild(dropdown);
  };
  const filter = (q) => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const prefix = [], partial = [];
    for (const x of items) {
      const lx = x.toLowerCase();
      if (lx.startsWith(t)) prefix.push(x);
      else if (lx.includes(t)) partial.push(x);
      if (prefix.length + partial.length >= 50) break;
    }
    const seen = new Set();
    const merged = [];
    for (const x of [...prefix, ...partial]) {
      if (!seen.has(x)) { seen.add(x); merged.push(x); }
      if (merged.length >= 10) break;
    }
    return merged;
  };
  const render = () => {
    if (!dropdown) return;
    dropdown.innerHTML = curMatches.map((m, i) =>
      `<div class="ac-item${i === activeIdx ? ' active' : ''}" data-idx="${i}">${escapeHtml(m)}</div>`
    ).join("");
    dropdown.querySelectorAll(".ac-item").forEach(el => {
      // mousedown — input의 blur 이벤트보다 먼저 처리되어 close()가 안 일어남
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const idx = parseInt(el.dataset.idx, 10);
        const sel = curMatches[idx];
        close();
        onSelect(sel);
      });
    });
  };

  input.addEventListener("input", () => {
    curMatches = filter(input.value);
    if (curMatches.length === 0) { close(); return; }
    open();
    activeIdx = -1;
    render();
  });

  input.addEventListener("blur", () => setTimeout(close, 150));

  input.addEventListener("keydown", (e) => {
    if (!dropdown || curMatches.length === 0) {
      if (e.key === "Enter" && input.value.trim()) {
        const t = input.value.trim().toLowerCase();
        const hit = items.find(x => x.toLowerCase() === t)
                 || items.find(x => x.toLowerCase().includes(t));
        if (hit) onSelect(hit);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIdx = Math.min(curMatches.length - 1, activeIdx + 1);
      render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = Math.max(0, activeIdx - 1);
      render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const idx = activeIdx >= 0 ? activeIdx : 0;
      const sel = curMatches[idx];
      close();
      onSelect(sel);
    } else if (e.key === "Escape") {
      close();
    }
  });
}

// ============== Trading Multiple (Valuation · Equity · Trading) ==============
// 회사 검색 → Trailing(LTM) PER · EV/EBITDA + 재무지표 기준 + 산출 브리지 + 일별 추이 차트 + 동종 산업 비교.
// 데이터 (data-snapshot 브랜치):
//   trading_idx.json         회사별 주식수 + 최근 LTM 행 2개          (월 1회, Railway Monthly DART/M)
//   trading_q_NN.json        회사별 LTM 분기 이력 = 추이 차트 분모     (월 1회, 40샤드)
//   trading_px_recent.json   당월 일별 종가 + 종목별 최신 종가(last)   (매일, Railway 신규상장/폐지 서비스)
//   trading_px_hist_NN.json  마감 월 일별 종가·상장주식수 이력        (월 1회, 40샤드)
//   industry_mapping.json    동종 산업 = KSIC 중분류
// 금액: 재무 파일은 백만원, 화면은 억원/조원. 시가총액 = 종가 × 상장주식수 × 유통비율(DART 유통주식수 ÷ 발행주식총수).
const TRADING_IDX_URL = () => `${RAW_BASE}/trading_idx.json${CACHE_BUST()}`;
const TRADING_RECENT_URL = () => `${RAW_BASE}/trading_px_recent.json${CACHE_BUST()}`;
const TRADING_Q_URL = n => `${RAW_BASE}/trading_q_${String(n).padStart(2, "0")}.json${CACHE_BUST()}`;
const TRADING_HIST_URL = n => `${RAW_BASE}/trading_px_hist_${String(n).padStart(2, "0")}.json${CACHE_BUST()}`;
const TM_SHARDS = 40;
const TM_CHIPS = ["005930", "000660", "005380", "035420", "034220"];
const TM_RANGES = { "3M": 3, "6M": 6, "1Y": 12, "3Y": 36 };
const TM_PEER_PAGE = 15;
const TM_C = { primary: "#1B65B6", text: "#1A2E48", text2: "#5A6B82", text3: "#8A9AAE",
               grid: "#ECF0F5", fil: "#B5C1D0", nm: "#EEF1F5" };
const TM = { ready: null, U: null, list: [], byInd: {}, recent: null, toRow: null,
             priceDate: "", latestPeriod: "", shard: {}, series: {},
             cur: "005930", range: "1Y", band: true, table: false, bound: false };

// ---------- 포맷 (빼기 = ASCII '-') ----------
const tmShard = code => parseInt(code, 36) % TM_SHARDS;
function tmNf(v, d = 0) {
  if (v == null || !isFinite(v)) return "";
  const s = Math.abs(v).toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
  return (v < 0 && Math.abs(v) >= 0.5 * Math.pow(10, -d) ? "-" : "") + s;
}
const tmEok = v => v == null ? "-" : tmNf(Math.round(v / 100));                 // 백만원 → 억원
const tmEokCls = v => v == null ? `<span class="nmv">-</span>` : `<span class="${v < 0 ? "neg" : ""}">${tmEok(v)}</span>`;
const tmJo = v => v == null ? "-" : Math.abs(v) >= 1e6
  ? `${tmNf(v / 1e6, 1)}<span class="u">조원</span>` : `${tmEok(v)}<span class="u">억원</span>`;
const tmJoTxt = v => v == null ? "-" : Math.abs(v) >= 1e6 ? `${tmNf(v / 1e6, 1)}조원` : `${tmEok(v)}억원`;
const TM_WHY = { loss: "N/M", negev: "N/M", na: "N/A", fin: "N/A" };
const tmX = (v, why) => v != null ? `${tmNf(v, 1)}x` : why ? (TM_WHY[why] || "N/A") : "-";
const tmD = s => s ? `${s.slice(2, 4)}.${s.slice(5, 7)}.${s.slice(8, 10)}` : "";   // 2026-12-30 → 26.12.30
const tmQ = p => p ? `${p.slice(2, 4)}.${p.slice(5)}` : "";                        // 2026.3Q → 26.3Q
function tmLtmSpan(p) {                                                              // 2026.3Q → 25.4Q~26.3Q
  const y = +p.slice(2, 4), n = +p[5];
  let sy = y, sn = n - 3;
  if (sn <= 0) { sn += 4; sy -= 1; }
  return `${String(sy).padStart(2, "0")}.${sn}Q~${tmQ(p)}`;
}
const tmReport = p => p ? `${p.slice(0, 4)}년 ${{ "1Q": "1분기보고서", "2Q": "반기보고서", "3Q": "3분기보고서", "4Q": "사업보고서" }[p.slice(5)] || p}` : "";
const tmDays = (a, b) => (Date.parse(b) - Date.parse(a)) / 864e5;
const tmWK = ["일", "월", "화", "수", "목", "금", "토"];
const tmMedian = a => {
  const v = a.filter(x => x != null).sort((x, y) => x - y);
  if (!v.length) return null;
  const h = Math.floor(v.length / 2);
  return v.length % 2 ? v[h] : (v[h - 1] + v[h]) / 2;
};
const tmMean = a => { const v = a.filter(x => x != null); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
// 상·하위 10% 제외 평균 (PER 수천 배 소형사 등 극단값이 단순평균을 왜곡하므로 동종 비교용)
const tmTrimMean = a => {
  const v = a.filter(x => x != null).sort((x, y) => x - y);
  const k = Math.floor(v.length * 0.1);
  return tmMean(v.slice(k, v.length - k));
};
const tmPct = v => `${v >= 0 ? "+" : ""}${tmNf(v, 1)}%`;

// ---------- 데이터 로드 ----------
async function tmJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url.split("/").pop().split("?")[0]} 로드 실패 (HTTP ${r.status})`);
  return r.json();
}
function tmLoad() {
  if (!TM.ready) {
    TM.ready = Promise.all([tmJSON(TRADING_IDX_URL()), tmJSON(TRADING_RECENT_URL()), fetchMapping()])
      .then(([idx, recent, mapping]) => tmBuild(idx, recent, mapping))
      .catch(e => { TM.ready = null; throw e; });
  }
  return TM.ready;
}
function tmShardJSON(kind, n) {
  const k = kind + n;
  if (!TM.shard[k]) {
    TM.shard[k] = tmJSON(kind === "q" ? TRADING_Q_URL(n) : TRADING_HIST_URL(n))
      .catch(e => { delete TM.shard[k]; throw e; });
  }
  return TM.shard[k];
}

// 그날까지 공시된 최신 LTM 행 (공시일 ≤ d 중 가장 늦은 분기)
function tmRowAt(rows, d) {
  let r = null;
  for (const x of rows) if (x.filed <= d && (!r || x.p > r.p)) r = x;
  return r;
}

// 배수 계산 — why: loss(적자·0 이하) / negev(EV<0) / na(자료 없음) / fin(금융업 EV/EBITDA 미산출)
function tmMult(u, mcap, row) {
  const o = { mcap, row, per: null, evx: null, ev: null, nd: null, perWhy: "na", evWhy: u.fin ? "fin" : "na" };
  if (mcap == null || !row) return o;
  const ni = row.ltm_nio, eb = row.ltm_ebitda;
  if (ni != null) { o.perWhy = ni > 0 ? null : "loss"; if (ni > 0) o.per = mcap / ni; }
  if (row.debt != null || row.cash != null) {
    o.nd = (row.debt || 0) - (row.cash || 0) - (row.sti || 0);
    o.ev = mcap + o.nd + (row.nci || 0);
  }
  if (!u.fin && eb != null && o.ev != null) {
    if (eb <= 0) o.evWhy = "loss";
    else if (o.ev <= 0) o.evWhy = "negev";
    else { o.evWhy = null; o.evx = o.ev / eb; }
  }
  return o;
}

// 최신 거래일 기준 (KPI · 동종 산업 비교)
function tmLatest(u) {
  const last = TM.recent.last, nm = TM.recent.nm || {};
  const [d, close, cmp, listed] = last[u.code];
  const shares = listed != null ? Math.round(listed * u.cRatio) : null;
  const mcapC = shares != null ? close * shares / 1e6 : null;
  const prefs = [];
  for (const pc of u.pref) {
    const P = last[pc];
    if (!P || P[3] == null || tmDays(P[0], d) > 14) continue;      // 상장폐지·장기 거래정지 우선주 제외
    const sh = Math.round(P[3] * u.pRatio);
    prefs.push({ code: pc, n: nm[pc] || pc, px: P[1], listed: P[3], sh, mcap: P[1] * sh / 1e6 });
  }
  const mcapP = prefs.reduce((s, x) => s + x.mcap, 0);
  const mcap = mcapC != null ? mcapC + mcapP : null;
  const base = close - cmp;
  return { date: d, close, cmp, chg: base > 0 ? cmp / base * 100 : null, listed, shares, mcapC, mcapP, prefs,
           stale: tmDays(d, TM.priceDate) > 7, ...tmMult(u, mcap, tmRowAt(u.rows, d)) };
}

function tmBuild(idx, recent, mapping) {
  const cols = idx.cols;
  TM.toRow = a => { const o = {}; cols.forEach((c, i) => { o[c] = a[i]; }); return o; };
  recent.last = recent.last || {};
  TM.recent = recent;
  TM.latestPeriod = idx.latest_period || "";
  let pd = "";
  for (const v of Object.values(recent.last)) if (v[0] > pd) pd = v[0];
  TM.priceDate = pd;
  const indOf = {};
  for (const c of mapping.companies || []) if (c.stock_code) indOf[c.stock_code] = c;
  // 우선주 = 보통주와 종목코드 앞 5자리가 같은 상장 종목 (예: 005930 → 005935, 005380 → 005385/005387/005389)
  const base5 = {};
  for (const code of Object.keys(idx.companies)) base5[code.slice(0, 5)] = code;
  const prefOf = {};
  for (const code of Object.keys(recent.nm || {})) {
    const b = base5[code.slice(0, 5)];
    if (b && b !== code && !idx.companies[code]) (prefOf[b] = prefOf[b] || []).push(code);
  }
  const U = {}, byInd = {};
  for (const [code, co] of Object.entries(idx.companies)) {
    if (!recent.last[code]) continue;                                  // 시세 없음 (코넥스·상장폐지 등)
    const sh = co.sh, ind = indOf[code];
    const u = {
      code, n: (recent.nm || {})[code] || co.n, dn: co.n, m: (recent.mk || {})[code] || co.m, fin: co.f === 1, sh,
      shOk: !!(sh && sh[0] > 0 && sh[2] != null),
      cRatio: sh && sh[0] > 0 && sh[2] != null ? Math.min(1, sh[2] / sh[0]) : 1,
      pRatio: sh && sh[3] > 0 && sh[5] != null ? Math.min(1, sh[5] / sh[3]) : 1,
      rows: co.r.map(TM.toRow), pref: (prefOf[code] || []).sort(),
      ind: ind ? ind.major_code : null, indName: ind ? ind.major_name : "", smallName: ind ? ind.small_name : "",
    };
    u.v = tmLatest(u);
    U[code] = u;
    if (u.ind) (byInd[u.ind] = byInd[u.ind] || []).push(u);
  }
  for (const arr of Object.values(byInd)) arr.sort((a, b) => (b.v.mcap || 0) - (a.v.mcap || 0));
  TM.U = U;
  TM.byInd = byInd;
  TM.list = Object.values(U).sort((a, b) => (b.v.mcap || 0) - (a.v.mcap || 0));
}

// 회사 1곳의 일별 시계열 (종가·상장주식수 이력 샤드 + 분모 LTM 이력 샤드)
async function tmSeries(u) {
  if (TM.series[u.code]) return TM.series[u.code];
  const codes = [u.code, ...u.pref];
  const ns = [...new Set(codes.map(tmShard))];
  const [qj, ...hj] = await Promise.all([tmShardJSON("q", tmShard(u.code)), ...ns.map(n => tmShardJSON("h", n))]);
  const H = {};
  ns.forEach((n, i) => { H[n] = hj[i]; });
  const R = TM.recent;
  for (const h of hj) {
    if (R.hist_end && h.end !== R.hist_end) throw new Error("주가 이력 갱신 중입니다. 잠시 후 새로고침해 주세요.");
  }
  const hDates = hj[0].dates, rDates = R.dates || [];
  const dates = hDates.concat(rDates), N = dates.length, HN = hDates.length;
  const line = code => {
    const he = H[tmShard(code)].px[code], re = (R.px || {})[code];
    const c = new Array(N).fill(null), sh = new Array(N).fill(null), pts = [];
    if (he) { he.c.forEach((v, i) => { c[i] = v; }); he.s.forEach(p => pts.push(p)); }
    if (re) { re.c.forEach((v, i) => { c[HN + i] = v; }); re.s.forEach(([i, v]) => pts.push([HN + i, v])); }
    pts.sort((a, b) => a[0] - b[0]);
    let k = 0, cur = null;
    for (let i = 0; i < N; i++) { while (k < pts.length && pts[k][0] <= i) cur = pts[k++][1]; sh[i] = cur; }
    return { c, sh };
  };
  const L = line(u.code), P = u.pref.map(line);
  const rows = ((qj.companies || {})[u.code] || []).map(TM.toRow);
  if (!rows.length) rows.push(...u.rows);
  const pts = [], pLast = P.map(() => null);
  for (let i = 0; i < N; i++) {
    P.forEach((p, k) => { if (p.c[i] != null) pLast[k] = [p.c[i], p.sh[i], i]; });
    const close = L.c[i];
    if (close == null) continue;
    let mcap = L.sh[i] != null ? close * L.sh[i] * u.cRatio / 1e6 : null;
    if (mcap != null) {
      for (const x of pLast) if (x && x[1] != null && i - x[2] <= 10) mcap += x[0] * x[1] * u.pRatio / 1e6;
    }
    const d = dates[i], row = tmRowAt(rows, d), m = tmMult(u, mcap, row);
    pts.push({ d, t: Date.parse(d), px: close, mcap, row,
               per: m.per, evx: m.evx, perWhy: m.perWhy, evWhy: m.evWhy });
  }
  return (TM.series[u.code] = { pts, rows });
}

// ---------- 페이지 ----------
async function renderValTrading() {
  $main.innerHTML = `<div class="tmx">
    <div class="tm-titlebar">
      <div class="page-title">Trading Multiple <span class="crumb">/ Valuation · Equity</span></div>
      <div class="tm-meta" id="tm-meta"></div>
    </div>
    <div class="tm-search">
      <div class="search-block" id="tm-co-block">
        <label for="tm-co-input">회사명</label><span class="sep">:</span>
        <input type="text" id="tm-co-input" placeholder="회사명 또는 종목코드를 입력하세요" autocomplete="off" />
      </div>
      <div class="search-block ro">
        <label>산업</label><span class="sep">:</span>
        <span class="ro-val" id="tm-ind">회사 선택 시 자동 표시</span>
      </div>
    </div>
    <div class="tm-chips" id="tm-chips"></div>
    <div id="tm-result"><div class="amt-loading">Trading 데이터 로딩 중...</div></div>
    <div class="tm-footnote">
      <b>PER</b> = 시가총액 ÷ 지배주주순이익(LTM) ·
      <b>EV/EBITDA</b> = (시가총액 + 순차입금 + 비지배지분) ÷ EBITDA(LTM) ·
      <b>시가총액</b> = 종가(KRX) × 유통주식수, 우선주 상장사는 우선주 시가총액 합산 ·
      <b>유통주식수</b> = KRX 상장주식수 × (DART 유통주식수 ÷ 발행주식총수, 최근 정기보고서 '주식의 총수 현황') ·
      <b>LTM</b> = 최근 4개 분기 합 = 당기 누적 + 직전 연간 - 전년 동기 누적 · 재무 = 연결 우선, 없으면 별도 ·
      <b>순차입금</b> = 차입금 + 사채 + 리스부채 - 현금및현금성자산 - 단기금융상품 (LTM 기준 분기말 재무상태표) ·
      <b>EBITDA</b> = 영업이익 + 감가상각비·무형자산상각비(현금흐름표 또는 XBRL 주석) ·
      <b>N/M</b> = 적자(지배주주순이익·EBITDA 0 이하) 또는 EV 0 이하 · <b>N/A</b> = 자료 없음(감가상각비를 공시하지 않는 회사 등) 또는 금융업 EV/EBITDA ·
      <b>추이 차트</b> = 매 거래일 종가로 계산하되 분모는 그날까지 공시된 최신 정기보고서 기준(공시일에 갱신) ·
      <b>동종 산업</b> = 사이트 산업분류(KSIC 중분류) 동일 회사, 중앙값·평균은 자사·N/M·N/A 제외(평균은 상·하위 10%도 제외) ·
      자료: DART 재무정보·XBRL 주석 일괄다운로드(월 1회) · KRX 일별매매정보(매일)
    </div>
  </div>`;
  tmEnsureTips();
  try {
    await tmLoad();
  } catch (e) {
    const $r = document.getElementById("tm-result");
    if ($r) $r.innerHTML = `<div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(e.message)}</div>`;
    return;
  }
  if (!document.getElementById("tm-result")) return;                  // 로딩 중 다른 페이지로 이동
  document.getElementById("tm-meta").textContent =
    `주가 ${tmD(TM.priceDate)} 종가 (KRX) · 재무 ${TM.latestPeriod}까지 공시분 (DART)`;
  tmSetupSearch();
  tmSetupChips();
  tmRender(TM.U[TM.cur] ? TM.cur : "005930");
}

function tmRender(code) {
  const u = TM.U[code];
  const $r = document.getElementById("tm-result");
  if (!u || !$r) return;
  TM.cur = code;
  document.getElementById("tm-co-input").value = u.n;
  document.getElementById("tm-ind").textContent = u.indName
    ? `${u.indName}${u.smallName ? " · " + u.smallName : ""}` : "산업분류 없음";
  document.querySelectorAll(".tmx .tm-chip").forEach(el => el.classList.toggle("on", el.dataset.c === code));

  const peers = u.ind ? TM.byInd[u.ind] : [u];
  const others = peers.filter(p => p !== u);
  const perV = others.map(p => p.v.per), evV = others.filter(p => !p.fin).map(p => p.v.evx);
  const st = {
    medPer: tmMedian(perV), medEv: tmMedian(evV), avgPer: tmTrimMean(perV), avgEv: tmTrimMean(evV),
    nPer: perV.filter(v => v != null).length, nEv: evV.filter(v => v != null).length,
  };
  $r.innerHTML = tmHead(u) + tmBasis(u) + tmKpis(u, st) + tmBridges(u) + tmHistCard() + tmPeerCard(u, peers, st);
  tmStrip("tm-strip-per", peers, u, "per", st.medPer);
  tmStrip("tm-strip-ev", peers.filter(p => !p.fin), u, "evx", st.medEv);
  tmPeerRows(u, peers);
  tmBindHist();
  tmDrawHist(u);
}

function tmHead(u) {
  const v = u.v;
  const chg = v.chg == null ? ""
    : v.chg > 0 ? `<span class="chg up">▲${tmNf(v.chg, 2)}%</span>`
    : v.chg < 0 ? `<span class="chg down">▼${tmNf(-v.chg, 2)}%</span>`
    : `<span class="chg flat">0.00%</span>`;
  const stale = v.stale ? `<div class="tm-stale">최근 거래일 ${tmD(v.date)} — 거래정지·상장폐지 여부 확인 필요</div>` : "";
  return `<div class="card tm-cohead">
    <div>
      <div class="tm-coname">${escapeHtml(u.n)}<span class="code">${u.code}</span></div>
      <div class="tm-cotags"><span class="tm-tag">${escapeHtml(u.m)}</span>${u.fin ? `<span class="tm-tag gray">금융업</span>` : ""}${escapeHtml(u.indName || "산업분류 없음")}</div>
      ${stale}
    </div>
    <div class="tm-quote">
      <div class="tm-q"><div class="lbl">주가 (${tmD(v.date)} 종가)</div><div class="val">${tmNf(v.close)}<span class="u">원</span>${chg}</div></div>
      <div class="tm-q"><div class="lbl">시가총액${v.prefs.length ? " (우선주 포함)" : ""}</div><div class="val">${tmJo(v.mcap)}</div></div>
      <div class="tm-q"><div class="lbl">EV</div><div class="val">${v.ev == null ? `<span class="nmv">-</span>` : tmJo(v.ev)}</div></div>
    </div>
  </div>`;
}

// 재무지표 기준 (연도·분기) — 검색한 회사의 분모가 어느 보고서·시점 기준인지
function tmBasis(u) {
  const r = u.v.row;
  if (!r) return `<div class="card tm-basis"><span class="bk">재무지표 기준</span><span class="bv nmv">공시된 LTM 실적 없음</span></div>`;
  const fsTxt = r.fs === "C" ? "연결" : "별도";
  const filed = `${tmD(r.filed)} ${r.fe ? "공시(추정: 법정 제출기한)" : "공시"}`;
  const shTxt = u.shOk ? `DART ${tmReport(u.sh[6])} · KRX ${tmD(u.v.date)} 상장주식수` : `KRX ${tmD(u.v.date)} 상장주식수 (자기주식 정보 없음)`;
  return `<div class="card tm-basis">
    <div class="b-main"><span class="bk">재무지표 기준</span>
      <span class="b-period">${r.p.slice(0, 4)}년 ${r.p.slice(5, 6)}분기</span>
      <span class="b-src">${tmReport(r.p)} · ${filed} · ${fsTxt}재무제표</span></div>
    <div class="b-grid">
      <div><span class="bl">손익 (LTM)</span><span class="bv">${tmLtmSpan(r.p)} <span class="bs">최근 4개 분기 합</span></span></div>
      <div><span class="bl">재무상태표</span><span class="bv">${tmD(r.end)} <span class="bs">분기말 잔액</span></span></div>
      <div><span class="bl">주식수</span><span class="bv">${shTxt}</span></div>
    </div>
  </div>`;
}

function tmCmpLine(v, med, n) {
  if (med == null) return `동종 산업 비교 대상 없음`;
  let rel = "";
  if (v != null) {
    const p = (v / med - 1) * 100;
    rel = ` 대비 <b>${p >= 0 ? "+" : ""}${tmNf(p, 1)}% ${p >= 0 ? "할증" : "할인"}</b>`;
  }
  return `산업 중앙값 <b>${tmX(med)}</b>${rel} <span class="k-n">(동종 ${n}개사 · 자사·N/M·N/A 제외)</span>`;
}

function tmKpis(u, st) {
  const v = u.v, r = v.row;
  const basis = r ? `Trailing 12M · ${tmLtmSpan(r.p)}` : "Trailing 12M";
  let perF, evF;
  if (!r) perF = evF = "공시된 LTM 실적 없음";
  else {
    perF = v.per != null ? `시가총액 ${tmJoTxt(v.mcap)} ÷ 지배주주순이익(LTM) ${tmJoTxt(r.ltm_nio)}`
      : v.perWhy === "loss" ? `지배주주순이익(LTM) ${tmJoTxt(r.ltm_nio)} → 적자로 산출 불가`
      : `지배주주순이익(LTM) 미공시 → 산출 불가`;
    evF = v.evx != null ? `EV ${tmJoTxt(v.ev)} ÷ EBITDA(LTM) ${tmJoTxt(r.ltm_ebitda)}`
      : v.evWhy === "fin" ? `금융업은 EV/EBITDA를 산출하지 않음`
      : v.evWhy === "loss" ? `EBITDA(LTM) ${tmJoTxt(r.ltm_ebitda)} → 0 이하로 산출 불가`
      : v.evWhy === "negev" ? `EV ${tmJoTxt(v.ev)} (순현금이 시가총액보다 큼) → 산출 불가`
      : r.ltm_ebitda == null ? `감가상각비를 공시하지 않아(DART XBRL) EBITDA 산출 불가`
      : `재무상태표 자료 없음 → 산출 불가`;
  }
  const legend = `<div class="strip-legend"><span><i class="me"></i>${escapeHtml(u.n)}</span><span><i class="peer"></i>동종 산업</span><span><i class="medk"></i> 중앙값</span></div>`;
  const card = (label, val, why, f, cmp, id) => `<div class="card kpi">
      <div class="k-head"><span class="k-label">${label}</span><span class="k-basis">${basis}</span></div>
      <div class="k-value ${val == null ? "nm" : ""}">${tmX(val, why)}</div>
      <div class="k-formula">${f}</div>
      <div class="k-cmp">${cmp}</div>
      ${id ? `<div class="strip" id="${id}"></div>${legend}` : ""}
    </div>`;
  return `<div class="tm-split">
    ${card("PER", v.per, v.perWhy, perF, tmCmpLine(v.per, st.medPer, st.nPer), "tm-strip-per")}
    ${card("EV/EBITDA", v.evx, v.evWhy, evF, u.fin ? "금융업 — 동종 비교 생략" : tmCmpLine(v.evx, st.medEv, st.nEv), u.fin ? null : "tm-strip-ev")}
  </div>`;
}

function tmBrRows(rows) {
  return rows.map((r, i) => {
    const main = `<div class="br-row ${r.cls || ""} ${i === 0 ? "first" : ""}">
      <span class="br-op">${r.op || ""}</span>
      <span class="br-label">${r.label}${r.note ? `<span class="note">${r.note}</span>` : ""}</span>
      <span class="br-val">${r.val}${r.unit ? `<span class="u">${r.unit}</span>` : ""}</span>
    </div>`;
    const subs = (r.subs || []).map(s => `<div class="br-sub"><span></span><span class="sl">${s.label}</span>
      <span class="sv">${s.val}${s.unit ? `<span class="u">${s.unit}</span>` : ""}</span></div>`).join("");
    return main + subs;
  }).join("");
}

function tmBridges(u) {
  const v = u.v, r = v.row, sh = u.sh;
  const span = r ? `LTM ${tmLtmSpan(r.p)}` : "공시 실적 없음";
  const shSubs = [{ label: `상장주식수 (KRX ${tmD(v.date)})`, val: tmNf(v.listed), unit: "주" }];
  if (u.shOk) {
    const exact = sh[0] === v.listed;
    shSubs.push({ label: `(-) 자기주식 (DART ${tmQ(sh[6])}${exact ? "" : " 기준 비율 적용"})`,
                  val: tmNf(v.listed - v.shares), unit: "주" });
  }
  const per = [
    { label: "보통주 주가", note: `${tmD(v.date)} 종가`, val: tmNf(v.close), unit: "원" },
    { op: "×", label: "유통주식수", note: u.shOk ? "상장주식수 - 자기주식" : "자기주식 정보 없음 → 상장주식수", val: tmNf(v.shares), unit: "주", subs: shSubs },
  ];
  if (v.prefs.length) {
    per.push({ op: "=", label: "보통주 시가총액", val: tmEokCls(v.mcapC), unit: "억원" });
    per.push({ op: "+", label: "우선주 시가총액", note: `${v.prefs.length}종`, val: tmEokCls(v.mcapP), unit: "억원",
      subs: v.prefs.map(p => ({ label: `${escapeHtml(p.n)} ${tmNf(p.px)}원 × ${tmNf(p.sh)}주`, val: tmEok(p.mcap), unit: "억원" })) });
  }
  per.push({ op: "=", label: "시가총액 (A)", val: tmEokCls(v.mcap), unit: "억원", cls: "sum" });
  per.push({ op: "÷", label: "지배주주순이익 (B)", note: span + (r && r.nio_src === "ni" ? " · 비지배지분 없음 → 당기순이익" : ""),
             val: tmEokCls(r ? r.ltm_nio : null), unit: "억원" });
  per.push({ op: "=", label: "PER (A ÷ B)", val: tmX(v.per, v.perWhy), cls: "result" + (v.per == null ? " nm" : "") });

  const daSrc = r && r.da_src ? (r.da_src.startsWith("cf") ? "현금흐름표" : "XBRL 주석") : "";
  const ev = [
    { label: "시가총액 (A)", val: tmEokCls(v.mcap), unit: "억원" },
    { op: "+", label: "순차입금 (C)", note: r ? `${tmD(r.end)} 기준` : "", val: tmEokCls(v.nd), unit: "억원",
      subs: r ? [
        { label: "차입금", val: tmEok(r.borrow), unit: "억원" },
        { label: "사채", val: tmEok(r.bond), unit: "억원" },
        { label: "리스부채", val: tmEok(r.lease), unit: "억원" },
        { label: "(-) 현금및현금성자산", val: tmEok(r.cash), unit: "억원" },
        { label: "(-) 단기금융상품", val: tmEok(r.sti), unit: "억원" },
      ] : [] },
    { op: "+", label: "비지배지분 (D)", note: r ? `${tmD(r.end)} 기준` : "", val: tmEokCls(r ? (r.nci || 0) : null), unit: "억원" },
    { op: "=", label: "EV (A+C+D)", val: tmEokCls(v.ev), unit: "억원", cls: "sum" },
    { op: "÷", label: "EBITDA (E)", note: span, val: tmEokCls(r ? r.ltm_ebitda : null), unit: "억원",
      subs: r ? [
        { label: "영업이익", val: tmEok(r.ltm_op), unit: "억원" },
        { label: `(+) 감가상각비·무형자산상각비${daSrc ? ` <span class="src">${daSrc}</span>` : " <span class='src'>미공시</span>"}`, val: tmEok(r.ltm_da), unit: "억원" },
      ] : [] },
    { op: "=", label: "EV/EBITDA ((A+C+D) ÷ E)", val: tmX(v.evx, v.evWhy), cls: "result" + (v.evx == null ? " nm" : "") },
  ];
  return `<div class="tm-split">
    <div class="card"><h4>PER 산출 <span class="sub">(유통주식수 × 주가) ÷ 지배주주순이익</span></h4>${tmBrRows(per)}</div>
    <div class="card"><h4>EV/EBITDA 산출 <span class="sub">(시가총액 + 순차입금 + 비지배지분) ÷ EBITDA</span></h4>${tmBrRows(ev)}</div>
  </div>`;
}

// ---------- 동종 산업 비교 ----------
function tmPeerCard(u, peers, st) {
  return `<div class="card tm-block">
    <h4>동종 산업 비교 <span class="sub">(${escapeHtml(u.indName || "산업분류 없음")} · ${peers.length}개사 · 시가총액순 · 행 클릭 시 해당 회사 조회)</span></h4>
    <div class="tablewrap"><table class="tm-table">
      <thead><tr>
        <th class="l">회사명</th>
        <th class="c">재무 기준<span class="th-unit">LTM 최종 분기</span></th>
        <th>시가총액<span class="th-unit">(억원)</span></th>
        <th>지배주주순이익<span class="th-unit">LTM (억원)</span></th>
        <th>EBITDA<span class="th-unit">LTM (억원)</span></th>
        <th>PER</th><th>EV/EBITDA</th>
      </tr></thead>
      <tbody id="tm-peer-rows"></tbody>
      <tfoot>
        <tr><td class="l">중앙값 <span class="mk">자사·N/M·N/A 제외</span></td><td></td><td></td><td></td><td></td><td>${tmX(st.medPer)}</td><td>${tmX(st.medEv)}</td></tr>
        <tr><td class="l">평균 <span class="mk">상·하위 10%·자사·N/M·N/A 제외</span></td><td></td><td></td><td></td><td></td><td>${tmX(st.avgPer)}</td><td>${tmX(st.avgEv)}</td></tr>
      </tfoot>
    </table></div>
    <div class="listing-pager" id="tm-peer-pager"></div>
  </div>`;
}

function tmPeerRows(u, peers) {
  const mult = (val, why) => `<td class="mult ${val == null ? "nm" : ""}">${tmX(val, why)}</td>`;
  const rowFn = p => {
    const r = p.v.row;
    const stale = r && u.v.row && r.p < u.v.row.p;
    return `<tr class="peer ${p === u ? "me" : ""}" data-c="${p.code}">
      <td class="l">${escapeHtml(p.n)}<span class="mk">${p.code} · ${escapeHtml(p.m)}</span></td>
      <td class="c ${stale ? "old" : ""}">${r ? tmQ(r.p) : "-"}</td>
      <td>${tmEokCls(p.v.mcap)}</td><td>${tmEokCls(r ? r.ltm_nio : null)}</td><td>${tmEokCls(r ? r.ltm_ebitda : null)}</td>
      ${mult(p.v.per, p.v.perWhy)}${mult(p.v.evx, p.v.evWhy)}
    </tr>`;
  };
  const pos = peers.indexOf(u);
  paginateListing(peers, "tm-peer-rows", "tm-peer-pager", rowFn,
    { pageSize: TM_PEER_PAGE, page: pos >= 0 ? Math.floor(pos / TM_PEER_PAGE) + 1 : 1 });
  const tb = document.getElementById("tm-peer-rows");
  if (tb) tb.onclick = e => {
    const tr = e.target.closest("tr[data-c]");
    if (!tr || tr.dataset.c === TM.cur) return;
    tmRender(tr.dataset.c);
    $main.scrollTo({ top: 0, behavior: "smooth" });
  };
}

// 산업 내 위치 dot plot — 0 ~ min(최대값, 중앙값×3). 초과값은 오른쪽 끝 빈 원
function tmNiceCeil(v) {
  const step = v <= 10 ? 2 : v <= 30 ? 5 : v <= 100 ? 10 : 50;
  return Math.max(step, Math.ceil(v / step) * step);
}
function tmStrip(id, peers, me, key, med) {
  const el = document.getElementById(id);
  if (!el) return;
  const vals = peers.map(p => p.v[key]).filter(v => v != null);
  if (!vals.length || med == null) { el.outerHTML = `<div class="strip-empty">비교 가능한 동종사 없음</div>`; return; }
  const dmax = tmNiceCeil(Math.min(Math.max(...vals), med * 3));
  const clipped = Math.max(...vals) > dmax;
  const pos = v => Math.min(v, dmax) / dmax * 100;
  const mp = pos(med);
  let h = `<div class="axis"></div><div class="med" style="left:${mp}%"></div>
    <div class="medlbl" style="left:${Math.min(Math.max(mp, 10), 90)}%">중앙값 ${tmX(med)}</div>
    <div class="tick" style="left:0">0x</div>
    <div class="tick r" style="left:100%">${dmax}x${clipped ? " 이상 ▸" : ""}</div>`;
  for (const p of [...peers.filter(p => p !== me), me]) {             // 선택 회사를 맨 위에
    const v = p.v[key];
    if (v == null) continue;
    const cls = ["dot", p === me ? "me" : "", v > dmax ? "out" : ""].join(" ");
    h += `<span class="${cls}" style="left:${pos(v)}%" data-tmtip="${escapeHtml(p.n)} · ${tmX(v)}"></span>`;
  }
  el.innerHTML = h;
}

// ---------- 검색 (회사명·DART 정식명·종목코드) ----------
function tmSetupSearch() {
  const inp = document.getElementById("tm-co-input"), wrap = document.getElementById("tm-co-block");
  let dd = null, act = -1, matches = [];
  const close = () => { if (dd) { dd.remove(); dd = null; } act = -1; matches = []; };
  const filter = q => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const pre = [], part = [];
    for (const u of TM.list) {
      const a = u.n.toLowerCase(), b = u.dn.toLowerCase(), c = u.code.toLowerCase();
      if (a.startsWith(t) || b.startsWith(t) || c.startsWith(t)) pre.push(u);
      else if (a.includes(t) || b.includes(t)) part.push(u);
      if (pre.length >= 10) break;
    }
    return [...pre, ...part].slice(0, 10);
  };
  const pick = u => { close(); inp.blur(); tmRender(u.code); };
  const paint = () => {
    if (!dd) { dd = document.createElement("div"); dd.className = "ac-dropdown"; wrap.appendChild(dd); }
    dd.innerHTML = matches.map((u, i) => `<div class="ac-item tm-ac${i === act ? " active" : ""}" data-c="${u.code}">
      <span>${escapeHtml(u.n)}</span><span class="ac-meta">${u.code} · ${escapeHtml(u.m)}</span></div>`).join("");
    dd.querySelectorAll(".ac-item").forEach(el => el.addEventListener("mousedown", e => {
      e.preventDefault(); pick(TM.U[el.dataset.c]);
    }));
  };
  inp.addEventListener("input", () => {
    matches = filter(inp.value);
    if (!matches.length) { close(); return; }
    act = -1; paint();
  });
  inp.addEventListener("focus", () => inp.select());
  inp.addEventListener("blur", () => setTimeout(close, 150));
  inp.addEventListener("keydown", e => {
    if (!dd) {
      if (e.key === "Enter") { const m = filter(inp.value); if (m.length) pick(m[0]); }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); act = Math.min(matches.length - 1, act + 1); paint(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); act = Math.max(0, act - 1); paint(); }
    else if (e.key === "Enter") { e.preventDefault(); pick(matches[act >= 0 ? act : 0]); }
    else if (e.key === "Escape") close();
  });
}

function tmSetupChips() {
  const el = document.getElementById("tm-chips");
  const list = TM_CHIPS.map(c => TM.U[c]).filter(Boolean);
  el.innerHTML = `<span>예시 :</span>` + list.map(u =>
    `<span class="tm-chip" data-c="${u.code}">${escapeHtml(u.n)}${u.v.perWhy === "loss" ? " (적자)" : ""}</span>`).join("");
  el.querySelectorAll(".tm-chip").forEach(c => c.addEventListener("click", () => tmRender(c.dataset.c)));
}

// dot · 차트 툴팁 (body 에 1회 생성)
function tmEnsureTips() {
  if (TM.bound) return;
  TM.bound = true;
  const tip = document.createElement("div"); tip.id = "tm-tip"; document.body.appendChild(tip);
  const htip = document.createElement("div"); htip.id = "tm-htip"; htip.className = "tm-htip"; document.body.appendChild(htip);
  document.addEventListener("mousemove", e => {
    const t = e.target.closest && e.target.closest("[data-tmtip]");
    if (!t) { tip.style.display = "none"; return; }
    tip.textContent = t.dataset.tmtip;
    tip.style.display = "block";
    tip.style.left = (e.clientX + 12) + "px";
    tip.style.top = (e.clientY - 30) + "px";
  });
  let rsz = null;
  window.addEventListener("resize", () => {
    clearTimeout(rsz);
    rsz = setTimeout(() => { if (document.getElementById("tm-hist-panels") && TM.U && TM.U[TM.cur]) tmDrawHist(TM.U[TM.cur]); }, 150);
  });
}

// ---------- Trailing Multiple 일별 추이 ----------
function tmHistCard() {
  return `<div class="card tm-block" id="tm-hist-card">
    <h4>Trailing Multiple 추이 <span class="sub">(일별 종가 기준 · 분모 LTM은 정기보고서 공시일에 갱신)</span></h4>
    <div class="hist-ctrl">
      <div class="seg" id="tm-hist-seg">${Object.keys(TM_RANGES).map(k => `<button data-r="${k}" class="${k === TM.range ? "on" : ""}">${k}</button>`).join("")}</div>
      <label class="hist-chk"><input type="checkbox" id="tm-hist-band" ${TM.band ? "checked" : ""}> 기간 평균 ±1σ</label>
      <span class="sp"></span>
      <button class="btn-sm ${TM.table ? "on" : ""}" id="tm-hist-tbl-btn">표 보기</button>
    </div>
    <div class="hist-legend">
      <span><i class="lk line"></i>Trailing 배수</span>
      <span><i class="lk avg"></i>기간 평균</span>
      <span><i class="lk band"></i>평균 ±1σ</span>
      <span><i class="lk fil"></i>실적 공시일(분모 갱신)</span>
      <span><i class="lk nmk"></i>N/M·N/A 구간</span>
    </div>
    <div id="tm-hist-panels"><div class="amt-loading">추이 데이터 로딩 중...</div></div>
    <div id="tm-hist-table"></div>
  </div>`;
}

function tmBindHist() {
  document.querySelectorAll("#tm-hist-seg button").forEach(b => b.addEventListener("click", () => {
    TM.range = b.dataset.r;
    document.querySelectorAll("#tm-hist-seg button").forEach(x => x.classList.toggle("on", x === b));
    tmDrawHist(TM.U[TM.cur]);
  }));
  document.getElementById("tm-hist-band").addEventListener("change", e => { TM.band = e.target.checked; tmDrawHist(TM.U[TM.cur]); });
  document.getElementById("tm-hist-tbl-btn").addEventListener("click", e => {
    TM.table = !TM.table;
    e.currentTarget.classList.toggle("on", TM.table);
    tmDrawHist(TM.U[TM.cur]);
  });
}

function tmNiceTicks(lo, hi, n) {
  const step0 = (hi - lo) / n;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const rr = step0 / mag;
  const step = (rr < 1.5 ? 1 : rr < 3 ? 2 : rr < 7 ? 5 : 10) * mag;
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(10));
  return { ticks: out, step };
}

async function tmDrawHist(u) {
  const wrap = document.getElementById("tm-hist-panels");
  if (!wrap || !u) return;
  let S;
  try {
    S = await tmSeries(u);
  } catch (e) {
    if (TM.cur === u.code && document.getElementById("tm-hist-panels"))
      wrap.innerHTML = `<div class="amt-loading" style="color:var(--red)">추이 데이터 로드 실패: ${escapeHtml(e.message)}</div>`;
    return;
  }
  if (TM.cur !== u.code || !document.getElementById("tm-hist-panels")) return;
  const all = S.pts;
  if (all.length < 2) { wrap.innerHTML = `<div class="amt-loading">일별 주가 이력이 부족합니다.</div>`; return; }
  const lastT = all[all.length - 1].t;
  const fromD = new Date(lastT); fromD.setUTCMonth(fromD.getUTCMonth() - TM_RANGES[TM.range]);
  const s = all.filter(p => p.t > fromD.getTime());
  const n = s.length;
  const fil = [];
  for (const r of S.rows) {
    if (r.filed > s[0].d && r.filed <= s[n - 1].d && !fil.some(f => f.filed === r.filed)) fil.push(r);
  }
  const W = wrap.clientWidth;
  const M = { l: 54, r: 62, t: 16, b: 4 };
  const X = i => M.l + (W - M.l - M.r) * (n === 1 ? 0 : i / (n - 1));
  // 시가총액 = 종가 × 상장주식수 × 유통비율 (+우선주) — 원주가·원주식수라 분할·증자 전후도 그대로 연속
  const mMax = Math.max(0, ...s.map(x => x.mcap || 0));
  const mDiv = mMax >= 1e6 ? 1e6 : 100, mUnit = mMax >= 1e6 ? "조" : "억";     // 백만원 → 조원 / 억원
  const panels = [
    { key: "mcap", title: `시가총액${u.pref.length ? " (우선주 포함)" : ""}`, h: 120, level: true,
      get: x => x.mcap == null ? null : x.mcap / mDiv },
    { key: "per", title: "PER", h: 150, get: x => x.per },
    { key: "evx", title: "EV/EBITDA", h: 150, get: x => x.evx },
  ];
  panels.forEach(p => { p.vals = s.map(p.get); p.nn = p.vals.filter(v => v != null); });
  let lastIdx = 0;
  panels.forEach((p, pi) => { if (p.nn.length) lastIdx = pi; });
  wrap.innerHTML = panels.map((p, pi) => `<div class="hp"><div class="hp-head" id="tm-hph-${p.key}"></div>
    <svg id="tm-hps-${p.key}" height="${p.h + (pi === lastIdx ? 22 : 0)}"></svg></div>`).join("");

  const ctx = [];
  panels.forEach((p, pi) => {
    const svg = document.getElementById("tm-hps-" + p.key), head = document.getElementById("tm-hph-" + p.key);
    const isLast = pi === lastIdx;
    const H = p.h, SH = H + (isLast ? 22 : 0);
    const color = p.level ? TM_C.text2 : TM_C.primary;
    const vals = p.vals, nn = p.nn;
    if (!nn.length) {
      if (p.level) {
        head.innerHTML = `<span class="t">${p.title}</span><span class="v nmv">-</span><span class="st">주식수 자료 없음</span>`;
        svg.setAttribute("height", 0);
        return;
      }
      const why = p.key === "per" ? s[n - 1].perWhy : s[n - 1].evWhy;
      const msg = why === "fin" ? "금융업은 EV/EBITDA를 산출하지 않음"
        : why === "na" ? "조회 기간 전체 자료 없음(N/A)" : "조회 기간 전체 적자 → 배수 산출 불가";
      head.innerHTML = `<span class="t">${p.title}</span><span class="v nmv">${tmX(null, why)}</span><span class="st">${msg}</span>`;
      svg.setAttribute("height", 0);
      return;
    }
    const avg = tmMean(nn), sd = Math.sqrt(tmMean(nn.map(v => (v - avg) ** 2)));
    let lo = Math.min(...nn), hi = Math.max(...nn);
    if (TM.band && !p.level) { lo = Math.min(lo, avg - sd); hi = Math.max(hi, avg + sd); }
    const padv = (hi - lo) * 0.08 || Math.abs(hi) * 0.05 || 1;
    lo -= padv; hi += padv;
    if (!p.level) lo = Math.max(lo, 0);
    const { ticks, step } = tmNiceTicks(lo, hi, 4);
    const Y = v => M.t + (H - M.t - M.b) * (1 - (v - lo) / (hi - lo));
    const yl = v => p.level ? `${tmNf(v, step < 1 ? 1 : 0)}${mUnit}` : `${tmNf(v, step < 1 ? 1 : 0)}x`;
    let g = "";
    for (const tv of ticks) {
      g += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(tv)}" y2="${Y(tv)}" stroke="${TM_C.grid}"/>
        <text x="${M.l - 7}" y="${Y(tv) + 3.5}" text-anchor="end" font-size="10" fill="${TM_C.text3}">${yl(tv)}</text>`;
    }
    if (TM.band && !p.level) {
      const yT = Y(Math.min(avg + sd, hi)), yB = Y(Math.max(avg - sd, lo));
      g += `<rect x="${M.l}" y="${yT}" width="${W - M.l - M.r}" height="${yB - yT}" fill="rgba(27,101,182,0.08)"/>
        <line x1="${M.l}" x2="${W - M.r}" y1="${Y(avg)}" y2="${Y(avg)}" stroke="${TM_C.text3}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    }
    // N/M·N/A 구간 음영
    const half = n > 1 ? (X(1) - X(0)) / 2 : 0;
    for (let i = 0; i < n; i++) {
      if (vals[i] != null) continue;
      let j = i; while (j + 1 < n && vals[j + 1] == null) j++;
      const x0 = Math.max(M.l, X(i) - half), x1 = Math.min(W - M.r, X(j) + half);
      g += `<rect x="${x0}" y="${M.t}" width="${x1 - x0}" height="${H - M.t - M.b}" fill="${TM_C.nm}" fill-opacity="0.95"/>`;
      const why = p.key === "per" ? s[i].perWhy : s[i].evWhy;
      if (x1 - x0 > 56) g += `<text x="${(x0 + x1) / 2}" y="${(M.t + H) / 2 + 3}" text-anchor="middle" font-size="10" fill="${TM_C.text3}">${why === "loss" || why === "negev" ? "N/M (적자)" : "N/A"}</text>`;
      i = j;
    }
    // 실적 공시일(분모 갱신) 마커
    for (const f of fil) {
      const i = s.findIndex(x => x.d >= f.filed);
      if (i < 0) continue;
      const x = X(i);
      g += `<line x1="${x}" x2="${x}" y1="${M.t - 4}" y2="${H - M.b}" stroke="${TM_C.fil}" stroke-dasharray="2 3"/>`;
      if (pi === 0) g += `<text x="${x}" y="${M.t - 7}" text-anchor="middle" font-size="9" fill="${TM_C.text3}">${tmQ(f.p)}${f.fe ? "*" : ""}</text>`;
    }
    // 라인 (N/M 구간은 끊김)
    let path = "", pen = false;
    vals.forEach((v, i) => {
      if (v == null) { pen = false; return; }
      path += `${pen ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`; pen = true;
    });
    g += `<path d="${path}" fill="none" stroke="${color}" stroke-width="${p.level ? 1.6 : 2}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const lv = vals[n - 1];
    if (lv != null) {
      g += `<circle cx="${X(n - 1)}" cy="${Y(lv)}" r="3.5" fill="${color}" stroke="#fff" stroke-width="1.5"/>
        <text x="${X(n - 1) + 8}" y="${Y(lv) + 4}" font-size="11" font-weight="700" fill="${TM_C.text}">${p.level ? tmNf(lv, mUnit === "조" ? 1 : 0) + mUnit : tmX(lv)}</text>`;
    }
    if (isLast) {
      const every = { "3M": 1, "6M": 1, "1Y": 2, "3Y": 6 }[TM.range];
      for (let i = 1; i < n; i++) {
        if (s[i - 1].d.slice(5, 7) === s[i].d.slice(5, 7)) continue;
        if ((+s[i].d.slice(5, 7) - 1) % every !== 0) continue;
        g += `<line x1="${X(i)}" x2="${X(i)}" y1="${H - M.b}" y2="${H - M.b + 4}" stroke="${TM_C.text3}"/>
          <text x="${X(i)}" y="${H + 15}" text-anchor="middle" font-size="10" fill="${TM_C.text3}">${s[i].d.slice(2, 4)}.${s[i].d.slice(5, 7)}</text>`;
      }
      g += `<line x1="${M.l}" x2="${W - M.r}" y1="${H - M.b}" y2="${H - M.b}" stroke="${TM_C.fil}"/>`;
    }
    g += `<line class="hx" x1="0" x2="0" y1="${M.t}" y2="${H - M.b}" stroke="${TM_C.text2}" stroke-width="1" visibility="hidden"/>
      <circle class="hdot" r="4.5" fill="${color}" stroke="#fff" stroke-width="2" visibility="hidden"/>
      <rect class="hov" x="${M.l}" y="0" width="${Math.max(0, W - M.l - M.r)}" height="${SH}" fill="transparent"/>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${SH}`);
    svg.innerHTML = g;

    const iMin = vals.indexOf(Math.min(...nn)), iMax = vals.indexOf(Math.max(...nn));
    if (p.level) {
      const i0 = vals.findIndex(v => v != null);
      const chg = (s[n - 1].mcap / s[i0].mcap - 1) * 100;
      head.innerHTML = `<span class="t">${p.title}</span><span class="v px">${tmJoTxt(s[n - 1].mcap)}</span>
        <span class="st">기간 변동률 <b>${tmPct(chg)}</b> · 최저 <b>${tmJoTxt(s[iMin].mcap)}</b> (${tmD(s[iMin].d)}) · 최고 <b>${tmJoTxt(s[iMax].mcap)}</b> (${tmD(s[iMax].d)})</span>`;
    } else {
      const vs = lv != null ? ` · 현재 vs 평균 <b>${tmPct((lv / avg - 1) * 100)}</b>` : "";
      const why = p.key === "per" ? s[n - 1].perWhy : s[n - 1].evWhy;
      head.innerHTML = `<span class="t">${p.title}</span><span class="v ${lv == null ? "nmv" : ""}">${tmX(lv, why)}</span>
        <span class="st">기간 평균 <b>${tmX(avg)}</b> (±1σ ${tmX(Math.max(avg - sd, 0))}~${tmX(avg + sd)}) · 최저 <b>${tmX(Math.min(...nn))}</b> (${tmD(s[iMin].d)}) · 최고 <b>${tmX(Math.max(...nn))}</b> (${tmD(s[iMax].d)})${vs}</span>`;
    }
    ctx.push({ svg, Y, get: p.get });
  });

  // 크로스헤어 (3개 패널 동기화) + 툴팁
  const tip = document.getElementById("tm-htip");
  const showAt = (i, ev) => {
    const pt = s[i], x = X(i);
    for (const c of ctx) {
      const hx = c.svg.querySelector(".hx"), hd = c.svg.querySelector(".hdot");
      hx.setAttribute("x1", x); hx.setAttribute("x2", x); hx.setAttribute("visibility", "visible");
      const v = c.get(pt);
      if (v != null) { hd.setAttribute("cx", x); hd.setAttribute("cy", c.Y(v)); hd.setAttribute("visibility", "visible"); }
      else hd.setAttribute("visibility", "hidden");
    }
    const r = pt.row;
    tip.innerHTML = `<div class="h">${tmD(pt.d)} (${tmWK[new Date(pt.t).getUTCDay()]})</div>
      <div class="r"><span>PER</span><b class="${pt.per == null ? "nm" : ""}">${tmX(pt.per, pt.perWhy)}</b></div>
      <div class="r"><span>EV/EBITDA</span><b class="${pt.evx == null ? "nm" : ""}">${tmX(pt.evx, pt.evWhy)}</b></div>
      <div class="r"><span>주가 (종가)</span><b>${tmNf(pt.px)}원</b></div>
      <div class="r"><span>시가총액</span><b>${tmJoTxt(pt.mcap)}</b></div>
      <div class="ft">${r ? `재무 기준 ${tmQ(r.p)} (LTM ${tmLtmSpan(r.p)}) · ${tmD(r.filed)} 공시${r.fe ? "(추정)" : ""} 반영` : "공시된 LTM 실적 없음"}</div>`;
    tip.style.display = "block";
    const tw = tip.offsetWidth;
    tip.style.left = (ev.clientX + 16 + tw > window.innerWidth ? ev.clientX - tw - 16 : ev.clientX + 16) + "px";
    tip.style.top = (ev.clientY - 40) + "px";
  };
  const hide = () => {
    tip.style.display = "none";
    for (const c of ctx) {
      c.svg.querySelector(".hx").setAttribute("visibility", "hidden");
      c.svg.querySelector(".hdot").setAttribute("visibility", "hidden");
    }
  };
  for (const c of ctx) {
    const hov = c.svg.querySelector(".hov");
    hov.addEventListener("mousemove", ev => {
      const rx = ev.clientX - c.svg.getBoundingClientRect().left;
      const i = Math.max(0, Math.min(n - 1, Math.round((rx - M.l) / (W - M.l - M.r) * (n - 1))));
      showAt(i, ev);
    });
    hov.addEventListener("mouseleave", hide);
  }
  tmDrawHistTable(s);
}

// 표 보기 — 월말 기준 (차트와 같은 값)
function tmDrawHistTable(s) {
  const el = document.getElementById("tm-hist-table");
  if (!el) return;
  if (!TM.table) { el.innerHTML = ""; return; }
  const rows = [];
  for (let i = 0; i < s.length; i++) {
    if (i + 1 >= s.length || s[i + 1].d.slice(0, 7) !== s[i].d.slice(0, 7)) rows.push(s[i]);
  }
  rows.reverse();
  el.innerHTML = `<div class="hist-table"><table class="tm-table">
    <thead><tr><th class="l">일자 (월말)</th><th>주가<span class="th-unit">(원)</span></th><th>시가총액<span class="th-unit">(억원)</span></th>
      <th>PER</th><th>EV/EBITDA</th><th class="l">재무 기준 (LTM)</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td class="l">${tmD(r.d)}</td><td>${tmNf(r.px)}</td><td>${tmEok(r.mcap)}</td>
      <td class="mult ${r.per == null ? "nm" : ""}">${tmX(r.per, r.perWhy)}</td><td class="mult ${r.evx == null ? "nm" : ""}">${tmX(r.evx, r.evWhy)}</td>
      <td class="l">${r.row ? `${tmQ(r.row.p)} (${tmLtmSpan(r.row.p)})` : "-"}</td></tr>`).join("")}</tbody></table></div>`;
}

// ============== Income Approach — 약식 DCF (Valuation · Equity · Income) ==============
// 목적: 비상장사 FCFF DCF로 Enterprise Value·Equity Value를 약식 산출.
// 흐름: ① 엑셀 템플릿 다운로드(/templates/FinVisual_DCF_Template.xlsx, scripts/build_dcf_template.py로 생성)
//       ② 작성 파일 업로드 → 브라우저 안에서 읽음(서버 전송 없음) ③ '실행' → 이 화면에서 계산.
// 입력 구조 (템플릿 'DCF 입력' 시트의 A열 코드와 1:1):
//   info   name 회사명, industry 업종, date 평가기준일(YYYY-MM-DD), fye 결산월, unit 금액 단위, mid 중간연도 가정
//   years  [{ y, a }]  a=true 실적 / false 추정
//   rows   rev 매출액, op 영업이익, ni 당기순이익(지배주주), da 감가상각비(무형자산상각 포함), capex 자본적지출, tax 법인세율
//   wc     운전자본 세부 계정 [{ k, name, s(+1 자산 / -1 부채), v[] }] → rows.nwc(순운전자본 기말 잔액)로 합산
//   wacc   할인율(직접 입력), g 영구성장률
//   bridge cash 현금및현금성자산, sti 단기금융상품, nonop 비영업자산, borrow 차입금, bond 사채, lease 리스부채,
//          other 기타 부채성 항목, nci 비지배지분
const DCF_TEMPLATE_URL = "/templates/FinVisual_DCF_Template.xlsx";
const DCF_UNIT_WON = { "원": 1, "천원": 1e3, "백만원": 1e6, "억원": 1e8 };
const DCF_SAMPLE = dcfNormalize({
  source: "예시 데이터", sample: true,
  info: { name: "A사 (예시)", industry: "전자부품 제조업", date: "2026-12-31", fye: 12, unit: "백만원", mid: true },
  years: [2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031].map(y => ({ y, a: y <= 2026 })),
  rows: {
    rev:   [82000, 90500, 98700, 107600, 116200, 124300, 130500, 135700],
    op:    [6640, 7780, 8880, 10220, 11620, 12800, 13700, 14250],
    ni:    [4400, 5330, 6210, 7270, 8390, 9360, 10110, 10580],
    da:    [2870, 3170, 3450, 3760, 4070, 4350, 4570, 4750],
    capex: [3900, 4600, 4300, 4840, 4990, 5100, 5090, 5000],
    tax:   [0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.22, 0.22],
  },
  wc: [
    { k: "ar",   name: "매출채권", s: 1,  v: [11480, 12670, 13818, 15064, 16268, 17402, 18270, 18998] },
    { k: "inv",  name: "재고자산", s: 1,  v: [8200, 9050, 9870, 10760, 11620, 12430, 13050, 13570] },
    { k: "oca1", name: "선급금",   s: 1,  v: [820, 905, 987, 1076, 1162, 1243, 1305, 1357] },
    { k: "ap",   name: "매입채무", s: -1, v: [7380, 8145, 8883, 9684, 10458, 11187, 11745, 12213] },
    { k: "ocl1", name: "선수금",   s: -1, v: [984, 1086, 1184, 1291, 1394, 1492, 1566, 1628] },
  ],
  wacc: 0.127, g: 0.01,
  bridge: { cash: 6500, sti: 2000, nonop: 1500, borrow: 18000, bond: 0, lease: 1200, other: 800, nci: 0 },
});
const DCF = { data: null, pending: null, bad: null, ov: { wacc: null, g: null, mid: null }, unit: "tpl", sens: "eq" };
// pending = 업로드해 검증을 통과한 파일(실행 대기), bad = 마지막 업로드가 오류일 때 그 안내(실행 차단)

// 운전자본 세부 계정 → 순운전자본 기말 잔액 (빈 칸 = 0)
function dcfNormalize(D) {
  D.rows.nwc = D.years.map((_, i) => D.wc.reduce((s, w) => s + w.s * (w.v[i] || 0), 0));
  return D;
}

// ---------- 표시 ----------
const dcfK = () => DCF_UNIT_WON[DCF.data.info.unit] || 1e6;                       // 입력 단위 → 원
const dcfEok = () => DCF.unit === "eok" && DCF.data.info.unit !== "억원";
const dcfU = () => dcfEok() ? "억원" : DCF.data.info.unit;
const dcfCv = v => dcfEok() ? v * dcfK() / 1e8 : v;
const dcfAt = v => v == null || !isFinite(v) ? "-" : tmNf(dcfCv(v), dcfEok() ? 1 : 0);
const dcfA = v => v == null || !isFinite(v) ? `<span class="nmv">-</span>` : `<span class="${v < 0 ? "neg" : ""}">${dcfAt(v)}</span>`;
const dcfAd = v => v == null || !isFinite(v) ? `<span class="nmv">-</span>` : dcfAt(v);                  // 차감 항목: 음수여도 기본색
const dcfPct = (v, d = 1) => v == null || !isFinite(v) ? "-" : tmNf(v * 100, d) + "%";
const dcfX = v => v == null || !isFinite(v) || v <= 0 ? "N/M" : tmNf(v, 1) + "x";
const dcfDt = s => s ? s.replace(/-/g, ".") : "";
function dcfWonT(v) {                                                              // 입력 단위 → 억원/조원 (텍스트)
  if (v == null || !isFinite(v)) return "-";
  const w = v * dcfK();
  return Math.abs(w) >= 1e12 ? `${tmNf(w / 1e12, 2)}조원` : `${tmNf(w / 1e8, Math.abs(w) < 1e10 ? 1 : 0)}억원`;
}
const dcfWon = v => dcfWonT(v).replace(/(조원|억원)$/, `<span class="u">$1</span>`);
const dcfYl = y => `${y.y}${y.a ? "A" : "E"}`;

// ---------- 계산 ----------
function dcfParams() {
  const D = DCF.data;
  return { D, wacc: DCF.ov.wacc ?? D.wacc, g: DCF.ov.g ?? D.g, mid: DCF.ov.mid ?? !!D.info.mid };
}

function dcfCalc(D, wacc, g, mid) {
  const R = D.rows, fye = D.info.fye || 12;
  const vd = new Date(D.info.date + "T00:00:00");
  const yrs = D.years.map((yr, i) => {
    const rev = R.rev[i], op = R.op[i], da = R.da[i], capex = R.capex[i], nwc = R.nwc[i], t = R.tax[i];
    const tax = Math.max(op, 0) * t;                                               // 영업손실 연도 법인세 0
    const noplat = op - tax;
    const dnwc = i > 0 ? nwc - R.nwc[i - 1] : null;
    return {
      ...yr, i, end: new Date(yr.y, fye, 0), start: new Date(yr.y - 1, fye, 0),
      rev, op, ni: R.ni ? R.ni[i] : null, da, capex, nwc, t, tax, noplat, dnwc, ebitda: op + da,
      fcf: dnwc == null ? null : noplat + da - capex - dnwc,
      gr: i > 0 && R.rev[i - 1] ? rev / R.rev[i - 1] - 1 : null, om: rev ? op / rev : null, em: rev ? (op + da) / rev : null,
    };
  });
  let sumPv = 0, last = null, gap = false;
  const proj = [];
  for (const y of yrs) {
    if (y.a) continue;
    const frac = Math.max(0, Math.min(1, (y.end - Math.max(y.start, vd)) / (y.end - y.start)));
    y.frac = frac;
    if (frac <= 0) { y.pre = true; continue; }                                     // 평가기준일 이전 연도
    if (!last) {
      y.tEnd = (y.end - vd) / (y.end - y.start);                                   // 첫 연도: 기준일~연도 말
      gap = vd < y.start;
    } else y.tEnd = last.tEnd + 1;
    y.tDisc = mid ? y.tEnd - frac / 2 : y.tEnd;
    y.df = 1 / Math.pow(1 + wacc, y.tDisc);
    y.fcfUse = y.fcf * frac;
    y.pv = y.fcfUse * y.df;
    sumPv += y.pv;
    proj.push(y);
    last = y;
  }
  const B = D.bridge;
  const add = B.cash + B.sti + B.nonop;
  const debt = B.borrow + B.bond + B.lease + B.other;
  const out = { yrs, proj, last, gap, sumPv, add, debt, wacc, g, mid, tv: null, pvTv: null, ev: null, eq: null };
  if (!last) { out.err = "평가기준일 이후 추정 연도가 없음"; return out; }
  if (wacc <= g) { out.err = "영구성장률이 WACC 이상 — 영구가치 산출 불가"; return out; }
  out.fcfN1 = last.fcf * (1 + g);
  out.tv = out.fcfN1 / (wacc - g);
  out.tTv = mid ? last.tEnd - 0.5 : last.tEnd;                                     // 최종연도 현금흐름과 같은 시점
  out.dfTv = 1 / Math.pow(1 + wacc, out.tTv);
  out.pvTv = out.tv * out.dfTv;
  out.ev = sumPv + out.pvTv;
  out.eq = out.ev + add - debt - B.nci;
  return out;
}

// ---------- 엑셀 읽기 (브라우저 안에서만, 외부 라이브러리 없음) ----------
async function dcfUnzip(buf) {
  const dv = new DataView(buf), u8 = new Uint8Array(buf), td = new TextDecoder();
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("엑셀(.xlsx) 파일이 아닙니다.");
  const files = {};
  let p = dv.getUint32(eocd + 16, true);
  for (let k = 0, n = dv.getUint16(eocd + 10, true); k < n; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) throw new Error("파일 구조를 읽을 수 없습니다.");
    const nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
    files[td.decode(u8.subarray(p + 46, p + 46 + nlen))] =
      { method: dv.getUint16(p + 10, true), size: dv.getUint32(p + 20, true), off: dv.getUint32(p + 42, true) };
    p += 46 + nlen + elen + clen;
  }
  return async name => {
    const f = files[name];
    if (!f) return null;
    const s = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true);
    const data = u8.subarray(s, s + f.size);
    if (f.method === 0) return td.decode(data);
    if (f.method !== 8) throw new Error("지원하지 않는 압축 방식입니다.");
    const out = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
    return td.decode(out);
  };
}

// 'DCF 입력' 시트(없으면 첫 시트)의 셀 값 → { 행번호: { 열문자: 값 } } (수식 셀은 저장된 계산값)
async function dcfReadXlsx(file) {
  const read = await dcfUnzip(await file.arrayBuffer());
  const xml = s => new DOMParser().parseFromString(s, "application/xml");
  const wbTxt = await read("xl/workbook.xml"), relTxt = await read("xl/_rels/workbook.xml.rels");
  if (!wbTxt || !relTxt) throw new Error("엑셀(.xlsx) 파일이 아닙니다.");
  const sheets = [...xml(wbTxt).getElementsByTagName("sheet")];
  const sh = sheets.find(s => s.getAttribute("name") === "DCF 입력") || sheets[0];
  const rel = [...xml(relTxt).getElementsByTagName("Relationship")].find(r => r.getAttribute("Id") === sh.getAttribute("r:id"));
  const tgt = rel.getAttribute("Target");
  const ssTxt = await read("xl/sharedStrings.xml");
  const txt = el => [...el.getElementsByTagName("t")].filter(t => t.parentNode.nodeName !== "rPh").map(t => t.textContent).join("");
  const ss = ssTxt ? [...xml(ssTxt).getElementsByTagName("si")].map(txt) : [];
  const doc = xml(await read(tgt.startsWith("/") ? tgt.slice(1) : "xl/" + tgt.replace(/^\.\//, "")));
  const rows = {};
  for (const c of doc.getElementsByTagName("c")) {
    const m = /^([A-Z]+)(\d+)$/.exec(c.getAttribute("r") || "");
    if (!m) continue;
    const t = c.getAttribute("t"), v = c.getElementsByTagName("v")[0];
    let val = null;
    if (t === "s") val = v ? ss[+v.textContent] : null;
    else if (t === "inlineStr") val = txt(c);
    else if (t === "str") val = v ? v.textContent : null;
    else if (t === "b") val = v ? v.textContent === "1" : null;
    else if (t !== "e") val = v ? Number(v.textContent) : null;
    (rows[m[2]] = rows[m[2]] || {})[m[1]] = val;
  }
  return rows;
}

// 셀 값 → DCF 입력 구조. A열 코드로 행을 찾으므로 행 순서·추가 행(oca3, ocl3 …)에 영향받지 않음.
function dcfFromRows(rows, fileName) {
  const errs = [], K = {};
  for (const cells of Object.values(rows)) {
    const k = typeof cells.A === "string" ? cells.A.trim() : "";
    if (k && !K[k]) K[k] = cells;
  }
  if (!K.year || !K.type) return { errs: ["FinVisual DCF 템플릿이 아닙니다 (A열 코드 year·type 없음). 사이트에서 받은 템플릿을 사용하세요."] };
  const num = x => {
    if (x == null || x === "") return null;
    const n = typeof x === "number" ? x : Number(String(x).replace(/[,\s]/g, ""));
    return isFinite(n) ? n : NaN;
  };
  const rate = x => { const n = num(x); return n == null || isNaN(n) ? n : Math.abs(n) >= 1 ? n / 100 : n; };  // 12.7 → 12.7%
  const info1 = k => K[k] ? K[k].C : null;
  const colIdx = c => [...c].reduce((s, ch) => s * 26 + ch.charCodeAt(0) - 64, 0);

  // 기본 정보
  const name = String(info1("name") ?? "").trim() || fileName.replace(/\.xlsx$/i, "");
  let date = info1("date");
  if (typeof date === "number") date = new Date(Date.UTC(1899, 11, 30) + Math.round(date) * 864e5).toISOString().slice(0, 10);
  else if (typeof date === "string") {
    const m = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/.exec(date.trim());
    date = m ? `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}` : null;
  } else date = null;
  if (!date) errs.push("평가기준일을 날짜(예: 2026-12-31)로 입력하세요.");
  const fye = num(info1("fye")) ?? 12;
  if (!(fye >= 1 && fye <= 12)) errs.push("결산월은 1~12 사이 숫자로 입력하세요.");
  const unit = String(info1("unit") ?? "").trim();
  if (!DCF_UNIT_WON[unit]) errs.push("금액 단위는 원·천원·백만원·억원 중 하나로 입력하세요.");
  const midRaw = String(info1("mid") ?? "Y").trim().toUpperCase();
  const wacc = rate(info1("wacc")), g = rate(info1("g"));
  if (wacc == null || isNaN(wacc) || !(wacc > 0 && wacc < 0.5)) errs.push("WACC를 0~50% 사이 비율로 입력하세요.");
  if (g == null || isNaN(g) || !(g > -0.05 && g < 0.1)) errs.push("영구성장률을 -5~10% 사이 비율로 입력하세요.");

  // 연도 열: year 행에 숫자, type 행에 A/E가 있는 열만 사용
  const cols = Object.keys(K.year).filter(c => c !== "A" && c !== "B" && num(K.year[c]) > 1900)
    .sort((a, b) => colIdx(a) - colIdx(b));
  const years = [];
  let typeErr = false;
  for (const c of cols) {
    const ty = String(K.type[c] ?? "").trim().toUpperCase();
    if (ty !== "A" && ty !== "E") { errs.push(`${K.year[c]}년 열의 구분을 A(실적) 또는 E(추정)로 입력하세요.`); typeErr = true; continue; }
    years.push({ y: num(K.year[c]), a: ty === "A", c });
  }
  if (!years.some(y => y.a)) errs.push("실적(A) 연도가 최소 1개 필요합니다 (첫 추정연도 순운전자본 증가 계산용).");
  if (!years.some(y => !y.a)) errs.push("추정(E) 연도가 최소 1개 필요합니다.");
  if (!typeErr) years.forEach((y, i) => {
    if (i && y.y !== years[i - 1].y + 1) errs.push(`연도가 연속되지 않습니다 (${years[i - 1].y} → ${y.y}).`);
    if (i && y.a && !years[i - 1].a) errs.push(`실적(A) 연도는 추정(E) 연도보다 앞에 있어야 합니다 (${y.y}).`);
  });

  const LB = { rev: "매출액", op: "영업이익", ni: "당기순이익", da: "감가상각비", capex: "자본적지출", tax: "법인세율" };
  const series = (k, req, isRate) => years.map(y => {
    const raw = K[k] ? K[k][y.c] : null, v = isRate ? rate(raw) : num(raw);
    if (v == null) { if (req) errs.push(`${y.y}년 ${LB[k]} 값이 비어 있습니다.`); return req ? 0 : null; }
    if (isNaN(v)) { errs.push(`${y.y}년 ${LB[k] || k} 값이 숫자가 아닙니다.`); return 0; }
    return v;
  });
  const rowsOut = {
    rev: series("rev", true), op: series("op", true), ni: series("ni", false), da: series("da", true),
    capex: series("capex", true).map(Math.abs), tax: series("tax", true, true),
  };
  rowsOut.tax.forEach((t, i) => { if (!(t >= 0 && t < 0.6)) errs.push(`${years[i].y}년 법인세율을 0~60% 사이 비율로 입력하세요.`); });

  // 운전자본: 기본 4계정 + 기타 운전자산(oca*)·부채(ocl*) — 계정명은 B열
  const wc = [];
  const base = { ar: ["매출채권", 1], inv: ["재고자산", 1], ap: ["매입채무", -1] };
  for (const [k, cells] of Object.entries(K)) {
    const other = /^oca\d+$/.test(k) ? 1 : /^ocl\d+$/.test(k) ? -1 : 0;
    if (!base[k] && !other) continue;
    const v = years.map(y => { const n = num(cells[y.c]); if (Number.isNaN(n)) { errs.push(`${y.y}년 운전자본(${k}) 값이 숫자가 아닙니다.`); return 0; } return n || 0; });
    if (other && v.every(x => !x)) continue;                                         // 비어 있는 기타 행 생략
    wc.push({ k, name: base[k] ? base[k][0] : String(cells.B ?? k).trim(), s: base[k] ? base[k][1] : other, v });
  }
  const order = k => ({ ar: 0, inv: 1, ap: 50 })[k] ?? (k.startsWith("oca") ? 10 + parseInt(k.slice(3)) : 60 + parseInt(k.slice(3)));
  wc.sort((a, b) => order(a.k) - order(b.k));

  const bk = ["cash", "sti", "nonop", "borrow", "bond", "lease", "other", "nci"];
  const bridge = {};
  for (const k of bk) {
    const n = num(info1(k));
    if (Number.isNaN(n)) errs.push(`순차입금 항목(${k}) 값이 숫자가 아닙니다.`);
    bridge[k] = n || 0;
  }
  if (errs.length) return { errs };
  return {
    errs: [], D: dcfNormalize({
      source: fileName, sample: false,
      info: { name, industry: String(info1("industry") ?? "").trim(), date, fye, unit, mid: midRaw !== "N" },
      years: years.map(({ y, a }) => ({ y, a })), rows: rowsOut, wc, wacc, g, bridge,
    }),
  };
}

// ---------- 화면 ----------
function renderValIncome() {
  $main.innerHTML = `<div class="tmx dcf">
    <div class="tm-titlebar">
      <div class="page-title">Income Approach <span class="crumb">/ Valuation · Equity</span></div>
      <div class="tm-meta">비상장사 약식 DCF · FCFF 할인</div>
    </div>
    <div class="card dcf-io" id="dcf-io">
      <div class="io-steps">
        <div class="io-step"><span class="n">1</span><div><b>엑셀 템플릿 다운로드</b><span>추정 손익·투자·운전자본, 할인율, 순차입금 입력</span></div>
          <a class="btn-io" id="dcf-dl" href="${DCF_TEMPLATE_URL}" download>템플릿 받기</a></div>
        <div class="io-step"><span class="n">2</span><div><b>작성한 파일 업로드</b><span id="dcf-fname">.xlsx 파일을 이 영역에 끌어다 놓거나 선택</span></div>
          <label class="btn-io">파일 선택<input type="file" id="dcf-file" accept=".xlsx" hidden></label></div>
        <div class="io-step"><span class="n">3</span><div><b>결과 확인</b><span>업로드한 파일로 DCF 계산</span></div>
          <button class="btn-io primary" id="dcf-run">실행</button></div>
      </div>
      <div class="io-note" id="dcf-msg">업로드한 파일은 브라우저 안에서만 계산되며 서버로 전송·저장되지 않습니다.</div>
    </div>
    <div id="dcf-main"></div>
    <div class="tm-footnote">
      <b>FCFF</b> = 영업이익 × (1 - 법인세율) + 감가상각비 - 자본적지출 - 순운전자본 증가 (영업손실 연도 법인세 0) ·
      <b>순운전자본</b> = 매출채권 + 재고자산 + 기타 운전자산 - 매입채무 - 기타 운전부채 (기말 잔액) ·
      <b>할인</b> = 평가기준일부터 각 연도 말까지 기간(중간연도 가정 시 연도 중간)을 WACC로 할인, 첫 추정연도가 평가기준일을 걸치면 기준일 이후 비율만 반영 ·
      <b>영구가치</b> = 최종연도 FCFF × (1 + g) ÷ (WACC - g), 최종연도 현금흐름과 같은 시점으로 할인 ·
      <b>Equity Value</b> = Enterprise Value + 현금성자산 + 비영업자산 - 차입금·부채성 항목 - 비지배지분 ·
      <b>EV/EBITDA (E)·PER (E)</b> = 평가기준일 이후 첫 추정연도 EBITDA·당기순이익(지배주주) 기준 ·
      <b>약식 모형</b> = 이월결손금 등 세무 효과, 영업외손익은 반영하지 않음
    </div>
  </div>`;
  tmEnsureTips();
  dcfBindIo();
  if (DCF.data) dcfRenderAll();
  else dcfEmpty();
  if (DCF.pending) document.getElementById("dcf-fname").textContent = DCF.pending.source;
}

function dcfEmpty() {
  const $m = document.getElementById("dcf-main");
  if ($m) $m.innerHTML = `<div class="card dcf-empty">
    <div class="e-t">결과가 아직 없습니다</div>
    <div class="e-d">템플릿을 작성해 업로드한 뒤 <b>실행</b>을 누르면 Enterprise Value·Equity Value와 FCFF 추정, 민감도가 표시됩니다.
      파일 없이 <b>실행</b>하면 예시 데이터로 계산합니다.</div>
  </div>`;
}

function dcfMsg(html, kind) {
  const m = document.getElementById("dcf-msg");
  if (!m) return;
  m.innerHTML = html;
  m.className = "io-note" + (kind ? " " + kind : "");
}

async function dcfLoadFile(file) {
  if (!file) return;
  DCF.pending = null;
  DCF.bad = null;
  document.getElementById("dcf-fname").textContent = file.name;
  const fail = html => { DCF.bad = html; dcfMsg(html, "err"); };
  if (!/\.xlsx$/i.test(file.name)) { fail(`<b>${escapeHtml(file.name)}</b> — .xlsx 파일만 읽을 수 있습니다.`); return; }
  dcfMsg(`<b>${escapeHtml(file.name)}</b> 읽는 중…`, "info");
  try {
    const r = dcfFromRows(await dcfReadXlsx(file), file.name);
    if (r.errs.length) {
      const list = r.errs.slice(0, 8).map(e => `<li>${escapeHtml(e)}</li>`).join("");
      fail(`<b>${escapeHtml(file.name)}</b> — 입력을 확인해 주세요 (${r.errs.length}건)<ul>${list}</ul>`);
      return;
    }
    DCF.pending = r.D;
    const A = r.D.years.filter(y => y.a).length, E = r.D.years.length - A;
    dcfMsg(`<b>${escapeHtml(file.name)}</b> 확인 완료 — ${escapeHtml(r.D.info.name)} · 실적 ${A}개년 · 추정 ${E}개년. <b>실행</b>을 누르세요.`, "info");
  } catch (e) {
    fail(`<b>${escapeHtml(file.name)}</b> — 파일을 읽지 못했습니다: ${escapeHtml(e.message)}`);
  }
}

function dcfBindIo() {
  const io = document.getElementById("dcf-io");
  document.getElementById("dcf-file").addEventListener("change", e => { dcfLoadFile(e.target.files[0]); e.target.value = ""; });
  document.getElementById("dcf-run").addEventListener("click", () => {
    if (DCF.bad) { dcfMsg(`<b>실행할 수 없습니다.</b> 오류를 고친 파일을 다시 올려 주세요.<br>${DCF.bad}`, "err"); return; }
    const D = DCF.pending || DCF_SAMPLE;
    DCF.data = D;
    DCF.ov = { wacc: null, g: null, mid: null };
    dcfRenderAll();
    dcfMsg(D.sample ? "업로드한 파일이 없어 <b>예시 데이터</b>로 실행했습니다."
                    : `<b>${escapeHtml(D.source)}</b> 로 실행했습니다. 파일은 서버로 전송되지 않았습니다.`, "info");
    document.getElementById("dcf-main").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  io.addEventListener("dragover", e => { e.preventDefault(); io.classList.add("drag"); });
  io.addEventListener("dragleave", () => io.classList.remove("drag"));
  io.addEventListener("drop", e => { e.preventDefault(); io.classList.remove("drag"); dcfLoadFile(e.dataTransfer.files[0]); });
}

function dcfRenderAll() {
  const $m = document.getElementById("dcf-main");
  if (!$m) return;
  const p = dcfParams();
  $m.innerHTML = dcfHead(p.D) + dcfCtrl(p) + `<div id="dcf-out"></div>`;
  dcfBindCtrl();
  dcfRenderOut();
}

function dcfHead(D) {
  const A = D.years.filter(y => y.a), E = D.years.filter(y => !y.a);
  const span = arr => !arr.length ? "-" : arr.length > 1 ? `${arr[0].y}~${arr[arr.length - 1].y}` : `${arr[0].y}`;
  return `<div class="card tm-cohead">
    <div>
      <div class="tm-coname">${escapeHtml(D.info.name)}</div>
      <div class="tm-cotags"><span class="tm-tag ${D.sample ? "gray" : ""}">${escapeHtml(D.source)}</span>${escapeHtml(D.info.industry || "")}</div>
    </div>
    <div class="tm-quote">
      <div class="tm-q"><div class="lbl">평가기준일</div><div class="val">${dcfDt(D.info.date)}</div></div>
      <div class="tm-q"><div class="lbl">실적 · 추정 기간</div><div class="val">${span(A)} · ${span(E)}<span class="u">(추정 ${E.length}년)</span></div></div>
      <div class="tm-q"><div class="lbl">입력 단위</div><div class="val">${escapeHtml(D.info.unit)}</div></div>
    </div>
  </div>`;
}

function dcfCtrl(p) {
  const D = p.D, seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) =>
    `<button data-v="${v}" class="${v === cur ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const pin = (id, v, tpl, chg) => `<span class="pin-wrap"><input type="number" class="pin" id="${id}" step="0.1" value="${tmNf(v * 100, 2).replace(/,/g, "")}"><span class="pct">%</span></span>
      <span class="cb ${chg ? "chg" : ""}" id="${id}b">템플릿 ${dcfPct(tpl, 2)}</span>`;
  return `<div class="card dcf-ctrl">
    <div class="ctl"><span class="cl">WACC</span>${pin("dcf-w", p.wacc, D.wacc, DCF.ov.wacc != null)}</div>
    <div class="ctl"><span class="cl">영구성장률</span>${pin("dcf-g", p.g, D.g, DCF.ov.g != null)}</div>
    <div class="ctl"><span class="cl">중간연도 가정</span>${seg("dcf-mid", [["1", "적용"], ["0", "미적용"]], p.mid ? "1" : "0")}</div>
    ${D.info.unit === "억원" ? "" : `<div class="ctl"><span class="cl">표시 단위</span>${seg("dcf-unit", [["tpl", escapeHtml(D.info.unit)], ["eok", "억원"]], DCF.unit)}</div>`}
    <button class="btn-sm" id="dcf-reset" data-tmtip="WACC·영구성장률·중간연도 가정을 템플릿 값으로 되돌림">되돌리기</button>
  </div>`;
}

function dcfBindCtrl() {
  const sync = () => {
    const p = dcfParams();
    document.getElementById("dcf-wb").classList.toggle("chg", DCF.ov.wacc != null);
    document.getElementById("dcf-gb").classList.toggle("chg", DCF.ov.g != null);
    document.getElementById("dcf-reset").disabled = DCF.ov.wacc == null && DCF.ov.g == null && DCF.ov.mid == null;
    dcfRenderOut();
    return p;
  };
  // 직접 입력 칸: Enter·포커스 이동(change) 시 반영, 잘못된 값은 직전 값으로 복원
  const bindPin = (id, key, lo, hi) => {
    const el = document.getElementById(id);
    el.addEventListener("change", () => {
      const v = parseFloat(el.value) / 100, tpl = DCF.data[key];
      if (!isFinite(v) || v <= lo || v >= hi) {
        el.value = (dcfParams()[key] * 100).toFixed(2);
        el.classList.add("bad"); setTimeout(() => el.classList.remove("bad"), 900);
        return;
      }
      DCF.ov[key] = Math.abs(v - tpl) < 5e-6 ? null : v;
      el.value = (v * 100).toFixed(2);
      sync();
    });
    el.addEventListener("keydown", e => { if (e.key === "Enter") el.blur(); });
  };
  bindPin("dcf-w", "wacc", 0, 0.5);
  bindPin("dcf-g", "g", -0.05, 0.1);
  document.querySelectorAll("#dcf-mid button").forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.v === "1";
    DCF.ov.mid = v === !!DCF.data.info.mid ? null : v;
    document.querySelectorAll("#dcf-mid button").forEach(x => x.classList.toggle("on", x === b));
    sync();
  }));
  document.querySelectorAll("#dcf-unit button").forEach(b => b.addEventListener("click", () => {
    DCF.unit = b.dataset.v;
    document.querySelectorAll("#dcf-unit button").forEach(x => x.classList.toggle("on", x === b));
    sync();
  }));
  document.getElementById("dcf-reset").addEventListener("click", () => {
    DCF.ov = { wacc: null, g: null, mid: null }; dcfRenderAll();
  });
  document.getElementById("dcf-reset").disabled = DCF.ov.wacc == null && DCF.ov.g == null && DCF.ov.mid == null;
}

function dcfRenderOut() {
  const $o = document.getElementById("dcf-out");
  if (!$o) return;
  const p = dcfParams(), r = dcfCalc(p.D, p.wacc, p.g, p.mid);
  $o.innerHTML = dcfKpis(p, r)
    + `<div class="tm-split">${dcfBridge(p, r)}${dcfWaterfall(p, r)}</div>`
    + dcfFcfCard(p, r)
    + `<div class="tm-split">${dcfSensCard(p)}${dcfCheckCard(p, r)}</div>`;
  document.querySelectorAll("#dcf-sens-seg button").forEach(b => b.addEventListener("click", () => {
    DCF.sens = b.dataset.v;
    dcfRenderOut();
  }));
}

function dcfKpis(p, r) {
  const ok = r.ev != null, B = p.D.bridge, f1 = r.proj[0];
  const card = (label, basis, val, f, nm) => `<div class="card kpi">
      <div class="k-head"><span class="k-label">${label}</span><span class="k-basis">${basis}</span></div>
      <div class="k-value ${nm ? "nm" : ""}">${val}</div>
      <div class="k-formula">${f}</div>
    </div>`;
  const eqF = `EV ${dcfWonT(r.ev)} + 현금성·비영업자산 ${dcfWonT(r.add)} - 차입금·부채성 ${dcfWonT(r.debt)}`
    + (B.nci ? ` - 비지배지분 ${dcfWonT(B.nci)}` : "");
  const fy = f1 ? dcfYl(f1) : "추정";
  const evx = ok && f1 && f1.ebitda > 0 ? r.ev / f1.ebitda : null;
  const per = ok && f1 && f1.ni != null && f1.ni > 0 ? r.eq / f1.ni : null;
  const evxF = !f1 ? "추정 연도 없음" : f1.ebitda > 0 ? `EV ÷ ${fy} EBITDA ${dcfWonT(f1.ebitda)}` : `${fy} EBITDA ${dcfWonT(f1.ebitda)} → 0 이하로 산출 불가`;
  const perF = !f1 ? "추정 연도 없음" : f1.ni == null ? `${fy} 당기순이익 미입력 → 산출 불가`
    : f1.ni > 0 ? `Equity Value ÷ ${fy} 당기순이익 ${dcfWonT(f1.ni)}` : `${fy} 당기순이익 ${dcfWonT(f1.ni)} → 적자로 산출 불가`;
  return `<div class="dcf-kpis">
    ${card("Enterprise Value", "기업가치", ok ? dcfWon(r.ev) : "N/A",
      ok ? `FCFF 현재가치 ${dcfWonT(r.sumPv)} + 영구가치 현재가치 ${dcfWonT(r.pvTv)}` : r.err, !ok)}
    ${card("Equity Value", "주주가치", ok ? dcfWon(r.eq) : "N/A", ok ? eqF : r.err, !ok)}
    ${card("EV/EBITDA", fy, ok ? dcfX(evx) : "N/A", ok ? evxF : r.err, evx == null)}
    ${card("PER", fy, ok ? dcfX(per) : "N/A", ok ? perF : r.err, per == null)}
  </div>`;
}

function dcfBridge(p, r) {
  const B = p.D.bridge, U = dcfU(), E = r.proj;
  const span = E.length ? `${dcfYl(E[0])}~${dcfYl(E[E.length - 1])}` : "";
  const rows = [
    { label: "FCFF 현재가치 합계", note: `${span} · ${E.length}개 연도`, val: dcfA(r.sumPv), unit: U },
    { op: "+", label: "영구가치 현재가치", note: r.tv != null ? `영구가치 ${dcfAt(r.tv)} × 현가계수 ${tmNf(r.dfTv, 4)}` : "",
      val: dcfA(r.pvTv), unit: U },
    { op: "=", label: "Enterprise Value", val: dcfA(r.ev), unit: U, cls: "sum" },
    { op: "+", label: "현금성자산", val: dcfA(B.cash + B.sti), unit: U, subs: [
      { label: "현금및현금성자산", val: dcfAt(B.cash), unit: U },
      { label: "단기금융상품", val: dcfAt(B.sti), unit: U },
    ] },
    { op: "+", label: "비영업자산", note: "투자부동산·관계기업투자 등", val: dcfA(B.nonop), unit: U },
    { op: "-", label: "차입금·부채성 항목", val: dcfA(r.debt), unit: U, subs: [
      { label: "차입금", val: dcfAt(B.borrow), unit: U },
      { label: "사채", val: dcfAt(B.bond), unit: U },
      { label: "리스부채", val: dcfAt(B.lease), unit: U },
      { label: "기타 부채성 항목", val: dcfAt(B.other), unit: U },
    ] },
    { op: "-", label: "비지배지분", val: dcfA(B.nci), unit: U },
    { op: "=", label: "Equity Value", val: dcfA(r.eq), unit: U, cls: "result" + (r.eq == null ? " nm" : "") },
  ];
  return `<div class="card"><h4>기업가치 → 주주가치 <span class="sub">(단위: ${U})</span></h4>${tmBrRows(rows)}</div>`;
}

// 가치 구성 폭포 차트: FCFF PV + 영구가치 PV = EV → + 현금성·비영업자산 - 차입금·부채성 (- 비지배지분) = Equity
function dcfWaterfall(p, r) {
  const U = dcfU(), B = p.D.bridge;
  if (r.ev == null) return `<div class="card"><h4>가치 구성</h4><div class="strip-empty">${r.err}</div></div>`;
  const st = [
    { l: ["추정기간", "FCFF"], v: r.sumPv, k: "add", n: "추정기간 FCFF 현재가치" },
    { l: ["영구가치", ""], v: r.pvTv, k: "add", n: "영구가치 현재가치" },
    { l: ["Enterprise", "Value"], v: r.ev, k: "tot", n: "Enterprise Value" },
    { l: ["현금성·", "비영업자산"], v: r.add, k: "add", n: "현금성자산 + 비영업자산" },
    { l: ["차입금·", "부채성"], v: -r.debt, k: "sub", n: "차입금·부채성 항목" },
  ];
  if (B.nci) st.push({ l: ["비지배", "지분"], v: -B.nci, k: "sub", n: "비지배지분" });
  st.push({ l: ["Equity", "Value"], v: r.eq, k: "tot", n: "Equity Value" });
  let run = 0;
  for (const s of st) {
    if (s.k === "tot") { s.y0 = 0; s.y1 = s.v; } else { s.y0 = run; s.y1 = run + s.v; }
    run = s.y1;
  }
  const W = 560, H = 250, top = 26, bot = 40, padX = 6;
  const all = st.flatMap(s => [s.y0, s.y1]);
  const mx = Math.max(0, ...all), mn = Math.min(0, ...all);
  const y = v => top + (mx - v) / ((mx - mn) || 1) * (H - top - bot);
  const bw = (W - padX * 2) / st.length, w = bw * 0.6;
  const fill = { add: "#8DB0DB", sub: "#B9C5D3", tot: "#1B65B6" };
  let g = `<line x1="${padX}" x2="${W - padX}" y1="${y(0)}" y2="${y(0)}" stroke="#C9D3DF" stroke-width="1"/>`;
  st.forEach((s, i) => {
    const x = padX + i * bw + (bw - w) / 2, hi = Math.max(s.y0, s.y1), lo = Math.min(s.y0, s.y1);
    const yt = y(hi), h = Math.max(1, y(lo) - yt);
    const sign = s.k === "sub" ? "-" : s.k === "add" ? "+" : "";
    const fw = s.k === "tot" ? 700 : 500;
    g += `<rect x="${x}" y="${yt}" width="${w}" height="${h}" rx="3" fill="${fill[s.k]}" data-tmtip="${s.n}: ${dcfAt(s.v)} ${U}"/>`;
    g += `<text x="${x + w / 2}" y="${yt - 6}" text-anchor="middle" font-size="11" font-weight="${s.k === "tot" ? 800 : 600}" fill="${s.k === "tot" ? "#0E4F94" : "#5A6B82"}">${sign}${dcfAt(Math.abs(s.v))}</text>`;
    g += `<text x="${x + w / 2}" y="${H - bot + 16}" text-anchor="middle" font-size="10.5" font-weight="${fw}" fill="#5A6B82">${s.l[0]}</text>`;
    if (s.l[1]) g += `<text x="${x + w / 2}" y="${H - bot + 29}" text-anchor="middle" font-size="10.5" font-weight="${fw}" fill="#5A6B82">${s.l[1]}</text>`;
    if (i < st.length - 1) {
      const nx = padX + (i + 1) * bw + (bw - w) / 2;
      g += `<line x1="${x + w}" x2="${nx}" y1="${y(s.y1)}" y2="${y(s.y1)}" stroke="#B5C1D0" stroke-width="1" stroke-dasharray="3 3"/>`;
    }
  });
  return `<div class="card"><h4>가치 구성 <span class="sub">(단위: ${U} · 영구가치 비중 ${dcfPct(r.pvTv / r.ev)})</span></h4>
    <svg class="dcf-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="기업가치에서 주주가치까지 구성">${g}</svg>
    <div class="hist-legend"><span><i class="lk dcf-sw tot"></i>합계</span><span><i class="lk dcf-sw add"></i>가산</span><span><i class="lk dcf-sw sub"></i>차감</span></div>
    ${dcfKeyFacts(p, r)}
  </div>`;
}

function dcfKeyFacts(p, r) {
  const U = dcfU(), L = r.last, E = r.proj;
  const f = (l, v, s) => `<div class="kf"><span class="kl">${l}</span><span class="kv">${v}</span>${s ? `<span class="ks">${s}</span>` : ""}</div>`;
  return `<div class="kf-grid">
    ${f("WACC", dcfPct(p.wacc, 2), DCF.ov.wacc != null ? `화면 조정 (템플릿 ${dcfPct(p.D.wacc, 2)})` : "템플릿 입력")}
    ${f("영구성장률", dcfPct(p.g), DCF.ov.g != null ? `화면 조정 (템플릿 ${dcfPct(p.D.g)})` : "템플릿 입력")}
    ${f("할인 시점", p.mid ? "중간연도" : "연도 말", p.mid ? "현금흐름이 연중 고르게 발생" : "현금흐름이 연도 말에 발생")}
    ${f("추정 기간", `${E.length}년`, E.length ? `${dcfYl(E[0])}~${dcfYl(E[E.length - 1])}` : "")}
    ${f("최종연도 FCFF", `${dcfAt(L ? L.fcf : null)}<span class="u">${U}</span>`, L ? `${dcfYl(L)} · 영구기간 ${dcfAt(r.fcfN1)}` : "")}
    ${f("영구가치", `${dcfAt(r.tv)}<span class="u">${U}</span>`, r.tv != null ? `현재가치 ${dcfAt(r.pvTv)}` : "")}
  </div>`;
}

// ---------- FCFF 추정 ----------
function dcfFcfChart(p, r) {
  const U = dcfU();
  const ys = r.yrs.filter(y => y.fcf != null && !y.pre);
  if (!ys.length) return "";
  const vals = ys.flatMap(y => [dcfCv(y.a ? y.fcf : y.fcfUse), y.pv != null ? dcfCv(y.pv) : 0]);
  let mx = Math.max(0, ...vals), mn = Math.min(0, ...vals);
  const span = (mx - mn) || 1, step0 = Math.pow(10, Math.floor(Math.log10(span / 4)));
  const step = [1, 2, 2.5, 5, 10].map(k => k * step0).find(s => span / s <= 5);
  mx = Math.ceil(mx / step) * step; mn = Math.floor(mn / step) * step;
  const W = 1000, H = 200, top = 18, bot = 24, padL = 52, padR = 8;
  const y = v => top + (mx - v) / ((mx - mn) || 1) * (H - top - bot);
  let g = "";
  for (let t = mn; t <= mx + step / 2; t += step) {
    g += `<line x1="${padL}" x2="${W - padR}" y1="${y(t)}" y2="${y(t)}" stroke="${Math.abs(t) < step / 2 ? "#C9D3DF" : "#ECF0F5"}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y(t) + 3.5}" text-anchor="end" font-size="10" fill="#8A9AAE">${tmNf(t, step < 1 ? 1 : 0)}</text>`;
  }
  const gw = (W - padL - padR) / ys.length;
  const bar = (x, w, v, fill, tip) => {
    const y0 = y(0), y1 = y(v), yt = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0));
    return `<rect x="${x}" y="${yt}" width="${w}" height="${h}" rx="3" fill="${fill}" data-tmtip="${tip}"/>`;
  };
  ys.forEach((yr, i) => {
    const cx = padL + i * gw + gw / 2;
    if (yr.a) {
      const w = gw * 0.3;
      g += bar(cx - w / 2, w, dcfCv(yr.fcf), "#C4CEDA", `${dcfYl(yr)} FCFF (실적): ${dcfAt(yr.fcf)} ${U}`);
      g += `<text x="${cx}" y="${Math.min(y(0), y(dcfCv(yr.fcf))) - 5}" text-anchor="middle" font-size="10" fill="#8A9AAE">${dcfAt(yr.fcf)}</text>`;
    } else {
      const w = gw * 0.27;
      g += bar(cx - w - 1, w, dcfCv(yr.fcfUse), "#1B65B6", `${dcfYl(yr)} FCFF: ${dcfAt(yr.fcfUse)} ${U}`);
      g += bar(cx + 1, w, dcfCv(yr.pv), "#8DB0DB", `${dcfYl(yr)} 현재가치: ${dcfAt(yr.pv)} ${U} (현가계수 ${tmNf(yr.df, 4)})`);
      g += `<text x="${cx - w / 2 - 1}" y="${Math.min(y(0), y(dcfCv(yr.fcfUse))) - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="#1A2E48">${dcfAt(yr.fcfUse)}</text>`;
    }
    g += `<text x="${cx}" y="${H - 6}" text-anchor="middle" font-size="10.5" font-weight="${yr.a ? 500 : 700}" fill="${yr.a ? "#8A9AAE" : "#5A6B82"}">${dcfYl(yr)}</text>`;
  });
  return `<svg class="dcf-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="연도별 FCFF와 현재가치">${g}</svg>
    <div class="hist-legend"><span><i class="lk dcf-sw act"></i>FCFF (실적)</span><span><i class="lk dcf-sw tot"></i>FCFF (추정)</span><span><i class="lk dcf-sw add"></i>FCFF 현재가치</span></div>`;
}

// 순운전자본 증가 칸 툴팁: 세부 계정별 증감
function dcfWcTip(D, i) {
  if (!i) return "";
  const U = dcfU();
  return D.wc.map(w => {
    const d = (w.v[i] || 0) - (w.v[i - 1] || 0);
    return `${w.name} ${d >= 0 ? "+" : ""}${dcfAt(d)}${w.s < 0 ? "(부채)" : ""}`;
  }).join(" · ") + ` (${U})`;
}

function dcfFcfCard(p, r) {
  const U = dcfU(), Y = r.yrs, ok = r.tv != null;
  const anyStub = r.proj.some(y => y.frac < 1);
  const num = (v, d = 0) => v == null || !isFinite(v) ? "" : tmNf(v, d);
  const rows = [
    { l: "매출액", f: y => dcfA(y.rev) },
    { l: "성장률", f: y => dcfPct(y.gr), c: "pct" },
    { l: "영업이익", f: y => dcfA(y.op) },
    { l: "영업이익률", f: y => dcfPct(y.om), c: "pct" },
    { l: "EBITDA", note: "영업이익 + 감가상각비", f: y => dcfA(y.ebitda) },
    { l: "EBITDA 마진", f: y => dcfPct(y.em), c: "pct" },
    { l: "당기순이익", note: "지배주주 · PER 산출용", f: y => dcfA(y.ni) },
    { l: "(-) 법인세", note: "영업이익 × 법인세율", f: y => dcfAd(-y.tax), c: "sep" },
    { l: "법인세율", f: y => dcfPct(y.t), c: "pct" },
    { l: "세후영업이익 (NOPLAT)", f: y => dcfA(y.noplat) },
    { l: "(+) 감가상각비", f: y => dcfAd(y.da) },
    { l: "(-) 자본적지출 (CAPEX)", f: y => dcfAd(-y.capex) },
    { l: "(-) 순운전자본 증가", note: "칸에 올리면 계정별 증감", f: y => dcfAd(y.dnwc == null ? null : -y.dnwc), tip: y => dcfWcTip(p.D, y.i) },
    { l: "FCFF", f: y => dcfA(y.fcf), c: "tot", tv: ok ? dcfA(r.fcfN1) : "" },
    { l: "영구가치 (TV)", note: "FCFF × (1 + g) ÷ (WACC - g)", f: () => "", tv: ok ? dcfA(r.tv) : `<span class="nmv">N/A</span>`, c: "tvrow" },
  ];
  if (anyStub) rows.push({ l: "반영 비율", note: "평가기준일 이후", f: y => y.a || y.pre ? "" : dcfPct(y.frac, 0), c: "pct sep" });
  rows.push(
    { l: "할인기간 (년)", note: p.mid ? "중간연도 가정" : "연도 말 기준", f: y => y.tDisc == null ? "" : num(y.tDisc, 2), tv: ok ? num(r.tTv, 2) : "", c: anyStub ? "" : "sep" },
    { l: "현가계수", note: `WACC ${dcfPct(p.wacc, 2)}`, f: y => y.df == null ? "" : num(y.df, 4), tv: ok ? num(r.dfTv, 4) : "" },
    { l: "현재가치", f: y => y.pv == null ? "" : dcfA(y.pv), tv: ok ? dcfA(r.pvTv) : "", c: "pv" },
  );
  const head = `<tr><th class="l">(${U})</th>${Y.map(y => `<th class="${y.a ? "a" : ""}">${dcfYl(y)}<span class="th-unit">${y.a ? "실적" : y.pre ? "기준일 이전" : "추정"}</span></th>`).join("")}
    <th class="tv">영구기간<span class="th-unit">g ${dcfPct(p.g)}</span></th></tr>`;
  const body = rows.map(rw => `<tr class="${rw.c || ""}"><td class="l">${rw.l}${rw.note ? `<span class="mk">${rw.note}</span>` : ""}</td>
    ${Y.map(y => { const t = rw.tip ? rw.tip(y) : ""; return `<td class="${y.a ? "a" : ""}"${t ? ` data-tmtip="${escapeHtml(t)}"` : ""}>${rw.f(y)}</td>`; }).join("")}<td class="tv">${rw.tv ?? ""}</td></tr>`).join("");
  return `<div class="card tm-block">
    <h4>FCFF 추정 및 현재가치 <span class="sub">(단위: ${U} · 순운전자본 증가 = 당기말 - 전기말 잔액)</span></h4>
    ${dcfFcfChart(p, r)}
    <div class="tablewrap"><table class="tm-table dcf-tbl"><thead>${head}</thead><tbody>${body}</tbody></table></div>
  </div>`;
}

// ---------- 민감도 ----------
function dcfSensCard(p) {
  const d = [-0.01, -0.005, 0, 0.005, 0.01];
  const ws = d.map(x => p.wacc + x), gs = d.map(x => p.g + x);
  const m = DCF.sens, U = dcfU();
  const val = r => m === "ev" ? r.ev : r.eq;
  const fmt = v => v == null || !isFinite(v) ? `<span class="nmv">N/A</span>` : `<span class="${v < 0 ? "neg" : ""}">${dcfAt(v)}</span>`;
  const head = `<tr><th class="l">WACC ＼ 영구성장률</th>${gs.map((g, j) => `<th class="${j === 2 ? "b" : ""}">${dcfPct(g)}</th>`).join("")}</tr>`;
  const body = ws.map((w, i) => `<tr><td class="l ${i === 2 ? "b" : ""}">${dcfPct(w, 2)}</td>${gs.map((g, j) => {
    const r = w > g ? dcfCalc(p.D, w, g, p.mid) : null;
    return `<td class="${i === 2 && j === 2 ? "base" : ""}">${r ? fmt(val(r)) : `<span class="nmv">N/A</span>`}</td>`;
  }).join("")}</tr>`).join("");
  const seg = [["eq", "주주가치"], ["ev", "기업가치"]]
    .map(([v, l]) => `<button data-v="${v}" class="${v === m ? "on" : ""}">${l}</button>`).join("");
  return `<div class="card" id="dcf-sens-card"><h4>민감도 분석 <span class="sub">(단위: ${U} · WACC ±1.0%p, 영구성장률 ±1.0%p)</span></h4>
    <div class="hist-ctrl"><div class="seg" id="dcf-sens-seg">${seg}</div></div>
    <div class="tablewrap"><table class="tm-table dcf-sens"><thead>${head}</thead><tbody>${body}</tbody></table></div>
    ${dcfSensRange(p, ws, gs, val, m)}
  </div>`;
}

// 민감도 범위 요약: 표 안 최소·최대와 기준값 대비 변동률
function dcfSensRange(p, ws, gs, val, m) {
  const base = val(dcfCalc(p.D, p.wacc, p.g, p.mid));
  const vs = [];
  ws.forEach(w => gs.forEach(g => { if (w > g) { const v = val(dcfCalc(p.D, w, g, p.mid)); if (v != null && isFinite(v)) vs.push(v); } }));
  if (!vs.length || base == null || !isFinite(base) || base === 0) return "";
  const lo = Math.min(...vs), hi = Math.max(...vs), fmt = v => `${dcfAt(v)} ${dcfU()}`;
  const pc = v => `${v >= base ? "+" : ""}${tmNf((v / base - 1) * 100, 1)}%`;
  const w1 = val(dcfCalc(p.D, p.wacc + 0.005, p.g, p.mid));
  const g1 = p.wacc > p.g + 0.005 ? val(dcfCalc(p.D, p.wacc, p.g + 0.005, p.mid)) : null;
  return `<div class="sens-sum">
    <div><span class="sl">${m === "ev" ? "기업가치" : "주주가치"} 범위</span><b>${fmt(lo)} ~ ${fmt(hi)}</b><span class="sp2">기준 대비 ${pc(lo)} ~ ${pc(hi)}</span></div>
    <div><span class="sl">WACC +0.5%p</span><b>${pc(w1)}</b><span class="sl">영구성장률 +0.5%p</span><b>${g1 == null ? "N/A" : pc(g1)}</b></div>
  </div>`;
}

// ---------- 가정 점검 ----------
function dcfChecks(p, r) {
  const out = [], L = r.last, A = r.yrs.filter(y => y.a);
  if (!L) return [["err", "추정 연도 없음", "평가기준일 이후 추정 연도를 입력해야 합니다."]];
  if (p.wacc <= p.g) out.push(["err", "영구성장률이 WACC 이상", "영구가치를 계산할 수 없습니다. WACC를 높이거나 영구성장률을 낮추세요."]);
  if (L.fcf <= 0) out.push(["err", `최종연도 FCFF ${dcfAt(L.fcf)} (0 이하)`, "영구가치가 음수가 됩니다. 최종연도 이익·투자 가정을 확인하세요."]);
  if (r.gap) out.push(["warn", "평가기준일이 첫 추정연도 시작일보다 앞섬", "그 사이 기간의 현금흐름이 빠집니다. 추정 시작 연도를 확인하세요."]);
  if (r.ev != null && r.ev > 0) {
    const s = r.pvTv / r.ev;
    out.push(s > 0.8 ? ["warn", `영구가치 비중 ${dcfPct(s)}`, "80% 초과 — 추정기간 연장이나 영구성장률·최종연도 이익 수준 재검토 권장"]
                     : ["ok", `영구가치 비중 ${dcfPct(s)}`, "통상 범위 (80% 이하)"]);
  }
  const cr = L.da ? L.capex / L.da : null;
  if (cr != null) out.push(cr < 1 ? ["warn", `최종연도 CAPEX ÷ 감가상각비 ${tmNf(cr, 2)}배`, "1배 미만 — 영구성장에 필요한 재투자가 부족할 수 있음"]
                                   : ["ok", `최종연도 CAPEX ÷ 감가상각비 ${tmNf(cr, 2)}배`, "영구성장을 뒷받침하는 재투자 수준 (1배 이상)"]);
  out.push(p.g > 0.03 ? ["warn", `영구성장률 ${dcfPct(p.g)}`, "3% 초과 — 장기 명목성장률 수준을 넘지 않는지 확인"]
                      : ["ok", `영구성장률 ${dcfPct(p.g)}`, "장기 명목성장률 범위 이내 (3% 이하)"]);
  const oms = A.map(y => y.om).filter(v => v != null);
  if (oms.length && L.om != null) {
    const mA = Math.max(...oms), pp = (L.om - mA) * 100;
    out.push(pp > 5 ? ["warn", `최종연도 영업이익률 ${dcfPct(L.om)}`, `실적 최고 ${dcfPct(mA)} 대비 +${tmNf(pp, 1)}%p — 마진 개선 근거 확인`]
                    : ["ok", `최종연도 영업이익률 ${dcfPct(L.om)}`, `실적 최고 ${dcfPct(mA)} 대비 ${pp >= 0 ? "+" : ""}${tmNf(pp, 1)}%p`]);
  }
  return out;
}

function dcfCheckCard(p, r) {
  const ic = { ok: "✓", warn: "!", err: "✕" }, st = { ok: "정상", warn: "주의", err: "오류" };
  const order = { err: 0, warn: 1, ok: 2 };
  const list = dcfChecks(p, r).sort((a, b) => order[a[0]] - order[b[0]]);
  return `<div class="card"><h4>가정 점검 <span class="sub">입력 가정의 일반적 범위 확인</span></h4>
    ${list.map(([k, t, d]) => `<div class="chk ${k}"><span class="ic">${ic[k]}</span>
      <div class="ct"><div><span class="st">${st[k]}</span><b>${t}</b></div><div class="cd">${d}</div></div></div>`).join("")}
  </div>`;
}

function renderMezzanine(kind) {
  const labels = { rcps: "RCPS (전환상환우선주)", bw: "BW (신주인수권부사채)", cb: "CB (전환사채)" };
  const sample = [
    { corp: "에코프로비엠", amt: "1,500억", rate: "1.5%", strike: "180,000원", maturity: "2029-03", status: "정상", cls: "green" },
    { corp: "셀트리온헬스케어", amt: "800억", rate: "0%",  strike: "78,500원", maturity: "2028-06", status: "정상", cls: "green" },
    { corp: "카카오게임즈",     amt: "500억", rate: "2.0%", strike: "32,000원", maturity: "2027-12", status: "전환완료", cls: "gray" },
    { corp: "네이버Z",          amt: "300억", rate: "1.0%", strike: "55,000원", maturity: "2030-01", status: "주가하회", cls: "red" },
  ];
  let html = `<div class="page-title">${labels[kind]} <span class="crumb">/ Valuation · Mezzanine</span></div>
    <div style="font-size:11px; color:var(--text-3); margin-bottom:10px;">
      ※ 최근 1년 발행된 ${kind.toUpperCase()} 중 주요 종목 (예시)
    </div>`;
  for (const m of sample) {
    html += `<div class="mezz-card">
      <div class="top-row">
        <span class="corp">${m.corp}</span>
        <span class="badge ${m.cls}">${m.status}</span>
      </div>
      <div class="meta">
        <div>발행규모: <b>${m.amt}</b></div>
        <div>표면이자율: <b>${m.rate}</b></div>
        <div>전환가: <b>${m.strike}</b></div>
        <div>만기: <b>${m.maturity}</b></div>
      </div>
    </div>`;
  }
  $main.innerHTML = html;
}

// ============== Macro Eco — 인터랙티브 멀티라인 차트 (Prime Rate) ==============
const MACRO_COUNTRIES = [
  { code: "Korea", name: "South Korea",   flag: "🇰🇷", color: "#1B65B6" },
  { code: "US",    name: "United States", flag: "🇺🇸", color: "#E53E3E" },
  { code: "Japan", name: "Japan",         flag: "🇯🇵", color: "#22A06B" },
  { code: "China", name: "China",         flag: "🇨🇳", color: "#E8912A" },
];
const MACRO_PERIODS = [1, 3, 5, 10, 15];                 // 년
const MACRO_TITLES = { prime: "기준금리", bond: "10년 국채", inflation: "GDP/Inflation", unemp: "실업률" };

let macroData = null;                                    // 캐시된 macro.json
let macroGeom = null;                                    // 현재 차트 기하 (hover 계산용)
const macroState = {
  kind: "prime",
  years: 5,
  show: { Korea: true, US: true, Japan: true, China: true },
};

// 지표별 기준일: 수집 실패로 직전 값을 유지한 지표는 직전 수집일 (구버전 데이터는 전체 생성일)
function macroAsOf(block) {
  return (block && block.updated) || macroData.generated_at || "-";
}

async function fetchMacro() {
  try {
    const r = await fetch(MACRO_URL());
    if (r.ok) return await r.json();
  } catch (_) { /* fallback */ }
  const r = await fetch(MACRO_URL_FALLBACK);
  if (!r.ok) throw new Error("macro.json 로드 실패");
  return r.json();
}

async function renderMacroChart(kind) {
  macroState.kind = kind;
  const pid = "macro-" + kind;
  const title = MACRO_TITLES[kind] || "Macro";
  $main.innerHTML =
    `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
     <div class="macro-loading">데이터 로딩 중...</div>`;
  try {
    if (!macroData) macroData = await fetchMacro();
  } catch (err) {
    if (currentPage !== pid) return;
    $main.innerHTML =
      `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
       <div class="macro-error">데이터를 불러올 수 없습니다: ${err.message}
         <div class="macro-error-sub">Railway 'Macro Eco/Daily' 서비스가 1회 이상 실행되어 data-snapshot 브랜치에 macro.json 이 있어야 합니다.</div>
       </div>`;
    return;
  }
  if (currentPage !== pid) return;
  if (!macroData[kind]) {
    $main.innerHTML =
      `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
       <div class="macro-error">아직 준비되지 않은 지표입니다 (${kind}).</div>`;
    return;
  }
  paintMacro(kind, title);
}

function paintMacro(kind, title) {
  const block = macroData[kind];
  const asof = macroAsOf(block);
  const periodOpts = MACRO_PERIODS.map(y =>
    `<option value="${y}"${y === macroState.years ? " selected" : ""}>${y}년</option>`).join("");
  const selCount = MACRO_COUNTRIES.filter(c => macroState.show[c.code]).length;
  const ctryItems = MACRO_COUNTRIES.map(c =>
    `<label class="macro-dd-item">
       <input type="checkbox" data-ctry="${c.code}"${macroState.show[c.code] ? " checked" : ""}>
       <span class="macro-dot" style="background:${c.color}"></span>${c.flag} ${c.name}
     </label>`).join("");

  $main.innerHTML = `
    <div class="macro-head">
      <div class="macro-head-l">
        <div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
        <div class="macro-asof">기준일 : ${asof}</div>
      </div>
      <div class="macro-filters">
        <select id="macro-period" class="macro-select" aria-label="기간 선택">${periodOpts}</select>
        <div class="macro-dd" id="macro-dd">
          <button type="button" class="macro-dd-btn" id="macro-dd-btn">국가 (${selCount}) ▾</button>
          <div class="macro-dd-menu" id="macro-dd-menu" hidden>${ctryItems}</div>
        </div>
      </div>
    </div>
    <div class="macro-card">
      <div class="macro-legend" id="macro-legend"></div>
      <div class="macro-chart-wrap" id="macro-chart-wrap"></div>
    </div>
    <div class="macro-source">source: ${block.source || "-"}</div>`;

  drawMacro();
  wireMacroEvents();
}

function drawMacro() {
  const block = macroData[macroState.kind];
  const unit = block.unit || "%";
  const allLabels = block.labels || [];
  const n = Math.min(allLabels.length, macroState.years * 12);
  const off = allLabels.length - n;
  const labels = allLabels.slice(off);
  const series = {};
  MACRO_COUNTRIES.forEach(c => {
    if (macroState.show[c.code]) series[c.code] = (block.series[c.code] || []).slice(off);
  });

  // y 도메인 (보이는·선택된 비결측값)
  let lo = Infinity, hi = -Infinity;
  Object.values(series).forEach(arr => arr.forEach(v => {
    if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; }
  }));
  if (!isFinite(lo)) { lo = 0; hi = 1; }
  if (lo === hi) { lo -= 0.5; hi += 0.5; }
  const padY = (hi - lo) * 0.12 || 0.3;
  lo -= padY; hi += padY;

  const VBW = 920, VBH = 380, M = { t: 14, r: 14, b: 28, l: 40 };
  const pw = VBW - M.l - M.r, ph = VBH - M.t - M.b;
  const X = i => M.l + (n <= 1 ? pw / 2 : (i / (n - 1)) * pw);
  const Y = v => M.t + (1 - (v - lo) / (hi - lo)) * ph;

  // 가로 격자 + y 눈금
  let grid = "", yl = "";
  const TICKS = 5;
  for (let k = 0; k <= TICKS; k++) {
    const val = lo + (hi - lo) * (k / TICKS);
    const yy = Y(val);
    grid += `<line x1="${M.l}" y1="${yy.toFixed(1)}" x2="${VBW - M.r}" y2="${yy.toFixed(1)}" class="macro-grid"/>`;
    yl += `<text x="${M.l - 6}" y="${(yy + 3).toFixed(1)}" class="macro-yl">${val.toFixed(1)}</text>`;
  }
  // x 눈금 (연·월)
  let xl = "";
  const step = Math.max(1, Math.ceil(n / 7));
  for (let i = 0; i < n; i += step) {
    xl += `<text x="${X(i).toFixed(1)}" y="${VBH - 9}" class="macro-xl">${labels[i].replace("-", ".")}</text>`;
  }

  // 라인 (null → 세그먼트 단절)
  let lines = "";
  MACRO_COUNTRIES.forEach(c => {
    if (!macroState.show[c.code]) return;
    const arr = series[c.code] || [];
    let d = "", pen = false;
    arr.forEach((v, i) => {
      if (v == null) { pen = false; return; }
      d += `${pen ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)} `;
      pen = true;
    });
    if (d) lines += `<path d="${d.trim()}" fill="none" stroke="${c.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  });

  // 표식: 금리 변동 지점(전월 대비 값이 바뀐 달)에 흰 채움·굵은 테두리 마커
  let marks = "";
  MACRO_COUNTRIES.forEach(c => {
    if (!macroState.show[c.code]) return;
    const full = block.series[c.code] || [];
    (series[c.code] || []).forEach((v, i) => {
      if (v == null) return;
      const prev = (off + i) > 0 ? full[off + i - 1] : null;
      if (prev != null && v !== prev) {
        marks += `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="3.0" fill="#fff" stroke="${c.color}" stroke-width="1.8"/>`;
      }
    });
  });

  const svg = `<svg class="macro-svg" viewBox="0 0 ${VBW} ${VBH}" id="macro-svg">
    ${grid}${yl}${xl}
    <line id="macro-guide" class="macro-guide" x1="0" y1="${M.t}" x2="0" y2="${M.t + ph}" style="display:none"/>
    <g id="macro-hdots"></g>
    ${lines}${marks}
    <rect id="macro-capture" x="${M.l}" y="${M.t}" width="${pw}" height="${ph}" fill="transparent"/>
  </svg>`;

  document.getElementById("macro-chart-wrap").innerHTML = svg + `<div class="macro-tip" id="macro-tip" hidden></div>`;
  document.getElementById("macro-legend").innerHTML = MACRO_COUNTRIES
    .filter(c => macroState.show[c.code])
    .map(c => `<span class="macro-legend-item"><span class="macro-dot" style="background:${c.color}"></span>${c.flag} ${c.name}</span>`).join("");

  macroGeom = { n, labels, series, X, Y, M, pw, ph, VBW, VBH, unit };
  attachMacroHover();
}

function attachMacroHover() {
  const svg = document.getElementById("macro-svg");
  const cap = document.getElementById("macro-capture");
  const guide = document.getElementById("macro-guide");
  const hdots = document.getElementById("macro-hdots");
  const tip = document.getElementById("macro-tip");
  const wrap = document.getElementById("macro-chart-wrap");
  if (!svg || !cap) return;
  const g = macroGeom;

  function move(evt) {
    const t = evt.touches ? evt.touches[0] : evt;
    const rect = svg.getBoundingClientRect();
    const vbX = ((t.clientX - rect.left) / rect.width) * g.VBW;
    let idx = Math.round(((vbX - g.M.l) / g.pw) * (g.n - 1));
    idx = Math.max(0, Math.min(g.n - 1, idx));

    const gx = g.X(idx);
    guide.setAttribute("x1", gx); guide.setAttribute("x2", gx); guide.style.display = "";

    let dots = "", rows = "";
    MACRO_COUNTRIES.forEach(c => {
      if (!macroState.show[c.code]) return;
      const v = g.series[c.code] ? g.series[c.code][idx] : null;
      if (v == null) return;
      dots += `<circle cx="${gx.toFixed(1)}" cy="${g.Y(v).toFixed(1)}" r="3.5" fill="#fff" stroke="${c.color}" stroke-width="2"/>`;
      rows += `<div class="macro-tip-row"><span class="macro-dot" style="background:${c.color}"></span>${c.name}<b>${v.toFixed(2)}${g.unit}</b></div>`;
    });
    hdots.innerHTML = dots;
    if (!rows) { tip.hidden = true; return; }
    tip.innerHTML = `<div class="macro-tip-date">${g.labels[idx].replace("-", ".")}</div>${rows}`;
    tip.hidden = false;

    const wr = wrap.getBoundingClientRect();
    let left = t.clientX - wr.left + 14, top = t.clientY - wr.top + 10;
    if (left + tip.offsetWidth > wr.width) left = t.clientX - wr.left - tip.offsetWidth - 14;
    if (top + tip.offsetHeight > wr.height) top = wr.height - tip.offsetHeight - 4;
    tip.style.left = Math.max(2, left) + "px";
    tip.style.top = Math.max(2, top) + "px";
  }
  function leave() {
    guide.style.display = "none";
    hdots.innerHTML = "";
    tip.hidden = true;
  }
  cap.addEventListener("mousemove", move);
  cap.addEventListener("mouseleave", leave);
  cap.addEventListener("touchstart", move, { passive: true });
  cap.addEventListener("touchmove", move, { passive: true });
}

function wireMacroEvents() {
  const period = document.getElementById("macro-period");
  period.addEventListener("change", () => { macroState.years = parseInt(period.value, 10); drawMacro(); });

  const btn = document.getElementById("macro-dd-btn");
  const menu = document.getElementById("macro-dd-menu");
  btn.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; });
  menu.addEventListener("click", (e) => e.stopPropagation());
  menu.querySelectorAll("input[data-ctry]").forEach(cb => {
    cb.addEventListener("change", () => {
      const code = cb.getAttribute("data-ctry");
      macroState.show[code] = cb.checked;
      if (!MACRO_COUNTRIES.some(c => macroState.show[c.code])) {   // 최소 1개국 유지
        macroState.show[code] = true; cb.checked = true; return;
      }
      btn.textContent = `국가 (${MACRO_COUNTRIES.filter(c => macroState.show[c.code]).length}) ▾`;
      drawMacro();
    });
  });
  document.addEventListener("click", macroCloseDD);   // 동일 함수 → 중복 등록 안 됨
}
function macroCloseDD() {
  const menu = document.getElementById("macro-dd-menu");
  if (menu) menu.hidden = true;
}

// ============== Macro Eco — Bond(10Y): 국가별 패널 (2x2, 중국 제외) ==============
const BOND_COUNTRIES = ["Korea", "US", "Japan"];

async function renderMacroBond() {
  const pid = "macro-bond", title = MACRO_TITLES.bond;
  $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div><div class="macro-loading">데이터 로딩 중...</div>`;
  try { if (!macroData) macroData = await fetchMacro(); }
  catch (err) {
    if (currentPage !== pid) return;
    $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
      <div class="macro-error">데이터를 불러올 수 없습니다: ${err.message}
        <div class="macro-error-sub">Railway 'Macro Eco/Daily' 서비스 실행 후 data-snapshot 브랜치에 macro.json 이 있어야 합니다.</div></div>`;
    return;
  }
  if (currentPage !== pid) return;
  if (!macroData.bond) {
    $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div><div class="macro-error">아직 준비되지 않은 지표입니다 (bond).</div>`;
    return;
  }
  paintMacroBond(title);
}

function paintMacroBond(title) {
  const block = macroData.bond;
  const asof = macroAsOf(block);
  const periodOpts = MACRO_PERIODS.map(y => `<option value="${y}"${y === macroState.years ? " selected" : ""}>${y}년</option>`).join("");
  const panels = BOND_COUNTRIES.map(code => {
    const c = MACRO_COUNTRIES.find(x => x.code === code);
    return `<div class="macro-panel">
      <div class="macro-panel-head">
        <span>${c.flag} ${c.name}</span>
        <span class="macro-panel-legend">
          <span class="mpl"><i class="mpl-solid" style="--c:${c.color}"></i>10Y</span>
          <span class="mpl"><i class="mpl-dash"></i>기준금리</span>
        </span>
      </div>
      <div class="macro-chart-wrap macro-panel-wrap" id="macro-panel-${code}"></div>
    </div>`;
  }).join("");
  $main.innerHTML = `
    <div class="macro-head">
      <div class="macro-head-l">
        <div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
        <div class="macro-asof">기준일 : ${asof}</div>
      </div>
      <div class="macro-filters">
        <select id="macro-period" class="macro-select">${periodOpts}</select>
      </div>
    </div>
    <div class="macro-grid2">${panels}</div>
    <div class="macro-source">source: ${block.source || "-"}</div>`;
  drawBondPanels();
  document.getElementById("macro-period").addEventListener("change", (e) => { macroState.years = parseInt(e.target.value, 10); drawBondPanels(); });
}

function drawBondPanels() {
  BOND_COUNTRIES.forEach(code => drawMacroPanel(code, "macro-panel-" + code));
}

// 한 국가 패널: 10년 국채(국가색 실선) + 기준금리(회색 점선) 오버레이, y축 공유
function drawMacroPanel(country, wrapId) {
  const meta = MACRO_COUNTRIES.find(c => c.code === country) || { color: "#1B65B6", name: country };
  const bondBlock = macroData.bond, primeBlock = macroData.prime;
  const unit = bondBlock.unit || "%";
  const all = bondBlock.labels || [];
  const n = Math.min(all.length, macroState.years * 12);
  const off = all.length - n;
  const labels = all.slice(off);

  const bondArr = (bondBlock.series[country] || []).slice(off);
  // 기준금리는 label 기준으로 매핑(타임라인 차이에 안전)
  const pmap = {};
  ((primeBlock && primeBlock.labels) || []).forEach((lb, i) => {
    pmap[lb] = primeBlock.series[country] ? primeBlock.series[country][i] : null;
  });
  const primeArr = labels.map(lb => (lb in pmap ? pmap[lb] : null));

  const defs = [
    { arr: bondArr,  color: meta.color, width: 2,   dash: "" },
    { arr: primeArr, color: "#7E8AA0",  width: 1.8, dash: "5 4" },
  ];

  let lo = Infinity, hi = -Infinity;
  defs.forEach(s => s.arr.forEach(v => { if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; } }));
  if (!isFinite(lo)) { lo = 0; hi = 1; }
  if (lo === hi) { lo -= 0.3; hi += 0.3; }
  const padY = (hi - lo) * 0.15 || 0.2; lo -= padY; hi += padY;

  const VBW = 460, VBH = 230, M = { t: 10, r: 12, b: 22, l: 34 };
  const pw = VBW - M.l - M.r, ph = VBH - M.t - M.b;
  const X = i => M.l + (n <= 1 ? pw / 2 : (i / (n - 1)) * pw);
  const Y = v => M.t + (1 - (v - lo) / (hi - lo)) * ph;

  let grid = "", yl = ""; const TICKS = 4;
  for (let k = 0; k <= TICKS; k++) {
    const val = lo + (hi - lo) * (k / TICKS), yy = Y(val);
    grid += `<line x1="${M.l}" y1="${yy.toFixed(1)}" x2="${VBW - M.r}" y2="${yy.toFixed(1)}" class="macro-grid"/>`;
    yl += `<text x="${M.l - 5}" y="${(yy + 3).toFixed(1)}" class="macro-yl">${val.toFixed(1)}</text>`;
  }
  let xl = ""; const step = Math.max(1, Math.ceil(n / 5));
  for (let i = 0; i < n; i += step) {
    xl += `<text x="${X(i).toFixed(1)}" y="${VBH - 8}" class="macro-xl">${labels[i].replace("-", ".")}</text>`;
  }

  let paths = "";
  defs.forEach(s => {
    let d = "", pen = false;
    s.arr.forEach((v, i) => { if (v == null) { pen = false; return; } d += `${pen ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)} `; pen = true; });
    if (d) paths += `<path d="${d.trim()}" fill="none" stroke="${s.color}" stroke-width="${s.width}"${s.dash ? ` stroke-dasharray="${s.dash}"` : ""} stroke-linejoin="round" stroke-linecap="round"/>`;
  });

  const svg = `<svg class="macro-svg" viewBox="0 0 ${VBW} ${VBH}">
    ${grid}${yl}${xl}
    <line class="macro-guide pg-guide" x1="0" y1="${M.t}" x2="0" y2="${M.t + ph}" style="display:none"/>
    <circle class="pg-dot-bond" r="3.3" fill="#fff" stroke="${meta.color}" stroke-width="1.8" style="display:none"/>
    <circle class="pg-dot-prime" r="3.3" fill="#fff" stroke="#7E8AA0" stroke-width="1.8" style="display:none"/>
    ${paths}
    <rect class="pg-capture" x="${M.l}" y="${M.t}" width="${pw}" height="${ph}" fill="transparent"/>
  </svg>`;
  const wrap = document.getElementById(wrapId);
  wrap.innerHTML = svg + `<div class="macro-tip" hidden></div>`;

  attachPanelHover(wrap, { n, labels, bondArr, primeArr, X, Y, M, VBW, pw, unit, color: meta.color });
}

function attachPanelHover(wrap, g) {
  const svg = wrap.querySelector("svg"), cap = wrap.querySelector(".pg-capture");
  const guide = wrap.querySelector(".pg-guide");
  const dotB = wrap.querySelector(".pg-dot-bond"), dotP = wrap.querySelector(".pg-dot-prime");
  const tip = wrap.querySelector(".macro-tip");
  if (!svg || !cap) return;
  function move(evt) {
    const t = evt.touches ? evt.touches[0] : evt;
    const rect = svg.getBoundingClientRect();
    const vbX = ((t.clientX - rect.left) / rect.width) * g.VBW;
    let idx = Math.round(((vbX - g.M.l) / g.pw) * (g.n - 1)); idx = Math.max(0, Math.min(g.n - 1, idx));
    const vb = g.bondArr[idx], vp = g.primeArr[idx];
    if (vb == null && vp == null) { guide.style.display = "none"; dotB.style.display = "none"; dotP.style.display = "none"; tip.hidden = true; return; }
    const gx = g.X(idx);
    guide.setAttribute("x1", gx); guide.setAttribute("x2", gx); guide.style.display = "";
    if (vb != null) { dotB.setAttribute("cx", gx); dotB.setAttribute("cy", g.Y(vb)); dotB.style.display = ""; } else dotB.style.display = "none";
    if (vp != null) { dotP.setAttribute("cx", gx); dotP.setAttribute("cy", g.Y(vp)); dotP.style.display = ""; } else dotP.style.display = "none";
    let rows = "";
    if (vb != null) rows += `<div class="macro-tip-row"><i class="mpl-solid" style="--c:${g.color}"></i>10Y 국채<b>${vb.toFixed(2)}${g.unit}</b></div>`;
    if (vp != null) rows += `<div class="macro-tip-row"><i class="mpl-dash"></i>기준금리<b>${vp.toFixed(2)}${g.unit}</b></div>`;
    tip.innerHTML = `<div class="macro-tip-date">${g.labels[idx].replace("-", ".")}</div>${rows}`;
    tip.hidden = false;
    const wr = wrap.getBoundingClientRect();
    let left = t.clientX - wr.left + 12, top = t.clientY - wr.top + 10;
    if (left + tip.offsetWidth > wr.width) left = t.clientX - wr.left - tip.offsetWidth - 12;
    if (top + tip.offsetHeight > wr.height) top = wr.height - tip.offsetHeight - 4;
    tip.style.left = Math.max(2, left) + "px"; tip.style.top = Math.max(2, top) + "px";
  }
  function leave() { guide.style.display = "none"; dotB.style.display = "none"; dotP.style.display = "none"; tip.hidden = true; }
  cap.addEventListener("mousemove", move); cap.addEventListener("mouseleave", leave);
  cap.addEventListener("touchstart", move, { passive: true }); cap.addEventListener("touchmove", move, { passive: true });
}

// ============== Macro Eco — 실업률: 국가별 패널 (2x2, 월, 계절조정, 중국 제외) ==============
const UNEMP_COUNTRIES = ["Korea", "US", "Japan"];

async function renderMacroUnemp() {
  const pid = "macro-unemp", title = MACRO_TITLES.unemp;
  $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div><div class="macro-loading">데이터 로딩 중...</div>`;
  try { if (!macroData) macroData = await fetchMacro(); }
  catch (err) {
    if (currentPage !== pid) return;
    $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
      <div class="macro-error">데이터를 불러올 수 없습니다: ${err.message}
        <div class="macro-error-sub">Railway 'Macro Eco/Daily' 서비스 실행 후 data-snapshot 브랜치에 macro.json 이 있어야 합니다.</div></div>`;
    return;
  }
  if (currentPage !== pid) return;
  if (!macroData.unemp) {
    $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div><div class="macro-error">아직 준비되지 않은 지표입니다 (unemp).</div>`;
    return;
  }
  paintMacroUnemp(title);
}

// 국가별 최신 관측월·값 (발표 시차로 나라마다 다름)
function unempLatest(code) {
  const block = macroData.unemp, arr = block.series[code] || [];
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] != null) return { label: block.labels[i], value: arr[i] };
  }
  return null;
}

function paintMacroUnemp(title) {
  const block = macroData.unemp;
  const asof = macroAsOf(block);
  const periodOpts = MACRO_PERIODS.map(y => `<option value="${y}"${y === macroState.years ? " selected" : ""}>${y}년</option>`).join("");
  const panels = UNEMP_COUNTRIES.map(code => {
    const c = MACRO_COUNTRIES.find(x => x.code === code);
    const last = unempLatest(code);
    const lastTxt = last ? `<b>${last.value.toFixed(1)}${block.unit || "%"}</b> <span class="mpl-date">(${last.label.replace("-", ".")})</span>` : "-";
    return `<div class="macro-panel">
      <div class="macro-panel-head">
        <span>${c.flag} ${c.name}</span>
        <span class="macro-panel-legend">
          <span class="mpl"><i class="mpl-solid" style="--c:${c.color}"></i>실업률 ${lastTxt}</span>
        </span>
      </div>
      <div class="macro-chart-wrap macro-panel-wrap" id="macro-un-${code}"></div>
    </div>`;
  }).join("");
  $main.innerHTML = `
    <div class="macro-head">
      <div class="macro-head-l">
        <div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
        <div class="macro-asof">기준일 : ${asof}</div>
      </div>
      <div class="macro-filters"><select id="macro-period" class="macro-select">${periodOpts}</select></div>
    </div>
    <div class="macro-grid2">${panels}</div>
    <div class="macro-source">source: ${block.source || "-"}</div>`;
  drawUnempPanels();
  document.getElementById("macro-period").addEventListener("change", (e) => { macroState.years = parseInt(e.target.value, 10); drawUnempPanels(); });
}

function drawUnempPanels() {
  UNEMP_COUNTRIES.forEach(code => drawUnempPanel(code, "macro-un-" + code));
}

// 한 국가 패널: 실업률 단일 실선(국가색)
function drawUnempPanel(country, wrapId) {
  const meta = MACRO_COUNTRIES.find(c => c.code === country) || { color: "#1B65B6", name: country };
  const block = macroData.unemp;
  const unit = block.unit || "%";
  const all = block.labels || [];
  const n = Math.min(all.length, macroState.years * 12);
  const off = all.length - n;
  const labels = all.slice(off);
  const arr = (block.series[country] || []).slice(off);

  let lo = Infinity, hi = -Infinity;
  arr.forEach(v => { if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; } });
  if (!isFinite(lo)) { lo = 0; hi = 1; }
  if (lo === hi) { lo -= 0.3; hi += 0.3; }
  // 눈금: 0.1·0.2·0.5·1·2·5 단위로 딱 떨어지게 (범위가 좁은 지표라 균등분할하면 라벨이 들쭉날쭉)
  const pad = (hi - lo) * 0.08;
  const rawStep = (hi - lo + 2 * pad) / 4;
  const tStep = [0.1, 0.2, 0.5, 1, 2, 5, 10].find(s => s >= rawStep) || 10;
  lo = Math.floor((lo - pad) / tStep) * tStep;
  hi = Math.ceil((hi + pad) / tStep) * tStep;
  const tDec = tStep < 1 ? 1 : 0;

  const VBW = 460, VBH = 230, M = { t: 10, r: 12, b: 22, l: 34 };
  const pw = VBW - M.l - M.r, ph = VBH - M.t - M.b;
  const X = i => M.l + (n <= 1 ? pw / 2 : (i / (n - 1)) * pw);
  const Y = v => M.t + (1 - (v - lo) / (hi - lo)) * ph;

  let grid = "", yl = "";
  const nTicks = Math.round((hi - lo) / tStep);
  for (let k = 0; k <= nTicks; k++) {
    const val = lo + tStep * k, yy = Y(val);
    grid += `<line x1="${M.l}" y1="${yy.toFixed(1)}" x2="${VBW - M.r}" y2="${yy.toFixed(1)}" class="macro-grid"/>`;
    yl += `<text x="${M.l - 5}" y="${(yy + 3).toFixed(1)}" class="macro-yl">${val.toFixed(tDec)}</text>`;
  }
  let xl = ""; const step = Math.max(1, Math.ceil(n / 5));
  for (let i = 0; i < n; i += step) {
    xl += `<text x="${X(i).toFixed(1)}" y="${VBH - 8}" class="macro-xl">${labels[i].replace("-", ".")}</text>`;
  }

  let d = "", pen = false;
  arr.forEach((v, i) => { if (v == null) { pen = false; return; } d += `${pen ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)} `; pen = true; });
  const path = d ? `<path d="${d.trim()}" fill="none" stroke="${meta.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : "";

  const svg = `<svg class="macro-svg" viewBox="0 0 ${VBW} ${VBH}">
    ${grid}${yl}${xl}
    <line class="macro-guide pg-guide" x1="0" y1="${M.t}" x2="0" y2="${M.t + ph}" style="display:none"/>
    <circle class="pg-dot" r="3.3" fill="#fff" stroke="${meta.color}" stroke-width="1.8" style="display:none"/>
    ${path}
    <rect class="pg-capture" x="${M.l}" y="${M.t}" width="${pw}" height="${ph}" fill="transparent"/>
  </svg>`;
  const wrap = document.getElementById(wrapId);
  wrap.innerHTML = svg + `<div class="macro-tip" hidden></div>`;
  attachUnempHover(wrap, { n, labels, arr, X, Y, M, VBW, pw, unit, color: meta.color });
}

function attachUnempHover(wrap, g) {
  const svg = wrap.querySelector("svg"), cap = wrap.querySelector(".pg-capture");
  const guide = wrap.querySelector(".pg-guide"), dot = wrap.querySelector(".pg-dot");
  const tip = wrap.querySelector(".macro-tip");
  if (!svg || !cap) return;
  function leave() { guide.style.display = "none"; dot.style.display = "none"; tip.hidden = true; }
  function move(evt) {
    const t = evt.touches ? evt.touches[0] : evt;
    const rect = svg.getBoundingClientRect();
    const vbX = ((t.clientX - rect.left) / rect.width) * g.VBW;
    let idx = Math.round(((vbX - g.M.l) / g.pw) * (g.n - 1)); idx = Math.max(0, Math.min(g.n - 1, idx));
    const v = g.arr[idx];
    if (v == null) { leave(); return; }
    const gx = g.X(idx);
    guide.setAttribute("x1", gx); guide.setAttribute("x2", gx); guide.style.display = "";
    dot.setAttribute("cx", gx); dot.setAttribute("cy", g.Y(v)); dot.style.display = "";
    const prev = idx > 0 ? g.arr[idx - 1] : null;
    const chg = prev != null ? v - prev : null;
    let rows = `<div class="macro-tip-row"><i class="mpl-solid" style="--c:${g.color}"></i>실업률<b>${v.toFixed(1)}${g.unit}</b></div>`;
    if (chg != null) rows += `<div class="macro-tip-row">전월 대비<b>${chg >= 0 ? "+" : ""}${chg.toFixed(1)}%p</b></div>`;
    tip.innerHTML = `<div class="macro-tip-date">${g.labels[idx].replace("-", ".")}</div>${rows}`;
    tip.hidden = false;
    const wr = wrap.getBoundingClientRect();
    let left = t.clientX - wr.left + 12, top = t.clientY - wr.top + 10;
    if (left + tip.offsetWidth > wr.width) left = t.clientX - wr.left - tip.offsetWidth - 12;
    if (top + tip.offsetHeight > wr.height) top = wr.height - tip.offsetHeight - 4;
    tip.style.left = Math.max(2, left) + "px"; tip.style.top = Math.max(2, top) + "px";
  }
  cap.addEventListener("mousemove", move); cap.addEventListener("mouseleave", leave);
  cap.addEventListener("touchstart", move, { passive: true }); cap.addEventListener("touchmove", move, { passive: true });
}

// ============== Macro Eco — GDP/Inflation: 국가별 패널 (2x2, 분기, 중국 포함) ==============
const GDPCPI_COUNTRIES = ["Korea", "US", "Japan", "China"];
const GDPCPI_GDP_COLOR = "#1B65B6";   // GDP 성장률
const GDPCPI_CPI_COLOR = "#E8912A";   // CPI

async function renderMacroGdpCpi() {
  const pid = "macro-inflation", title = MACRO_TITLES.inflation;
  $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div><div class="macro-loading">데이터 로딩 중...</div>`;
  try { if (!macroData) macroData = await fetchMacro(); }
  catch (err) {
    if (currentPage !== pid) return;
    $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
      <div class="macro-error">데이터를 불러올 수 없습니다: ${err.message}
        <div class="macro-error-sub">Railway 'Macro Eco/Daily' 서비스 실행 후 data-snapshot 브랜치에 macro.json 이 있어야 합니다.</div></div>`;
    return;
  }
  if (currentPage !== pid) return;
  if (!macroData.gdpcpi) {
    $main.innerHTML = `<div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div><div class="macro-error">아직 준비되지 않은 지표입니다 (gdpcpi).</div>`;
    return;
  }
  paintMacroGdpCpi(title);
}

function paintMacroGdpCpi(title) {
  const block = macroData.gdpcpi;
  const asof = macroAsOf(block);
  const periodOpts = MACRO_PERIODS.map(y => `<option value="${y}"${y === macroState.years ? " selected" : ""}>${y}년</option>`).join("");
  const panels = GDPCPI_COUNTRIES.map(code => {
    const c = MACRO_COUNTRIES.find(x => x.code === code);
    return `<div class="macro-panel">
      <div class="macro-panel-head">
        <span>${c.flag} ${c.name}</span>
        <span class="macro-panel-legend">
          <span class="mpl"><i class="mpl-solid" style="--c:${GDPCPI_GDP_COLOR}"></i>GDP성장률</span>
          <span class="mpl"><i class="mpl-solid" style="--c:${GDPCPI_CPI_COLOR}"></i>CPI</span>
        </span>
      </div>
      <div class="macro-chart-wrap macro-panel-wrap" id="macro-gc-${code}"></div>
    </div>`;
  }).join("");
  $main.innerHTML = `
    <div class="macro-head">
      <div class="macro-head-l">
        <div class="page-title">${title} <span class="crumb">/ Macro Eco</span></div>
        <div class="macro-asof">기준일 : ${asof}</div>
      </div>
      <div class="macro-filters"><select id="macro-period" class="macro-select">${periodOpts}</select></div>
    </div>
    <div class="macro-grid2">${panels}</div>
    <div class="macro-source">source: ${block.source || "-"}</div>`;
  drawGdpCpiPanels();
  document.getElementById("macro-period").addEventListener("change", (e) => { macroState.years = parseInt(e.target.value, 10); drawGdpCpiPanels(); });
}

function drawGdpCpiPanels() {
  GDPCPI_COUNTRIES.forEach(code => drawGdpCpiPanel(code, "macro-gc-" + code));
}

// 한 국가 패널: GDP 성장률 + CPI, 둘 다 표식 있는 선, 같은 % 축 (분기)
function drawGdpCpiPanel(country, wrapId) {
  const meta = MACRO_COUNTRIES.find(c => c.code === country) || { name: country };
  const block = macroData.gdpcpi;
  const unit = block.unit || "%";
  const all = block.labels || [];
  const n = Math.min(all.length, macroState.years * 4);    // 분기
  const off = all.length - n;
  const labels = all.slice(off);
  const gdpArr = (block.gdp[country] || []).slice(off);
  const cpiArr = (block.cpi[country] || []).slice(off);
  const defs = [
    { arr: gdpArr, color: GDPCPI_GDP_COLOR },
    { arr: cpiArr, color: GDPCPI_CPI_COLOR },
  ];

  let lo = Infinity, hi = -Infinity;
  defs.forEach(s => s.arr.forEach(v => { if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; } }));
  if (!isFinite(lo)) { lo = 0; hi = 1; }
  if (lo === hi) { lo -= 1; hi += 1; }
  const padY = (hi - lo) * 0.12 || 0.5; lo -= padY; hi += padY;

  const VBW = 460, VBH = 230, M = { t: 10, r: 12, b: 24, l: 34 };
  const pw = VBW - M.l - M.r, ph = VBH - M.t - M.b;
  const X = i => M.l + (n <= 1 ? pw / 2 : (i / (n - 1)) * pw);
  const Y = v => M.t + (1 - (v - lo) / (hi - lo)) * ph;

  let grid = "", yl = ""; const TICKS = 4;
  for (let k = 0; k <= TICKS; k++) {
    const val = lo + (hi - lo) * (k / TICKS), yy = Y(val);
    grid += `<line x1="${M.l}" y1="${yy.toFixed(1)}" x2="${VBW - M.r}" y2="${yy.toFixed(1)}" class="macro-grid"/>`;
    yl += `<text x="${M.l - 5}" y="${(yy + 3).toFixed(1)}" class="macro-yl">${val.toFixed(1)}</text>`;
  }
  let xl = ""; const step = Math.max(1, Math.ceil(n / 5));
  for (let i = 0; i < n; i += step) {
    xl += `<text x="${X(i).toFixed(1)}" y="${VBH - 8}" class="macro-xl">${labels[i].slice(2).replace("-Q", "Q")}</text>`;
  }

  let paths = "", marks = "";
  defs.forEach(s => {
    let d = "", pen = false;
    s.arr.forEach((v, i) => {
      if (v == null) { pen = false; return; }
      d += `${pen ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)} `; pen = true;
      marks += `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="3.0" fill="#fff" stroke="${s.color}" stroke-width="1.8"/>`;
    });
    if (d) paths += `<path d="${d.trim()}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  });

  const svg = `<svg class="macro-svg" viewBox="0 0 ${VBW} ${VBH}">
    ${grid}${yl}${xl}
    <line class="macro-guide pg-guide" x1="0" y1="${M.t}" x2="0" y2="${M.t + ph}" style="display:none"/>
    ${paths}${marks}
    <rect class="pg-capture" x="${M.l}" y="${M.t}" width="${pw}" height="${ph}" fill="transparent"/>
  </svg>`;
  const wrap = document.getElementById(wrapId);
  wrap.innerHTML = svg + `<div class="macro-tip" hidden></div>`;
  attachGdpCpiHover(wrap, { n, labels, gdpArr, cpiArr, X, Y, M, VBW, pw, unit });
}

function attachGdpCpiHover(wrap, g) {
  const svg = wrap.querySelector("svg"), cap = wrap.querySelector(".pg-capture");
  const guide = wrap.querySelector(".pg-guide"), tip = wrap.querySelector(".macro-tip");
  if (!svg || !cap) return;
  function move(evt) {
    const t = evt.touches ? evt.touches[0] : evt;
    const rect = svg.getBoundingClientRect();
    const vbX = ((t.clientX - rect.left) / rect.width) * g.VBW;
    let idx = Math.round(((vbX - g.M.l) / g.pw) * (g.n - 1)); idx = Math.max(0, Math.min(g.n - 1, idx));
    const vg = g.gdpArr[idx], vc = g.cpiArr[idx];
    if (vg == null && vc == null) { guide.style.display = "none"; tip.hidden = true; return; }
    const gx = g.X(idx);
    guide.setAttribute("x1", gx); guide.setAttribute("x2", gx); guide.style.display = "";
    let rows = "";
    if (vg != null) rows += `<div class="macro-tip-row"><i class="mpl-solid" style="--c:${GDPCPI_GDP_COLOR}"></i>GDP성장률<b>${vg.toFixed(2)}${g.unit}</b></div>`;
    if (vc != null) rows += `<div class="macro-tip-row"><i class="mpl-solid" style="--c:${GDPCPI_CPI_COLOR}"></i>CPI<b>${vc.toFixed(2)}${g.unit}</b></div>`;
    tip.innerHTML = `<div class="macro-tip-date">${g.labels[idx]}</div>${rows}`;
    tip.hidden = false;
    const wr = wrap.getBoundingClientRect();
    let left = t.clientX - wr.left + 12, top = t.clientY - wr.top + 10;
    if (left + tip.offsetWidth > wr.width) left = t.clientX - wr.left - tip.offsetWidth - 12;
    if (top + tip.offsetHeight > wr.height) top = wr.height - tip.offsetHeight - 4;
    tip.style.left = Math.max(2, left) + "px"; tip.style.top = Math.max(2, top) + "px";
  }
  function leave() { guide.style.display = "none"; tip.hidden = true; }
  cap.addEventListener("mousemove", move); cap.addEventListener("mouseleave", leave);
  cap.addEventListener("touchstart", move, { passive: true }); cap.addEventListener("touchmove", move, { passive: true });
}

function renderNews(source) {
  if (source === "thebell") return renderNewsThebell();
  return renderNewsNaverDummy();
}

// TheBell 뉴스: 다중 카테고리 + 무료/전체 필터 + 10개씩 페이지네이션
const THEBELL_PAGE_SIZE = 10;
let thebellState = null;   // { items, generatedAt, listUrl, retentionDays, filter, page }

async function renderNewsThebell() {
  $main.innerHTML = `
    <div class="page-title">TheBell <span class="crumb">/ News · Deal·Finance·Invest</span></div>
    <div class="amt-loading">기사 로딩 중...</div>`;
  try {
    const data = await fetch(NEWS_THEBELL_URL()).then(r => {
      if (!r.ok) throw new Error("news_thebell.json 로드 실패 — 워크플로 1회 실행 필요");
      return r.json();
    });
    if (currentPage !== "news-thebell") return;   // 로딩 중 이탈 시 무시
    thebellState = {
      items: Array.isArray(data.items) ? data.items : [],
      generatedAt: data.generated_at || "",
      listUrl: data.list_url || "https://www.thebell.co.kr/front/NewsList.asp?Code=0103",
      retentionDays: data.retention_days || 15,
      fSource: "all",          // 출처 필터
      fAccess: "all",          // 접근 필터: all | free | paid
      fDate: "",               // 날짜(기사일자) 필터 — 정확히 그 하루, "" = 전체
      fQuery: "",              // 제목 검색어 — 띄어쓰기로 나눈 단어가 모두 포함된 기사
      page: 1,
    };
    drawThebellNews();
  } catch (err) {
    if (currentPage !== "news-thebell") return;
    $main.innerHTML = `
      <div class="page-title">TheBell <span class="crumb">/ News · Deal·Finance·Invest</span></div>
      <div class="amt-loading" style="color:var(--red)">로드 실패: ${escapeHtml(err.message)}</div>`;
  }
}

function thebellPager(cur, total) {
  // 표시할 페이지 번호 배열 (양끝 + 현재 주변, 생략은 "...")
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, cur, cur - 1, cur + 1]);
  const arr = [...pages].filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    if (i > 0 && arr[i] - arr[i - 1] > 1) out.push("...");
    out.push(arr[i]);
  }
  return out;
}

// 여러 카테고리 노출 시 표시할 단일 출처 우선순위
const THEBELL_SRC_PRIORITY = ["M&A", "IB", "자산운용", "PEF/벤처캐피탈", "연기금", "주식", "증권", "채권"];

function thebellSrc(it) {
  const list = (Array.isArray(it.sources_list) && it.sources_list.length)
    ? it.sources_list
    : (it.source ? [it.source] : []);
  for (const s of THEBELL_SRC_PRIORITY) if (list.includes(s)) return s;
  return list[0] || "-";
}

// 검색어 → 소문자 단어 배열 (띄어쓰기 구분, 빈 값 제거)
function thebellQueryTerms(q) {
  return (q || "").toLowerCase().split(/\s+/).filter(Boolean);
}

// 제목에서 검색 단어를 <mark>로 강조 (나머지는 escape)
function thebellHighlight(text, terms) {
  const s = text || "";
  if (!terms.length) return escapeHtml(s);
  const esc = terms.slice().sort((a, b) => b.length - a.length)
    .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${esc.join("|")})`, "gi");
  return s.split(re)
    .map((part, i) => (i % 2 ? `<mark class="news-hl">${escapeHtml(part)}</mark>` : escapeHtml(part)))
    .join("");
}

// 화면 골격(헤더·필터 행·페이저 틀)은 한 번만 그리고, 필터·검색·페이지 변경 시엔
// drawThebellRows()로 기사 행/건수/페이저만 교체 → 검색창 포커스·한글 조합 입력 유지
function drawThebellNews() {
  const st = thebellState;

  // 출처 드롭다운 옵션 (우선순위 기준 표시 출처 중 존재하는 것만)
  const present = new Set(st.items.map(thebellSrc));
  const srcOpts = THEBELL_SRC_PRIORITY.filter(s => present.has(s));
  const srcSelect = `<select class="news-fsel" data-f="source">
      <option value="all"${st.fSource === "all" ? " selected" : ""}>전체</option>
      ${srcOpts.map(s => `<option value="${escapeAttr(s)}"${st.fSource === s ? " selected" : ""}>${escapeHtml(s)}</option>`).join("")}
    </select>`;
  const accSelect = `<select class="news-fsel" data-f="access">
      <option value="all"${st.fAccess === "all" ? " selected" : ""}>전체</option>
      <option value="free"${st.fAccess === "free" ? " selected" : ""}>무료</option>
      <option value="paid"${st.fAccess === "paid" ? " selected" : ""}>유료</option>
    </select>`;
  const dateInput = `<input type="date" class="news-fdate" value="${escapeAttr(st.fDate)}" title="해당 날짜 기사만 표시">`;
  const searchInput = `<input type="search" class="news-fsearch" value="${escapeAttr(st.fQuery)}"
      placeholder="제목 검색 (띄어쓰기로 여러 단어 — 모두 포함된 기사)" autocomplete="off" spellcheck="false">`;

  $main.innerHTML = `
    <div class="news-toolbar">
      <div class="page-title">TheBell <span class="crumb">/ News · Deal·Finance·Invest</span></div>
    </div>
    <div class="news-meta"></div>
    <div class="news-list">
      <div class="news-row head">
        <span class="num">#</span>
        <span class="news-title-col">제목</span>
        <span class="news-src">출처</span>
        <span class="news-date">날짜</span>
        <span class="news-freedate">Free date</span>
        <span class="news-access">접근</span>
      </div>
      <div class="news-row filter">
        <span></span>
        <span>${searchInput}</span>
        <span>${srcSelect}</span>
        <span>${dateInput}</span>
        <span></span>
        <span>${accSelect}</span>
      </div>
    </div>
    <div class="news-pager"></div>
    <div class="amount-footnote">
      출처: <a href="${escapeAttr(st.listUrl)}" target="_blank" rel="noopener">TheBell Deal·Finance·Invest</a> ·
      기사를 클릭하면 TheBell 사이트로 이동합니다 · 날짜 = 기사 작성일 · Free date = 무료로 처음 관측된 날짜.
    </div>`;

  // 출처/접근 드롭다운
  $main.querySelectorAll(".news-fsel").forEach(sel => {
    sel.addEventListener("change", () => {
      if (sel.dataset.f === "source") st.fSource = sel.value;
      else st.fAccess = sel.value;
      st.page = 1;
      drawThebellRows();
    });
  });
  // 날짜 선택 (정확히 그 하루)
  const fd = $main.querySelector(".news-fdate");
  if (fd) fd.addEventListener("change", () => {
    st.fDate = fd.value;
    st.page = 1;
    drawThebellRows();
  });
  // 제목 검색 (입력 즉시 반영, 한글 조합 중 글자도 포함)
  const fq = $main.querySelector(".news-fsearch");
  if (fq) fq.addEventListener("input", () => {
    st.fQuery = fq.value;
    st.page = 1;
    drawThebellRows();
  });

  drawThebellRows();
}

function drawThebellRows() {
  const st = thebellState;
  const list = $main.querySelector(".news-list");
  const pagerEl = $main.querySelector(".news-pager");
  const metaEl = $main.querySelector(".news-meta");
  if (!st || !list || !pagerEl || !metaEl) return;

  const ts = st.generatedAt ? new Date(st.generatedAt).toLocaleString("ko-KR") : "-";
  const freeCnt = st.items.filter(it => !it.is_paid).length;
  const terms = thebellQueryTerms(st.fQuery);

  // 필터 적용 (출처 + 날짜(그 하루) + 접근 + 제목 검색)
  let filtered = st.items;
  if (st.fSource !== "all") filtered = filtered.filter(it => thebellSrc(it) === st.fSource);
  if (st.fAccess === "free") filtered = filtered.filter(it => !it.is_paid);
  else if (st.fAccess === "paid") filtered = filtered.filter(it => it.is_paid);
  if (st.fDate) filtered = filtered.filter(it => (it.date || "").slice(0, 10) === st.fDate);
  if (terms.length) filtered = filtered.filter(it => {
    const t = (it.title || "").toLowerCase();
    return terms.every(w => t.includes(w));
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / THEBELL_PAGE_SIZE));
  if (st.page > totalPages) st.page = totalPages;
  const start = (st.page - 1) * THEBELL_PAGE_SIZE;
  const pageItems = filtered.slice(start, start + THEBELL_PAGE_SIZE);

  let rows = "";
  if (pageItems.length === 0) {
    rows = `<div class="news-empty">조건에 맞는 기사가 없습니다.</div>`;
  } else {
    pageItems.forEach((it, i) => {
      const badge = it.is_paid
        ? `<span class="access-badge paid">유료</span>`
        : `<span class="access-badge free">무료</span>`;
      rows += `<a class="news-row" href="${escapeAttr(it.url)}" target="_blank" rel="noopener">
        <span class="num">${String(start + i + 1).padStart(2, "0")}</span>
        <span class="news-title-col">
          <span class="news-title-text">${thebellHighlight(it.title, terms)}</span>
          ${it.meta ? `<span class="news-meta-line">${escapeHtml(it.meta)}</span>` : ""}
        </span>
        <span class="news-src">${escapeHtml(thebellSrc(it))}</span>
        <span class="news-date">${escapeHtml((it.date || "").slice(0, 10) || "-")}</span>
        <span class="news-freedate">${it.free_date ? escapeHtml(it.free_date) : "-"}</span>
        <span class="news-access">${badge}</span>
      </a>`;
    });
  }

  metaEl.innerHTML = `전체 ${st.items.length}건 · 무료 ${freeCnt}건 · 필터 결과 ${filtered.length}건 · 최근 ${st.retentionDays}일 · 갱신 ${escapeHtml(ts)}`;

  // 기사 행만 교체 (헤더·필터 행은 유지)
  list.querySelectorAll("a.news-row, .news-empty").forEach(el => el.remove());
  list.insertAdjacentHTML("beforeend", rows);

  // 페이지네이션 컨트롤
  const pagerBtns = thebellPager(st.page, totalPages).map(p =>
    p === "..."
      ? `<span class="pg-ellipsis">…</span>`
      : `<button class="pg-num${p === st.page ? " active" : ""}" data-page="${p}">${p}</button>`
  ).join("");
  pagerEl.innerHTML = `
      <button class="pg-arrow" data-page="${st.page - 1}" ${st.page <= 1 ? "disabled" : ""}>‹</button>
      ${pagerBtns}
      <button class="pg-arrow" data-page="${st.page + 1}" ${st.page >= totalPages ? "disabled" : ""}>›</button>`;

  // 페이지 이동
  pagerEl.querySelectorAll(".pg-num, .pg-arrow").forEach(b => {
    if (b.disabled) return;
    b.addEventListener("click", () => {
      const p = parseInt(b.dataset.page, 10);
      if (!isNaN(p) && p >= 1 && p <= totalPages && p !== st.page) {
        st.page = p;
        drawThebellRows();
        $main.scrollTop = 0;
      }
    });
  });
}

function renderNewsNaverDummy() {
  const items = [
    "코스피 2,750p 회복…외국인 8거래일 연속 순매수",
    "원/달러 환율 1,350원대 안착…수출주 주목",
    "건설주 약세 지속…부동산 PF 우려 재부각",
    "이차전지 대장주 일제히 반등…리튬 가격 상승",
    "반도체 장비주 강세…AI 인프라 투자 확대",
    "방산주 사상 최고가 행진…수주 모멘텀 지속",
    "조선주 호실적 발표…2분기 흑자 전환 가시화",
  ];
  let html = `<div class="page-title">네이버파이넨셜 <span class="crumb">/ News</span></div>
    <div class="news-source">
      <h2>네이버파이넨셜</h2>`;
  items.forEach((it, i) => {
    html += `<a class="news-item" href="https://finance.naver.com" target="_blank">
      <span class="num">${(i+1).toString().padStart(2,"0")}.</span>${it}
    </a>`;
  });
  html += `</div>
    <div style="font-size:10px; color: var(--text-3); text-align:center;">
      각 기사를 클릭하면 네이버파이넨셜 사이트로 이동합니다.
    </div>`;
  $main.innerHTML = html;
}

// ============== Memo (개발 아이디어 보드) ==============
// 저장: Cloudflare Worker + KV (모든 기기 공유). 폰에서 쓴 글을 PC에서도 봄.
//   - API: GET/POST /api/memos · PUT/DELETE /api/memos/{id}
//   - 레코드: { id, date(ISO), title, body, status: "open" | "done" }
//   - localStorage 는 오프라인 캐시 + 내보내기 백업용으로만 사용
//   ⚠ 배포 후 본인 Worker 주소로 MEMO_API 를 맞춰야 함 (아래 주석 참고).
//     - 커스텀 도메인 연결 시: "https://api.fin-visual.com/api/memos"
//     - 미연결 시 workers.dev: "https://finvisual-market.<account>.workers.dev/api/memos"
const MEMO_API = "https://api.fin-visual.com/api/memos";
const MEMO_CACHE_KEY = "finvisual_memos_cache";

let memoCache = [];

function readMemoCache() {
  try {
    const a = JSON.parse(localStorage.getItem(MEMO_CACHE_KEY) || "[]");
    return Array.isArray(a) ? a : [];
  } catch { return []; }
}
function writeMemoCache(arr) {
  memoCache = arr;
  try { localStorage.setItem(MEMO_CACHE_KEY, JSON.stringify(arr)); } catch {}
}
function fmtMemoDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "-";
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"),
        day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// ===== API 호출 =====
async function apiGetMemos() {
  const r = await fetch(MEMO_API, { cache: "no-store" });
  if (!r.ok) throw new Error(`목록 로드 실패 (${r.status})`);
  const data = await r.json();
  return Array.isArray(data.items) ? data.items : (Array.isArray(data) ? data : []);
}
async function apiCreateMemo(title, body) {
  const r = await fetch(MEMO_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body }),
  });
  if (!r.ok) throw new Error(`저장 실패 (${r.status})`);
  return r.json();
}
async function apiUpdateMemo(id, patch) {
  const r = await fetch(`${MEMO_API}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!r.ok) throw new Error(`수정 실패 (${r.status})`);
  return r.json();
}
async function apiDeleteMemo(id) {
  const r = await fetch(`${MEMO_API}/${encodeURIComponent(id)}`, { method: "DELETE" });
  if (!r.ok) throw new Error(`삭제 실패 (${r.status})`);
  return r.json();
}

async function renderMemo() {
  $main.innerHTML = `
    <div class="memo-toolbar">
      <div class="page-title">Memo <span class="crumb">/ 개발 아이디어 보드</span></div>
    </div>
    <div class="amt-loading">메모 로딩 중...</div>`;
  try {
    const items = await apiGetMemos();
    if (currentPage !== "memo-board") return;   // 로딩 중 다른 페이지로 이동 시 무시
    writeMemoCache(items);
    drawMemoBoard(items, null);
  } catch (err) {
    if (currentPage !== "memo-board") return;
    // 서버 접속 실패 → 캐시로 폴백 (읽기 전용 안내)
    drawMemoBoard(readMemoCache(), err.message);
  }
}

function drawMemoBoard(memos, errMsg) {
  // 최신순 정렬, 표시 순번은 오래된 것이 1번
  const ordered = [...memos].sort((a, b) => new Date(b.date) - new Date(a.date));
  const openCount = memos.filter(m => m.status !== "done").length;

  let rows = "";
  if (ordered.length === 0) {
    rows = `<div class="memo-empty">아직 작성한 메모가 없습니다. “글쓰기”로 첫 아이디어를 남겨보세요.</div>`;
  } else {
    ordered.forEach((m, i) => {
      const done = m.status === "done";
      const badge = done
        ? `<span class="memo-status done" data-act="toggle" data-id="${escapeAttr(m.id)}">해결</span>`
        : `<span class="memo-status open" data-act="toggle" data-id="${escapeAttr(m.id)}">미해결</span>`;
      const active = m.progress === "active";
      const progBtn = active
        ? `<span class="memo-progress active" data-act="progress" data-id="${escapeAttr(m.id)}">Activate</span>`
        : `<span class="memo-progress idle" data-act="progress" data-id="${escapeAttr(m.id)}">Idle</span>`;
      rows += `<div class="memo-row${done ? " is-done" : ""}">
        <span class="num">${String(ordered.length - i).padStart(2, "0")}</span>
        <span class="memo-date">${fmtMemoDate(m.date)}</span>
        <span class="memo-title-col" data-act="open" data-id="${escapeAttr(m.id)}">
          <span class="memo-title-text">${escapeHtml(m.title || "(제목 없음)")}</span>
        </span>
        <span class="memo-status-col">${badge}</span>
        <span class="memo-progress-col">${progBtn}</span>
      </div>`;
    });
  }

  const warn = errMsg
    ? `<div class="memo-warn">⚠ 서버 연결 실패 — 마지막으로 본 내용(캐시)을 표시합니다. 새 글·수정은 저장되지 않습니다. (${escapeHtml(errMsg)})</div>`
    : "";

  $main.innerHTML = `
    <div class="memo-toolbar">
      <div class="page-title">Memo <span class="crumb">/ 개발 아이디어 보드</span></div>
      <div class="memo-actions">
        <button class="memo-btn" id="memo-new">＋ 글쓰기</button>
        <button class="memo-btn ghost" id="memo-export">내보내기</button>
      </div>
    </div>
    ${warn}
    <div class="memo-meta">전체 ${memos.length}건 · 미해결 ${openCount}건</div>
    <div class="memo-list">
      <div class="memo-row head">
        <span class="num">#</span>
        <span class="memo-date">날짜</span>
        <span class="memo-title-col">제목</span>
        <span class="memo-status-col">상태</span>
        <span class="memo-progress-col">진행여부</span>
      </div>
      ${rows}
    </div>
    <div class="amount-footnote">
      메모는 Cloudflare KV 서버에 저장되어 모든 기기에서 공유됩니다 · “내보내기”로 JSON 백업 가능.
    </div>`;

  document.getElementById("memo-new").addEventListener("click", () => openMemoEditor(null));
  document.getElementById("memo-export").addEventListener("click", exportMemos);
  $main.querySelectorAll('[data-act="toggle"]').forEach(el => {
    el.addEventListener("click", () => toggleMemoStatus(el.dataset.id));
  });
  $main.querySelectorAll('[data-act="progress"]').forEach(el => {
    el.addEventListener("click", () => toggleMemoProgress(el.dataset.id));
  });
  $main.querySelectorAll('[data-act="open"]').forEach(el => {
    el.addEventListener("click", () => openMemoDetail(el.dataset.id));
  });
}

async function toggleMemoStatus(id) {
  const m = memoCache.find(x => x.id === id);
  if (!m) return;
  const next = m.status === "done" ? "open" : "done";
  try {
    await apiUpdateMemo(id, { status: next });
    await renderMemo();
  } catch (err) {
    alert("상태 변경 실패: " + err.message);
  }
}

async function toggleMemoProgress(id) {
  const m = memoCache.find(x => x.id === id);
  if (!m) return;
  const next = m.progress === "active" ? "idle" : "active";
  try {
    await apiUpdateMemo(id, { progress: next });
    await renderMemo();
  } catch (err) {
    alert("진행여부 변경 실패: " + err.message);
  }
}

async function deleteMemo(id) {
  if (!confirm("이 메모를 삭제할까요? 되돌릴 수 없습니다.")) return;
  try {
    await apiDeleteMemo(id);
    closeMemoModal();
    await renderMemo();
  } catch (err) {
    alert("삭제 실패: " + err.message);
  }
}

function exportMemos() {
  const data = JSON.stringify(memoCache, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = fmtMemoDate(new Date().toISOString());
  a.href = url;
  a.download = `finvisual-memos-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ===== 모달 (공용) =====
function openMemoModal(innerHtml) {
  closeMemoModal();
  const overlay = document.createElement("div");
  overlay.className = "memo-modal-overlay";
  overlay.id = "memo-modal-overlay";
  overlay.innerHTML = `<div class="memo-modal" role="dialog" aria-modal="true">${innerHtml}</div>`;
  document.body.appendChild(overlay);
  // 바깥 클릭 → 닫기
  overlay.addEventListener("mousedown", e => { if (e.target === overlay) closeMemoModal(); });
  // ESC → 닫기
  document.addEventListener("keydown", memoEscHandler);
  return overlay;
}
function memoEscHandler(e) { if (e.key === "Escape") closeMemoModal(); }
function closeMemoModal() {
  const el = document.getElementById("memo-modal-overlay");
  if (el) el.remove();
  document.removeEventListener("keydown", memoEscHandler);
}

// ===== 상세 보기 =====
function openMemoDetail(id) {
  const m = memoCache.find(x => x.id === id);
  if (!m) return;
  const done = m.status === "done";
  const overlay = openMemoModal(`
    <div class="memo-modal-head">
      <span class="memo-status ${done ? "done" : "open"}">${done ? "해결" : "미해결"}</span>
      <button class="memo-x" id="memo-close" aria-label="닫기">✕</button>
    </div>
    <h3 class="memo-modal-title">${escapeHtml(m.title || "(제목 없음)")}</h3>
    <div class="memo-modal-date">${fmtMemoDate(m.date)}</div>
    <div class="memo-modal-body">${escapeHtml(m.body || "").replace(/\n/g, "<br>") || '<span class="memo-muted">(본문 없음)</span>'}</div>
    <div class="memo-modal-footer">
      <button class="memo-btn ghost" id="memo-toggle">${done ? "미해결로" : "해결로"}</button>
      <button class="memo-btn ghost" id="memo-edit">수정</button>
      <button class="memo-btn danger" id="memo-delete">삭제</button>
    </div>`);
  overlay.querySelector("#memo-close").addEventListener("click", closeMemoModal);
  overlay.querySelector("#memo-toggle").addEventListener("click", () => { toggleMemoStatus(id); closeMemoModal(); });
  overlay.querySelector("#memo-edit").addEventListener("click", () => openMemoEditor(id));
  overlay.querySelector("#memo-delete").addEventListener("click", () => deleteMemo(id));
}

// ===== 글쓰기 / 수정 =====
function openMemoEditor(id) {
  const editing = id ? memoCache.find(x => x.id === id) : null;
  const overlay = openMemoModal(`
    <div class="memo-modal-head">
      <span class="memo-modal-kicker">${editing ? "메모 수정" : "새 메모"}</span>
      <button class="memo-x" id="memo-close" aria-label="닫기">✕</button>
    </div>
    <label class="memo-field">
      <span class="memo-label">제목</span>
      <input type="text" id="memo-title-input" class="memo-input" maxlength="120"
             placeholder="아이디어 제목" value="${editing ? escapeAttr(editing.title) : ""}">
    </label>
    <label class="memo-field">
      <span class="memo-label">본문</span>
      <textarea id="memo-body-input" class="memo-textarea" rows="8"
                placeholder="자세한 내용, 참고 링크, 구현 메모 등">${editing ? escapeHtml(editing.body) : ""}</textarea>
    </label>
    <div class="memo-modal-footer">
      <button class="memo-btn ghost" id="memo-cancel">취소</button>
      <button class="memo-btn" id="memo-save">저장</button>
    </div>`);

  const titleEl = overlay.querySelector("#memo-title-input");
  titleEl.focus();
  overlay.querySelector("#memo-close").addEventListener("click", closeMemoModal);
  overlay.querySelector("#memo-cancel").addEventListener("click", closeMemoModal);
  const saveBtn = overlay.querySelector("#memo-save");
  saveBtn.addEventListener("click", async () => {
    const title = titleEl.value.trim();
    const body = overlay.querySelector("#memo-body-input").value.trim();
    if (!title && !body) { closeMemoModal(); return; }
    saveBtn.disabled = true;
    saveBtn.textContent = "저장 중...";
    try {
      if (editing) await apiUpdateMemo(id, { title, body });
      else         await apiCreateMemo(title, body);
      closeMemoModal();
      await renderMemo();
    } catch (err) {
      saveBtn.disabled = false;
      saveBtn.textContent = "저장";
      alert("저장 실패: " + err.message);
    }
  });
}

// ============== Router ==============
const $gnb = document.getElementById("gnb");

function closeDropdown() {
  // CSS hover와 충돌하지 않게 강제 닫기 클래스 사용
  // 마우스가 gnb 영역을 벗어나면 자동 해제
  if ($gnb) $gnb.classList.add("force-close");
}

if ($gnb) {
  $gnb.addEventListener("mouseleave", () => {
    $gnb.classList.remove("force-close");
  });
}

function navigate(pageId, opts = {}) {
  // opts.replace = true → pushState 대신 replaceState (히스토리 누적 안 함)
  // opts.fromPopState = true → popstate 이벤트로 호출됨 (URL 갱신 스킵)
  currentPage = pageId;
  closeDropdown();

  // top-nav active
  $navBtns.forEach(b => b.classList.remove("active"));
  const meta = pageOf(pageId);
  if (meta) {
    document.querySelector(`.nav-btn[data-tab="${meta.tab}"]`).classList.add("active");
    renderSidebar(meta.tab);
  } else {
    renderSidebar(null);
  }

  // render main
  const renderers = {
    "home": renderHome,
    "market-cap": renderMarketCap,
    "market-amount": renderMarketAmount,
    "market-pef": renderPrivateEquity,
    "market-listing": renderListing,
    "market-newreg": renderNewreg,
    "market-revenue":    renderMarketRevenue,
    "market-fin-status": renderFinancialStatus,
    "val-trading": renderValTrading,
    "val-income":  renderValIncome,
    "val-rcps": () => renderMezzanine("rcps"),
    "val-bw":   () => renderMezzanine("bw"),
    "val-cb":   () => renderMezzanine("cb"),
    "macro-prime":     () => renderMacroChart("prime"),
    "macro-bond":      () => renderMacroBond(),
    "macro-inflation": () => renderMacroGdpCpi(),
    "macro-unemp":     () => renderMacroUnemp(),
    "news-thebell": () => renderNews("thebell"),
    "news-naver":   () => renderNews("naver"),
    "memo-board":   renderMemo,
  };
  (renderers[pageId] || renderHome)();
  $main.scrollTop = 0;

  // URL 갱신 (popstate에서 호출된 경우 제외)
  if (!opts.fromPopState) {
    const url = urlForPage(pageId);
    if (location.pathname !== url) {
      if (opts.replace) history.replaceState({ pageId }, "", url);
      else              history.pushState({ pageId }, "", url);
    }
  }

  // 브라우저 탭 타이틀
  document.title = PAGE_TITLES[pageId] || "FinVisual";
}

// 브라우저 뒤로/앞으로 버튼
window.addEventListener("popstate", e => {
  const pageId = (e.state && e.state.pageId) || pageForUrl(location.pathname);
  navigate(pageId, { fromPopState: true });
});

// ============== Mega Dropdown (CSS-driven) ==============
// 열림/닫힘은 CSS .gnb:hover가 처리. JS는 컨텐츠 빌드 + 클릭 네비게이션만 담당.

function buildMegaDropdown() {
  let html = `<div class="mega-spacer"></div>`;
  for (const tabKey of Object.keys(NAV)) {
    const tab = NAV[tabKey];
    html += `<div class="mega-col">`;
    for (const g of tab.groups) {
      html += `<h4>${g.name}</h4>`;
      for (const it of g.items) {
        html += `<a data-page="${it.id}">${it.label}</a>`;
      }
    }
    html += `</div>`;
  }
  $dropdown.innerHTML = html;
  $dropdown.querySelectorAll("a[data-page]").forEach(el => {
    el.addEventListener("click", () => {
      navigate(el.dataset.page);
      // 클릭 후 hover 해제 효과 — 강제 blur로 자연스럽게 닫힘
      document.activeElement && document.activeElement.blur();
    });
  });
}

// 상단 버튼 클릭 → 해당 분류의 첫 페이지로 이동
$navBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    navigate(NAV[tab].landing || NAV[tab].groups[0].items[0].id);
  });
});

// 초기 빌드
buildMegaDropdown();

// 로고 클릭 → 홈
document.querySelector(".logo").addEventListener("click", () => navigate("home"));
document.querySelector(".logo").style.cursor = "pointer";

// ============== Init: URL 기반 진입 ==============
const initialPage = pageForUrl(location.pathname);
navigate(initialPage, { replace: true });   // 초기 진입은 히스토리 누적 안 함
