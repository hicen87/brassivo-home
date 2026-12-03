import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

const FORBIDDEN = /(?<!images)\/Users\/|gmail\.com|mail\.google\.com|@news\.bloomberg\.com|GOALS_当前目标与行动板|REVIEW_推演复盘记录|实盘持仓|实盘\s*\d+(?:\.\d+)?%|telegram_notify|激活码/i;

test("Interest Analysis 2.0 dataset is public-safe and covers Asia Morning and Markets Daily", () => {
  const js = read("media/interest-analysis-data.js");
  assert.doesNotMatch(js, FORBIDDEN);

  const ctx = { window: {} };
  vm.runInNewContext(js, ctx);
  const data = ctx.window.BRASSIVO_INTEREST_ANALYSIS;
  assert.ok(data && Array.isArray(data.entries) && data.entries.length >= 2);

  const editions = new Set(data.entries.map((e) => e.edition));
  assert.ok(editions.has("asia_morning"), "expected asia_morning edition");
  assert.ok(editions.has("markets_daily"), "expected markets_daily edition");

  for (const entry of data.entries) {
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(typeof entry.bdmScore, "number");
    assert.ok(entry.bdmMatrix.rows.length >= 4, `${entry.id} should have BDM matrix rows`);
    assert.equal(entry.tetlock.scenarios.length, 3, `${entry.id} should have 3 Tetlock scenarios`);
    if (entry.chartWebp) {
      assert.ok(fs.existsSync(path.join(root, "media", entry.chartWebp)), `missing chart ${entry.chartWebp}`);
    }
  }
});

