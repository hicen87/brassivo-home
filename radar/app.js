(() => {
  const root = document.querySelector("#radar-root");
  const dateEl = document.querySelector("#radar-date");
  if (!root) return;

  const dataset = window.BRASSIVO_RADAR_DATA;
  if (!dataset || !Array.isArray(dataset.weeks) || !dataset.weeks.length) {
    root.innerHTML = `<p class="unavailable">暂无已发布的自选股研究周度快照。</p>`;
    return;
  }

  const EPS_API_URL = "https://api.brassivo.com/eps/data";
  const EPS_ALIASES = {
    GOOG: "GOOGL",
    "HKG:0700": "TCEHY",
    "SHE:000333": "000333.SZ",
    "SHA:600036": "600036.SS",
    "SHA:600900": "600900.SS"
  };
  const EPS_MARKET_LABELS = { US: "美股", A: "A股", HK: "港股" };
  const PERIOD_LABELS = ["Q1", "Q2", "FY1", "FY2"];

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const weeks = dataset.weeks;
  const initialHash = (window.location?.hash || "").replace(/^#/, "").toUpperCase();
  const state = {
    weekIndex: 0,
    selectedTicker: initialHash || weeks[0].stocks[0]?.ticker || "",
    epsAsOf: "",
    epsBySymbol: new Map(),
    epsLoaded: false
  };

  const verdictClass = (v) => {
    if (!v) return "verdict-neutral";
    if (v.includes("多")) return "verdict-bull";
    if (v.includes("空")) return "verdict-bear";
    return "verdict-neutral";
  };

  const tierClass = (tier) => {
    if (tier === "第一梯队") return "tier-1";
    if (tier === "第二梯队") return "tier-2";
    return "tier-3";
  };

  const zoneClass = (zone) => {
    if (!zone) return "";
    if (zone.includes("高性价比")) return "is-high";
    if (zone.includes("合理")) return "is-fair";
    if (zone.includes("偏贵") || zone.includes("透支") || zone.includes("高估")) return "is-expensive";
    return "";
  };

  const classifyEps = (stock) => {
    const total = Number(stock?.score?.total);
    if (!Number.isFinite(total)) return { dir: "flat", arrow: "→", label: "中性" };
    if (total >= 70) return { dir: "up", arrow: "↑", label: "强势上修" };
    if (total >= 55) return { dir: "up", arrow: "↑", label: "稳步上修" };
    if (total >= 45) return { dir: "flat", arrow: "→", label: "多空分化" };
    if (total >= 35) return { dir: "down", arrow: "↓", label: "预期偏弱" };
    return { dir: "down", arrow: "↓", label: "预期下修" };
  };

  const lookupEps = (ticker) => {
    const key = String(ticker || "").toUpperCase();
    if (state.epsBySymbol.has(key)) return state.epsBySymbol.get(key);
    if (EPS_ALIASES[key] && state.epsBySymbol.has(EPS_ALIASES[key])) {
      return state.epsBySymbol.get(EPS_ALIASES[key]);
    }
    // Dynamic SA -> Yahoo/EPS symbol conversion for future Watchlist additions
    if (key.startsWith("SHA:")) {
      const alt = `${key.slice(4)}.SS`;
      if (state.epsBySymbol.has(alt)) return state.epsBySymbol.get(alt);
    } else if (key.startsWith("SHE:")) {
      const alt = `${key.slice(4)}.SZ`;
      if (state.epsBySymbol.has(alt)) return state.epsBySymbol.get(alt);
    } else if (key.startsWith("HKG:")) {
      const alt = `${key.slice(4)}.HK`;
      if (state.epsBySymbol.has(alt)) return state.epsBySymbol.get(alt);
    }
    return null;
  };

  const renderEpsCell = (ticker) => {
    if (!state.epsLoaded) return `<span class="eps-none">读取中…</span>`;
    const eps = lookupEps(ticker);
    if (!eps || !Number.isFinite(Number(eps.score?.total))) {
      return `<span class="eps-none">未纳入 EPS 台账</span>`;
    }
    const meta = classifyEps(eps);
    const total = Number(eps.score.total).toFixed(1);
    const mktPrefix = EPS_MARKET_LABELS[String(eps.market || "").toUpperCase()] || "";
    const rank = eps.score?.rank ? `${mktPrefix} #${eps.score.rank}`.trim() : "";
    return `<a class="eps-badge is-${meta.dir}" href="/eps/" data-eps-link="1">EPS ${escapeHTML(total)} ${meta.arrow} ↗</a><span class="eps-badge-sub">${escapeHTML(meta.label)}${rank ? ` · ${escapeHTML(rank)}` : ""}</span>`;
  };

  const renderEpsDetailStrip = (ticker) => {
    if (!state.epsLoaded) return "";
    const eps = lookupEps(ticker);
    if (!eps || !Number.isFinite(Number(eps.score?.total))) return "";
    const meta = classifyEps(eps);
    const total = Number(eps.score.total).toFixed(1);
    const trend = Array.isArray(eps.estimateRevisionTrend) ? eps.estimateRevisionTrend : [];
    const chipCls = (val) => {
      const s = String(val || "");
      if (s.startsWith("+")) return "pos";
      if (s.startsWith("-")) return "neg";
      return "";
    };
    return `
      <div class="eps-readonly-strip">
        <div class="eps-strip-left">
          <span class="eps-strip-kicker">EPS 边际对照（只读${state.epsAsOf ? ` · ${escapeHTML(state.epsAsOf)}` : ""}）</span>
          <span class="eps-badge is-${meta.dir}">加权评分 ${escapeHTML(total)} ${meta.arrow} · ${escapeHTML(meta.label)}</span>
          ${trend.length ? `<div class="eps-trend-chips">${trend.slice(0, 4).map((v, i) => `<span class="eps-chip ${chipCls(v)}">${PERIOD_LABELS[i] || `P${i + 1}`} ${escapeHTML(v)}</span>`).join("")}</div>` : ""}
        </div>
        <a class="eps-strip-link" href="/eps/">前往 EPS 台账查看 Zacks 标注原图 ↗</a>
      </div>
    `;
  };

  const renderDetail = (stock) => {
    if (!stock) return "";
    return `
      <section class="detail-card" id="stock-detail" aria-labelledby="detail-title">
        <div class="detail-head">
          <div>
            <span class="tier-pill ${tierClass(stock.tier)}">#${escapeHTML(stock.rank)} · ${escapeHTML(stock.tier)}</span>
            <h3 id="detail-title">${escapeHTML(stock.name)}（${escapeHTML(stock.ticker)}）</h3>
          </div>
          <div class="detail-scores">
            <div class="detail-score-box">
              <span>四维加权得分</span>
              <strong>${stock.fourDimScore != null ? escapeHTML(stock.fourDimScore.toFixed(1)) : "—"}<small class="verdict-tag ${verdictClass(stock.fourDimVerdict)}">${escapeHTML(stock.fourDimVerdict || "—")}</small></strong>
            </div>
            <div class="detail-score-box">
              <span>BDM 博弈均衡</span>
              <strong>${stock.bdmScore != null ? escapeHTML(stock.bdmScore.toFixed(1)) : "—"}<small class="verdict-tag ${verdictClass(stock.bdmVerdict)}">${escapeHTML(stock.bdmVerdict || "—")}</small></strong>
            </div>
          </div>
        </div>

        ${stock.overboughtWarning ? `<div class="overbought-banner" role="alert">${escapeHTML(stock.overboughtWarning)}</div>` : ""}
        ${renderEpsDetailStrip(stock.ticker)}
        ${stock.positioning ? `<div class="positioning-box"><strong>核心定位：</strong>${escapeHTML(stock.positioning)}</div>` : ""}

        <div class="metric-grid">
          ${(stock.metrics || []).map((m) => `
            <div class="metric-box">
              <span>${escapeHTML(m.label)}</span>
              <strong>${escapeHTML(m.value)}</strong>
            </div>
          `).join("")}
        </div>

        ${stock.strikeZones?.length ? `
          <h4 class="sub-heading">三档击球区与 10% 折现率估值锚${stock.impliedReturn ? `（核心回报 ${escapeHTML(stock.impliedReturn)}）` : ""}</h4>
          <div class="zones-grid">
            ${stock.strikeZones.map((z) => `
              <div class="zone-card is-${escapeHTML(z.tier)}">
                <strong>${escapeHTML(z.label)}</strong>
                <p>${escapeHTML(z.detail)}</p>
              </div>
            `).join("")}
          </div>
        ` : ""}

        <div class="two-col">
          <div class="panel-box">
            <h4>四维加权量化评分卡</h4>
            <ul class="dim-list">
              ${(stock.fourDimBreakdown || []).map((d) => `
                <li><strong>${escapeHTML(d.dim)}：</strong><span>${escapeHTML(d.detail)}</span></li>
              `).join("")}
            </ul>
          </div>

          <div class="panel-box">
            <h4>利益分析法 2.0 · BDM 权力加权矩阵</h4>
            <ul class="dim-list">
              ${(stock.bdmPlayers || []).map((p) => `
                <li><strong>${escapeHTML(p.actor)}：</strong><span>${escapeHTML(p.detail)}</span></li>
              `).join("")}
            </ul>
          </div>
        </div>

        ${stock.scenarios?.length ? `
          <h4 class="sub-heading">帕特南双层博弈与三情景概率</h4>
          <div class="scenario-grid">
            ${stock.scenarios.map((s) => `
              <div class="scen-card is-${escapeHTML(s.kind)}">
                <strong>${s.prob ? `${escapeHTML(s.prob)}%` : "情景推演"}</strong>
                <span>${escapeHTML(s.text)}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${stock.sections?.length ? `
          <div class="full-sections">
            <h4 class="sub-heading">完整全景研判模块（点击展开逐项复核）</h4>
            ${stock.sections.map((sec, idx) => `
              <details${idx < 2 ? " open" : ""}>
                <summary>${escapeHTML(sec.heading)}</summary>
                <div class="sec-body">
                  ${(sec.blocks || []).map((b) => `<p>${escapeHTML(b)}</p>`).join("")}
                </div>
              </details>
            `).join("")}
          </div>
        ` : ""}
      </section>
    `;
  };

  const MARKET_META = [
    { code: "US", label: "美股", heading: "美股综合投资价值排序表", kicker: "US EQUITIES RANKING", sub: "美元口径 · 锚定 10Y 美债无风险基准 · EPS 边际列为只读参考" },
    { code: "CN", label: "中国市场", heading: "中国市场（A 股 / 港股）综合投资价值排序表", kicker: "CHINA MARKET (A-SHARES & HK) RANKING", sub: "人民币/港元口径 · A 股与港股合并独立排行 · EPS 边际列为只读参考" }
  ];

  const inferMarket = (stock) => {
    const rawMkt = String(stock?.market || "").toUpperCase();
    if (rawMkt === "CN" || rawMkt === "HK") return "CN";
    if (rawMkt === "US") return "US";
    const tk = String(stock?.ticker || "").toUpperCase();
    if (tk.startsWith("SHA:") || tk.startsWith("SHE:") || tk.startsWith("HKG:")) return "CN";
    return "US";
  };

  const renderMarketBoard = (meta, marketStocks, active) => {
    const sorted = [...marketStocks].sort((a, b) => {
      const sa = a.fourDimScore ?? -1;
      const sb = b.fourDimScore ?? -1;
      if (sb !== sa) return sb - sa;
      return (b.bdmScore ?? -1) - (a.bdmScore ?? -1);
    });
    const showEps = true;
    return `
      <div class="market-board" data-market="${escapeHTML(meta.code)}">
        <div class="section-heading">
          <span>${escapeHTML(meta.kicker)}</span>
          <h2>${escapeHTML(meta.heading)}（${escapeHTML(sorted.length)} 只）</h2>
          <small>${escapeHTML(meta.sub)} · 点击任意行切换下方全景</small>
        </div>
        <div class="ranking-wrap">
          <table class="ranking-table">
            <thead>
              <tr>
                <th>${escapeHTML(meta.label)}排名</th>
                <th>梯队</th>
                <th>标的</th>
                <th>SA 现价</th>
                <th>核心 PE / PB</th>
                <th>ROIC / ROE</th>
                <th>四维得分</th>
                <th>BDM 均衡</th>
                ${showEps ? "<th>EPS 边际（只读）</th>" : ""}
                <th>当前击球区 / 警示</th>
              </tr>
            </thead>
            <tbody>
              ${sorted.map((s, idx) => {
                const rankNum = idx + 1;
                const isSel = active && s.ticker === active.ticker;
                const sc = s.fourDimScore ?? 0;
                return `
                  <tr class="${isSel ? "is-selected" : ""}" data-ticker="${escapeHTML(s.ticker)}">
                    <td class="rank-num">#${escapeHTML(rankNum)}</td>
                    <td><span class="tier-pill ${tierClass(s.tier)}">${escapeHTML(s.tier)}</span></td>
                    <td class="stock-cell"><strong>${escapeHTML(s.ticker)}</strong><small>${escapeHTML(s.name)}</small></td>
                    <td class="num"><strong>${escapeHTML(s.price)}</strong></td>
                    <td class="num">${escapeHTML(s.pe)}</td>
                    <td class="num">${escapeHTML(s.roic)}</td>
                    <td>
                      <div class="score-pill">${s.fourDimScore != null ? escapeHTML(s.fourDimScore.toFixed(1)) : "—"} <span class="verdict-tag ${verdictClass(s.fourDimVerdict)}">${escapeHTML(s.fourDimVerdict || "—")}</span></div>
                      <div class="score-bar${sc < 68 ? " is-mid" : ""}" aria-hidden="true"><span style="width:${Math.min(100, Math.max(0, sc))}%"></span></div>
                    </td>
                    <td class="num"><strong>${s.bdmScore != null ? escapeHTML(s.bdmScore.toFixed(1)) : "—"}</strong> <small>${escapeHTML(s.bdmVerdict || "")}</small></td>
                    ${showEps ? `<td>${renderEpsCell(s.ticker)}</td>` : ""}
                    <td>
                      <span class="zone-tag ${zoneClass(s.currentZone)}">${escapeHTML(s.currentZone)}</span>
                      ${s.overboughtWarning ? `<br><span class="warn-badge">⚠️ RSI 超买警示</span>` : ""}
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  };

  const render = () => {
    const week = weeks[state.weekIndex] || weeks[0];
    if (dateEl) dateEl.textContent = week.date;

    const stocks = week.stocks || [];
    const active = stocks.find((s) => s.ticker === state.selectedTicker) || stocks[0];
    if (active) state.selectedTicker = active.ticker;

    const grouped = new Map();
    for (const m of MARKET_META) grouped.set(m.code, []);
    for (const s of stocks) {
      const code = inferMarket(s);
      if (!grouped.has(code)) grouped.set(code, []);
      grouped.get(code).push(s);
    }
    const activeMarkets = MARKET_META.filter((m) => (grouped.get(m.code) || []).length > 0);
    const marketSummary = activeMarkets.map((m) => `${m.label} ${grouped.get(m.code).length}`).join(" · ");

    const bullCount = stocks.filter((s) => (s.fourDimVerdict || "").includes("多")).length;
    const warnCount = stocks.filter((s) => Boolean(s.overboughtWarning)).length;
    const usTop = (grouped.get("US") || [])[0] || stocks[0];
    const cnTop = (grouped.get("CN") || [])[0];

    root.innerHTML = `
      <div class="radar-toolbar">
        <label class="radar-week-picker">
          <span>周度快照归档</span>
          <select id="week-select" aria-label="选择周度快照">
            ${weeks.map((w, i) => `<option value="${i}"${i === state.weekIndex ? " selected" : ""}>${escapeHTML(w.date)}（${escapeHTML(w.stockCount)} 只自选股）</option>`).join("")}
          </select>
        </label>
        <div class="radar-meta-pills">
          ${week.benchmark10Y ? `<span>10Y 美债基准：${escapeHTML(week.benchmark10Y)}</span>` : ""}
          ${state.epsAsOf ? `<span>EPS 边际截至：${escapeHTML(state.epsAsOf)}</span>` : ""}
          <span>分市场独立排行：${escapeHTML(marketSummary || "—")}</span>
          <span>自动同步：${escapeHTML(dataset.updatedAt || week.date)}</span>
        </div>
      </div>

      <div class="kpi-strip">
        <div class="kpi-card"><span>SA 自选覆盖</span><strong>${escapeHTML(stocks.length)}</strong><small>${escapeHTML(marketSummary || "周六 08:30 自动刷新")}</small></div>
        <div class="kpi-card"><span>四维评级看多</span><strong>${escapeHTML(bullCount)} / ${escapeHTML(stocks.length)}</strong><small>综合得分 ≥ 65 为看多</small></div>
        <div class="kpi-card"><span>分榜榜首</span><strong>${usTop ? escapeHTML(usTop.ticker) : "—"}${cnTop ? ` / ${escapeHTML(cnTop.ticker)}` : ""}</strong><small>${usTop ? `美股 #1 ${escapeHTML(usTop.fourDimScore)}${cnTop ? ` · 中国市场 #1 ${escapeHTML(cnTop.fourDimScore)}` : ""}` : ""}</small></div>
        <div class="kpi-card${warnCount > 0 ? " is-warn" : ""}"><span>RSI ≥ 70 超买警示</span><strong>${escapeHTML(warnCount)}</strong><small>${warnCount > 0 ? stocks.filter((s) => s.overboughtWarning).map((s) => escapeHTML(s.ticker)).join(" / ") : "全周期暂无超买红灯"}</small></div>
      </div>

      ${activeMarkets.map((m) => renderMarketBoard(m, grouped.get(m.code), active)).join("")}

      <div class="section-heading">
        <span>PANORAMIC DOSSIER</span>
        <h2>个股全景研判详情</h2>
        <small>五步慢变量 × DCF 折现率 × 利益分析法 2.0</small>
      </div>

      ${renderDetail(active)}

      ${dataset.goldMacro ? `
        <div class="section-heading">
          <span>COMMODITY MACRO · GLD / COMEX GC</span>
          <h2>黄金大宗慢变量观察（独立大宗框架）</h2>
          <small>快照 ${escapeHTML(dataset.goldMacro.date || "—")} · 独立于权益评分，不含个人账户信息</small>
        </div>
        <section class="detail-card" id="gold-macro-card">
          <div class="detail-head">
            <div>
              <span class="tier-pill tier-3">大宗商品独立框架</span>
              <h3>黄金（GLD / COMEX GC）慢变量体检</h3>
            </div>
            <div class="detail-scores">
              <div class="detail-score-box">
                <span>大宗四维加权得分</span>
                <strong>${dataset.goldMacro.score != null ? escapeHTML(dataset.goldMacro.score.toFixed(1)) : "—"}<small class="verdict-tag ${verdictClass(dataset.goldMacro.verdict)}">${escapeHTML(dataset.goldMacro.verdict || "—")}</small></strong>
              </div>
              ${dataset.goldMacro.bdmScore != null ? `
                <div class="detail-score-box">
                  <span>BDM 博弈均衡</span>
                  <strong>${escapeHTML(dataset.goldMacro.bdmScore.toFixed(1))}<small>${escapeHTML(dataset.goldMacro.bdmVerdict || "")}</small></strong>
                </div>
              ` : ""}
            </div>
          </div>
          ${dataset.goldMacro.summary ? `<div class="positioning-box"><strong>核心状态：</strong>${escapeHTML(dataset.goldMacro.summary)}</div>` : ""}
          <div class="metric-grid">
            ${(dataset.goldMacro.metrics || []).map((m) => `
              <div class="metric-box">
                <span>${escapeHTML(m.label)}</span>
                <strong>${escapeHTML(m.value)}</strong>
              </div>
            `).join("")}
          </div>
          <div class="${dataset.goldMacro.bdmPlayers?.length ? "two-col" : ""}">
            ${dataset.goldMacro.breakdown?.length ? `
              <div class="panel-box">
                <h4>黄金大宗四维分项（利率美元 35% + 政策地缘 25% + 央行供需 15% + 技术面 25%）</h4>
                <ul class="dim-list">
                  ${dataset.goldMacro.breakdown.map((d) => `
                    <li><strong>${escapeHTML(d.label)}：</strong><span>${escapeHTML(d.value)}</span></li>
                  `).join("")}
                </ul>
              </div>
            ` : ""}
            ${dataset.goldMacro.bdmPlayers?.length ? `
              <div class="panel-box">
                <h4>黄金利益分析法 2.0 · BDM 权力加权矩阵</h4>
                <ul class="dim-list">
                  ${dataset.goldMacro.bdmPlayers.map((p) => `
                    <li><strong>${escapeHTML(p.actor)}：</strong><span>${escapeHTML(p.detail)}</span></li>
                  `).join("")}
                </ul>
              </div>
            ` : ""}
          </div>
          ${dataset.goldMacro.schelling?.length ? `
            <div class="panel-box" style="margin-top:14px">
              <h4>谢林信号真伪过滤</h4>
              <ul class="dim-list">
                ${dataset.goldMacro.schelling.map((s) => `
                  <li><strong>${escapeHTML(s.label)}：</strong><span>${escapeHTML(s.value)}</span></li>
                `).join("")}
              </ul>
            </div>
          ` : ""}
          ${dataset.goldMacro.scenarios?.length ? `
            <h4 class="sub-heading">帕特南双层博弈与三情景概率</h4>
            <div class="scenario-grid">
              ${dataset.goldMacro.scenarios.map((s) => `
                <div class="scen-card is-${escapeHTML(s.kind)}">
                  <strong>${s.prob ? `${escapeHTML(s.prob)}%` : "情景推演"}</strong>
                  <span>${escapeHTML(s.text)}</span>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </section>
      ` : ""}
    `;

    const sel = root.querySelector("#week-select");
    if (sel) {
      sel.addEventListener("change", () => {
        state.weekIndex = Number(sel.value) || 0;
        render();
      });
    }

    root.querySelectorAll("[data-eps-link]").forEach((link) => {
      link.addEventListener("click", (ev) => ev.stopPropagation());
    });

    root.querySelectorAll("tr[data-ticker]").forEach((row) => {
      row.addEventListener("click", () => {
        state.selectedTicker = row.dataset.ticker;
        if (window.history?.replaceState) {
          window.history.replaceState(null, "", `#${state.selectedTicker}`);
        }
        render();
        const detail = document.querySelector("#stock-detail");
        if (detail?.scrollIntoView) {
          detail.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  };

  const loadEpsSnapshot = async () => {
    if (typeof window.fetch !== "function") {
      state.epsLoaded = true;
      return;
    }
    try {
      const res = await window.fetch(EPS_API_URL, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      state.epsAsOf = payload?.asOf || payload?.baselineDate || "";
      state.epsBySymbol = new Map(
        (payload?.stocks || []).map((item) => [String(item.symbol || "").toUpperCase(), item])
      );
    } catch {
      // Fail softly: radar remains fully usable without live EPS data
    } finally {
      state.epsLoaded = true;
      render();
    }
  };

  render();
  loadEpsSnapshot();
})();
