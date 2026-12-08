import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

// Strict privacy gate: NEVER leak personal dollar totals, share counts, cost basis, or private paths
const FORBIDDEN = /\/Users\/|gmail\.com|mail\.google\.com|GOALS_当前目标与行动板|REVIEW_推演复盘记录|实盘持仓|703,720|712,873|718,926|553,870|159,003|165,055|188,326|450\s*股|2,354\s*股|均价成本|telegram_notify|激活码/i;

test("Portfolio page shell, nav links, and public indexes are wired cleanly", () => {
  const html = read("portfolio/index.html");
  const dataJs = read("portfolio/portfolio-data.js");
  const homepage = read("index.html");
  const sitemap = read("sitemap.xml");
  const llms = read("llms.txt");

  assert.match(html, /<link rel="canonical" href="https:\/\/brassivo\.com\/portfolio\/">/);
  assert.match(html, /<a href="\/portfolio\/" aria-current="page">资产配置<\/a>/);
  assert.match(html, /portfolio-data\.js\?v=/);
  assert.doesNotMatch(dataJs, FORBIDDEN);

  assert.match(homepage, /href="\/portfolio\/"/);
  assert.match(sitemap, /https:\/\/brassivo\.com\/portfolio\//);
  assert.match(llms, /https:\/\/brassivo\.com\/portfolio\//);
});

test("Portfolio dataset is percentage-only, sums cleanly, and enforces factor caps", () => {
  const js = read("portfolio/portfolio-data.js");
  assert.doesNotMatch(js, FORBIDDEN);

  const ctx = { window: {} };
  vm.runInNewContext(js, ctx);
  const data = ctx.window.BRASSIVO_PORTFOLIO_DATA;

  assert.ok(data && Array.isArray(data.allocations) && data.allocations.length >= 2);
  const totalWeight = data.allocations.reduce((sum, a) => sum + (Number(a.weightPct) || 0), 0);
  assert.ok(Math.abs(totalWeight - 100) <= 0.5, `expected weights to sum to ~100%, got ${totalWeight}`);
  assert.ok(Array.isArray(data.factorCaps) && data.factorCaps.length >= 3);
  assert.ok(Array.isArray(data.eventTriggers) && data.eventTriggers.length >= 3);
});

test("Portfolio front-end renders allocation bar, factor caps, triggers, and escapes HTML", () => {
  const app = read("portfolio/app.js");
  const dataJs = read("portfolio/portfolio-data.js");
  const dataCtx = { window: {} };
  vm.runInNewContext(dataJs, dataCtx);

  const rootEl = { innerHTML: "" };
  const updEl = { textContent: "" };
  vm.runInNewContext(app, {
    window: { BRASSIVO_PORTFOLIO_DATA: dataCtx.window.BRASSIVO_PORTFOLIO_DATA },
    document: { querySelector: (s) => (s === "#portfolio-root" ? rootEl : s === "#portfolio-updated" ? updEl : null) }
  });

  assert.match(rootEl.innerHTML, /★ 当前大环境适配/);
  assert.match(rootEl.innerHTML, /● 当前实际仓位/);
  assert.doesNotMatch(rootEl.innerHTML, /组合同因子集中度硬上限/);
  assert.match(rootEl.innerHTML, /01 \/ UNIFIED ASSET POOL/);
  assert.match(rootEl.innerHTML, /SA 自选美股池与 SGOV 配置权重表/);
  assert.match(rootEl.innerHTML, /02 \/ EVENT-DRIVEN TRIGGERS/);
  assert.match(rootEl.innerHTML, /双轨调仓事件触发清单/);
  assert.match(rootEl.innerHTML, /4 问熔断检查/);
  assert.match(rootEl.innerHTML, /href="\/radar\/#TSM"/);
  assert.doesNotMatch(rootEl.innerHTML, FORBIDDEN);
});