test("Interest Analysis 2.0 front-end renders four modules and escapes HTML", () => {
  const script = read("media/interest-analysis.js");
  const html = read("media/index.html");
  assert.match(html, /id="interest-analysis"/);
  assert.match(html, /interest-analysis-data\.js\?v=/);
  assert.match(html, /interest-analysis\.js\?v=/);

  const target = {
    innerHTML: "",
    hidden: false,
    querySelectorAll: () => [],
    querySelector: () => null
  };
  const fakeData = {
    updatedAt: "2026-11-28 13:30 CST",
    entries: [{
      id: "2026-11-27-asia_morning",
      date: "2026-11-27",
      edition: "asia_morning",
      editionLabel: "亚洲早报",
      scheduleLabel: "工作日 06:05 CST",
      title: "<script>alert(1)</script>早报测试",
      snapshot: "快照",
      bdmScore: 38.9,
      bdmSummary: "摩擦共存",
      validationWindow: "至 2027-01",
      highlights: ["要点一"],
      schelling: [{ label: "信号", text: "测试" }],
      bdmMatrix: { scale: "0-100", rows: [{ actor: "A", stance: "50", weight: "20", notes: "ok" }] },
      putnam: [{ label: "国际", text: "双层博弈" }],
      tetlock: { baseRate: "55%", scenarios: [{ kind: "base", label: "基准情景", prob: 55, headline: "震荡", detail: "详情" }] },
      chartWebp: "charts/asia_morning_2026-11-27.webp"
    }]
  };
  vm.runInNewContext(script, {
    window: { BRASSIVO_INTEREST_ANALYSIS: fakeData },
    document: { querySelector: (s) => (s === "#interest-analysis" ? target : null) }
  });
  assert.match(target.innerHTML, /谢林信号真伪过滤/);
  assert.match(target.innerHTML, /BDM 权力加权博弈矩阵/);
  assert.match(target.innerHTML, /帕特南双层博弈/);
  assert.match(target.innerHTML, /泰特洛克基准率与三情景概率/);
  assert.match(target.innerHTML, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(target.innerHTML, /<script>alert/);
});

test("Core Radar dataset is public-safe and dynamically synced from SA Watchlist", () => {
  const js = read("radar/radar-data.js");
  assert.doesNotMatch(js, FORBIDDEN);

  const ctx = { window: {} };
  vm.runInNewContext(js, ctx);
  const data = ctx.window.BRASSIVO_RADAR_DATA;
  assert.ok(data && Array.isArray(data.weeks) && data.weeks.length >= 1);
  assert.ok(Array.isArray(data.activeWatchlist) && data.activeWatchlist.length >= 1, "expected dynamic activeWatchlist from SA");

  const latest = data.weeks[0];
  assert.ok(latest.stocks.length >= 1, "latest week must contain at least 1 active equity");
  const activeSet = new Set(data.activeWatchlist);
  for (const s of latest.stocks) {
    assert.ok(activeSet.has(s.ticker), `ticker ${s.ticker} should belong to activeWatchlist`);
  }
  for (let i = 1; i < latest.stocks.length; i++) {
    const prev = latest.stocks[i - 1];
    const curr = latest.stocks[i];
    if ((prev.market || "US") === (curr.market || "US")) {
      assert.ok(prev.fourDimScore >= curr.fourDimScore, "stocks within same market must be sorted by fourDimScore desc");
    }
  }
  for (const s of latest.stocks) {
    assert.notEqual(s.pe, "—", `${s.ticker} should have parsed PE/PB`);
    assert.equal(s.strikeZones.length, 3, `${s.ticker} should have 3 strike zones`);
    assert.equal(s.fourDimBreakdown.length, 4, `${s.ticker} should have 4-dim breakdown`);
    assert.ok(s.bdmPlayers.length >= 4, `${s.ticker} should have BDM players`);
    if (s.ticker === "NVDA" || s.ticker === "TSLA") {
      assert.match(s.currentZone, /门禁熔断/, `${s.ticker} must display double-gate circuit breaker, never buyable zone`);
    }
    if (s.overboughtWarning) {
      assert.match(s.overboughtWarning, /超买/, `${s.ticker} overbought warning must state 超买 explicitly`);
    }
  }
});

test("Core US Radar page renders ranking table, overbought alert, and homepage links", () => {
  const html = read("radar/index.html");
  const app = read("radar/app.js");
  const dataJs = read("radar/radar-data.js");
  const homepage = read("index.html");
  const sitemap = read("sitemap.xml");
  const llms = read("llms.txt");

  assert.match(html, /canonical" href="https:\/\/brassivo\.com\/radar\/"/);
  assert.match(html, /radar-data\.js\?v=/);
  assert.match(homepage, /href="\/radar\/"/);
  assert.match(sitemap, /https:\/\/brassivo\.com\/radar\//);
  assert.match(llms, /https:\/\/brassivo\.com\/radar\//);

  const dataCtx = { window: {} };
  vm.runInNewContext(dataJs, dataCtx);
  const obStock = (dataCtx.window.BRASSIVO_RADAR_DATA.weeks[0]?.stocks || []).find((s) => s.overboughtWarning);
  const hashTk = obStock ? `#${obStock.ticker}` : "#AAPL";
  const rootEl = { innerHTML: "", querySelector: () => null, querySelectorAll: () => [] };
  const dateEl = { textContent: "" };
  vm.runInNewContext(app, {
    window: { BRASSIVO_RADAR_DATA: dataCtx.window.BRASSIVO_RADAR_DATA, location: { hash: hashTk }, history: {} },
    document: { querySelector: (s) => (s === "#radar-root" ? rootEl : s === "#radar-date" ? dateEl : null) }
  });
  assert.match(rootEl.innerHTML, /综合投资价值排序表/);
  assert.match(rootEl.innerHTML, /EPS 边际（只读）/);
  if (obStock) {
    assert.match(rootEl.innerHTML, /overbought-banner/);
  }
  assert.match(rootEl.innerHTML, /三档击球区/);
  assert.match(dateEl.textContent, /^\d{4}-\d{2}-\d{2}$/);
});

test("Core US Radar hydrates read-only EPS badges and detail strip without altering ranking", async () => {
  const app = read("radar/app.js");
  const dataJs = read("radar/radar-data.js");
  const dataCtx = { window: {} };
  vm.runInNewContext(dataJs, dataCtx);

  const rootEl = { innerHTML: "", querySelector: () => null, querySelectorAll: () => [] };
  const dateEl = { textContent: "" };
  const firstUsTicker =
    (dataCtx.window.BRASSIVO_RADAR_DATA.weeks[0].stocks.find((s) => s.market === "US" && s.ticker !== "GOOG") || { ticker: "MSFT" }).ticker;
  const mockEps = {
    asOf: "2026-11-27",
    stocks: [
      { symbol: firstUsTicker, market: "US", score: { total: 27.1, rank: 6 }, estimateRevisionTrend: ["+0.87%", "-9.03%", "-6.42%", "-1.90%"] },
      { symbol: "GOOGL", market: "US", score: { total: 45.9, rank: 4 }, estimateRevisionTrend: ["-2.49%", "+1.85%", "-3.61%", "+1.50%"] },
      { symbol: "000333.SZ", market: "A", score: { total: 41.0, rank: 3 }, estimateRevisionTrend: ["+0.50%", "+1.10%"] },
      { symbol: "600036.SS", market: "A", score: { total: 44.6, rank: 1 }, estimateRevisionTrend: ["+0.20%", "+0.40%"] },
      { symbol: "600900.SS", market: "A", score: { total: 42.6, rank: 2 }, estimateRevisionTrend: ["+0.10%", "+0.30%"] },
      { symbol: "TCEHY", market: "HK", score: { total: 27.0, rank: 1 }, estimateRevisionTrend: ["-1.20%", "-0.80%"] }
    ]
  };
  vm.runInNewContext(app, {
    window: {
      BRASSIVO_RADAR_DATA: dataCtx.window.BRASSIVO_RADAR_DATA,
      location: { hash: `#${firstUsTicker}` },
      history: {},
      fetch: async () => ({ ok: true, json: async () => mockEps })
    },
    document: { querySelector: (s) => (s === "#radar-root" ? rootEl : s === "#radar-date" ? dateEl : null) }
  });
  await new Promise((r) => setTimeout(r, 10));
  assert.match(rootEl.innerHTML, /EPS 27\.1 ↓/);
  assert.match(rootEl.innerHTML, /EPS 45\.9 →/);
  assert.match(rootEl.innerHTML, /EPS 41\.0 ↓/);
  assert.match(rootEl.innerHTML, /EPS 44\.6 ↓/);
  assert.match(rootEl.innerHTML, /EPS 42\.6 ↓/);
  assert.match(rootEl.innerHTML, /EPS 27\.0 ↓/);
  assert.match(rootEl.innerHTML, /A股 #1/);
  assert.match(rootEl.innerHTML, /港股 #1/);
  assert.match(rootEl.innerHTML, /eps-readonly-strip/);
  assert.match(rootEl.innerHTML, /Q1 \+0\.87%/);
});

test("Core Radar renders separate independent ranking tables for US and China (A-shares + HK) without mixing", () => {
  const app = read("radar/app.js");
  const rootEl = { innerHTML: "", querySelector: () => null, querySelectorAll: () => [] };
  const dateEl = { textContent: "" };
  const multiMarketData = {
    updatedAt: "2026-11-29 17:27 CST",
    latestDate: "2026-11-29",
    weeks: [{
      date: "2026-11-29",
      benchmark10Y: "4.45%",
      stockCount: 4,
      stocks: [
        { ticker: "MSFT", name: "微软 · Microsoft", market: "US", rank: 1, tier: "第一梯队", price: "$492.85", pe: "25.7x", roic: "28.4%", fourDimScore: 71.1, fourDimVerdict: "看多", bdmScore: 60.0, bdmVerdict: "偏多", currentZone: "合理分批配置区" },
        { ticker: "SHE:000333", name: "美的集团 · Midea", market: "CN", rank: 1, tier: "第一梯队", price: "¥92.99", pe: "14.8x", roic: "19.1%", fourDimScore: 72.5, fourDimVerdict: "看多", bdmScore: 58.0, bdmVerdict: "偏多", currentZone: "高性价比击球区" },
        { ticker: "HKG:0700", name: "腾讯控股 · Tencent", market: "CN", rank: 2, tier: "第一梯队", price: "HK$352.00", pe: "11.7x", roic: "16.5%", fourDimScore: 70.0, fourDimVerdict: "看多", bdmScore: 57.0, bdmVerdict: "偏多", currentZone: "高性价比击球区" },
        { ticker: "SHA:600036", name: "招商银行 · CMB", market: "CN", rank: 3, tier: "第二梯队", price: "¥42.58", pe: "7.3x", roic: "15.2%", fourDimScore: 66.0, fourDimVerdict: "看多", bdmScore: 54.0, bdmVerdict: "偏多", currentZone: "高性价比击球区" }
      ]
    }]
  };
  vm.runInNewContext(app, {
    window: { BRASSIVO_RADAR_DATA: multiMarketData, location: { hash: "" }, history: {} },
    document: { querySelector: (s) => (s === "#radar-root" ? rootEl : s === "#radar-date" ? dateEl : null) }
  });
  assert.match(rootEl.innerHTML, /data-market="US"/);
  assert.match(rootEl.innerHTML, /data-market="CN"/);
  assert.doesNotMatch(rootEl.innerHTML, /data-market="HK"/);
  assert.match(rootEl.innerHTML, /美股综合投资价值排序表（1 只）/);
  assert.match(rootEl.innerHTML, /中国市场（A 股 \/ 港股）综合投资价值排序表（3 只）/);
  const [usSection, cnSection] = rootEl.innerHTML.split('data-market="CN"');
  assert.match(usSection, /data-ticker="MSFT"/);
  assert.doesNotMatch(usSection, /data-ticker="SHE:000333"/);
  assert.doesNotMatch(usSection, /data-ticker="HKG:0700"/);
  assert.match(cnSection, /data-ticker="SHE:000333"/);
  assert.match(cnSection, /data-ticker="HKG:0700"/);
  assert.match(cnSection, /data-ticker="SHA:600036"/);
});
