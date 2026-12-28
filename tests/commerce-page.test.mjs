import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

test("commerce page shell, homepage header link, and public indexes are wired cleanly", () => {
  const html = read("commerce/index.html");
  assert.match(html, /<link rel="canonical" href="https:\/\/brassivo\.com\/commerce\/">/);
  assert.match(html, /id="commerce-root"/);

  const homepage = read("index.html");
  const header = homepage.match(/<header>[\s\S]*?<\/header>/)?.[0] || "";
  assert.match(header, /href="\/commerce\/"/, "homepage header must link to /commerce/");
  assert.doesNotMatch(header, /href="\/game\/"/, "homepage header must not render /game/ button");
  assert.doesNotMatch(homepage, /<a class="card" href="\/commerce\/">/, "homepage must not render /commerce/ as a primary card");

  for (const page of [
    "commerce/index.html",
    "media/index.html",
    "events/index.html",
    "eps/index.html",
    "radar/index.html",
    "portfolio/index.html",
    "futures/index.html",
  ]) {
    const nav = read(page).match(/<nav class="research-nav"[\s\S]*?<\/nav>/)?.[0] || "";
    assert.doesNotMatch(nav, /\/commerce\//, `${page} top nav must not link to /commerce/`);
  }
  assert.match(read("sitemap.xml"), /https:\/\/brassivo\.com\/commerce\//);
  assert.match(read("llms.txt"), /https:\/\/brassivo\.com\/commerce\//);
});

test("commerce dataset is 100% privacy-sanitized and ordered P1..P5", () => {
  const code = read("commerce/commerce-data.js");
  const forbidden = [/qogrisun/i, /15\.96/, /45,?764/, /领星/, /cenhao87/i, /support@qogrisun/i];
  for (const re of forbidden) {
    assert.equal(re.test(code), false, `Privacy leak matched ${re}`);
  }
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  const data = ctx.window.BRASSIVO_COMMERCE_DATA;
  assert.ok(data && Array.isArray(data.stages));
  assert.equal(data.stages.length, 5);
  assert.deepEqual(
    Array.from(data.stages.map((s) => s.id)),
    ["p1", "p2", "p3", "p4", "p5"]
  );
  const totalTasks = data.stages.reduce((n, s) => n + s.tasks.length, 0);
  assert.ok(totalTasks >= 20, `Expected at least 20 concrete tasks, got ${totalTasks}`);
  assert.ok(Array.isArray(data.industryCoordinates) && data.industryCoordinates.length === 4);
  assert.equal(data.neverList.length, 4);
});

test("commerce app renders stages, checklists, progress bar, and escapes HTML", () => {
  const dataCode = read("commerce/commerce-data.js");
  const appCode = read("commerce/app.js");
  const rootEl = {
    innerHTML: "",
    listeners: {},
    addEventListener(type, fn) {
      this.listeners[type] = fn;
    },
  };
  const dateEl = { textContent: "" };
  const store = new Map();
  const ctx = {
    window: {
      localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
      },
    },
    document: {
      querySelector(sel) {
        if (sel === "#commerce-root") return rootEl;
        if (sel === "#commerce-updated-at") return dateEl;
        return null;
      },
    },
  };
  vm.runInNewContext(dataCode, ctx);
  // Inject XSS probe into one task title to verify escaping
  ctx.window.BRASSIVO_COMMERCE_DATA.stages[0].tasks[0].title += ' <img src=x onerror=alert(1)>';
  vm.runInNewContext(appCode, ctx);

  assert.equal(dateEl.textContent, "2026-12-13");
  assert.match(rootEl.innerHTML, /coord-grid/);
  assert.match(rootEl.innerHTML, /301 关税/);
  assert.match(rootEl.innerHTML, /Delta \/ Kohler/);
  assert.match(rootEl.innerHTML, /P1 · 最高优先/);
  assert.match(rootEl.innerHTML, /P5 · 长期定价权/);
  assert.match(rootEl.innerHTML, /实体出海不为清单/);
  assert.doesNotMatch(rootEl.innerHTML, /<img src=x onerror=alert\(1\)>/);
  assert.match(rootEl.innerHTML, /&lt;img src=x onerror=alert\(1\)&gt;/);
});
