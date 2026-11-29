import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

const FORBIDDEN = /\/Users\/|gmail\.com|mail\.google\.com|激活码|洪灏|Hong Hao|3111791437/i;

test("events page shell, navigation, and public indexes are wired cleanly", () => {
  const html = read("events/index.html");
  const dataJs = read("events/events-data.js");
  const homepage = read("index.html");
  const sitemap = read("sitemap.xml");
  const llms = read("llms.txt");

  assert.match(html, /<link rel="canonical" href="https:\/\/brassivo\.com\/events\/">/);
  assert.match(html, /<h1 id="page-title">独立事件分析<\/h1>/);
  assert.match(html, /<a href="\/events\/" aria-current="page">独立事件分析<\/a>/);
  assert.doesNotMatch(html, /href="[^"]*\/macro\/"|宏观观点/);
  assert.doesNotMatch(dataJs, FORBIDDEN);

  assert.match(homepage, /href="\/events\/"/);
  assert.match(homepage, /独立事件分析/);
  assert.match(sitemap, /https:\/\/brassivo\.com\/events\//);
  assert.match(llms, /https:\/\/brassivo\.com\/events\//);
});

test("events ledger renders empty state cleanly when no entries exist yet", () => {
  const app = read("events/app.js");
  const rootEl = { innerHTML: "", querySelector: () => null, querySelectorAll: () => [] };
  const dateEl = { textContent: "" };

  vm.runInNewContext(app, {
    window: {
      BRASSIVO_EVENTS_LEDGER: { updatedAt: "2026-11-29", latestDate: "2026-11-29", entries: [] },
      location: { hash: "" },
      history: {}
    },
    document: { querySelector: (s) => (s === "#events-ledger" ? rootEl : s === "#events-latest-date" ? dateEl : null) }
  });

  assert.equal(dateEl.textContent, "2026-11-29");
  assert.match(rootEl.innerHTML, /台账已就绪/);
  assert.match(rootEl.innerHTML, /利益分析法 2\.0/);
  assert.match(rootEl.innerHTML, /商业模式拆解/);
});

test("events ledger renders both interest-analysis and business-model entries and escapes HTML", () => {
  const app = read("events/app.js");
  const rootEl = { innerHTML: "", querySelector: () => null, querySelectorAll: () => [] };
  const dateEl = { textContent: "" };

  const sampleData = {
    updatedAt: "2026-11-29",
    latestDate: "2026-11-29",
    entries: [
      {
        id: "20261129-evt-1",
        date: "2026-11-29",
        category: "interest",
        status: "tracking",
        title: "<script>alert(1)</script>某专项新闻博弈推演",
        verdict: "核心结论：短期摩擦可控，基准情景占优。",
        source: "Bloomberg",
        sourceUrl: "https://example.com/news",
        validationWindow: "至 2027-02",
        falsification: "若关键政策直接落地则推翻基准判断。",
        context: "背景摘要内容。",
        tags: ["地缘", "政策"],
        bdmScore: 62.5,
        bdmSummary: "博弈均衡偏正向。",
        schelling: [{ label: "真实信号", text: "已付出不可逆成本。" }],
        bdmMatrix: { scale: "0-100", rows: [{ actor: "甲方", stance: "70", weight: "40", notes: "推进合作" }] },
        putnam: [{ label: "内政约束", text: "选民与产业界压力并存。" }],
        tetlock: {
          baseRate: "60%",
          scenarios: [
            { kind: "base", label: "基准情景", prob: 55, headline: "温和妥协", detail: "分阶段兑现。" },
            { kind: "bull", label: "乐观情景", prob: 25, headline: "超预期落地", detail: "快速达成框架。" },
            { kind: "bear", label: "悲观情景", prob: 20, headline: "谈判破裂", detail: "重新升级。" }
          ]
        },
        review: { date: "2026-12-15", outcome: "阶段吻合", notes: "实际进展落入基准情景。" }
      },
      {
        id: "20261129-biz-1",
        date: "2026-11-29",
        category: "business",
        status: "archived",
        title: "某 AI 创业公司商业模式拆解",
        verdict: "高毛利工作流切入，但获客依赖大客户直销。",
        source: "公开访谈",
        tags: ["创业", "SaaS"],
        sections: [
          {
            code: "PART 01",
            title: "收入引擎与单位经济",
            items: [{ label: "客单价", text: "年费订阅 + 用量阶梯" }],
            table: { headers: ["指标", "拆解"], rows: [["LTV/CAC", "> 3x"]] }
          }
        ]
      }
    ]
  };

  vm.runInNewContext(app, {
    window: {
      BRASSIVO_EVENTS_LEDGER: sampleData,
      location: { hash: "#20261129-evt-1" },
      history: {}
    },
    document: { querySelector: (s) => (s === "#events-ledger" ? rootEl : s === "#events-latest-date" ? dateEl : null) }
  });

  assert.match(rootEl.innerHTML, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(rootEl.innerHTML, /<script>alert/);
  assert.match(rootEl.innerHTML, /谢林信号真伪过滤/);
  assert.match(rootEl.innerHTML, /BDM 权力加权博弈矩阵/);
  assert.match(rootEl.innerHTML, /帕特南双层博弈/);
  assert.match(rootEl.innerHTML, /泰特洛克基准率与三情景概率/);
  assert.match(rootEl.innerHTML, /事后复盘/);
  assert.match(rootEl.innerHTML, /某 AI 创业公司商业模式拆解/);
  assert.match(rootEl.innerHTML, /收入引擎与单位经济/);
  assert.match(rootEl.innerHTML, /LTV\/CAC/);
});
