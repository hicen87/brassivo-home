(() => {
  const root = document.querySelector("#interest-analysis");
  if (!root) return;
  const dataset = window.BRASSIVO_INTEREST_ANALYSIS;
  if (!dataset || !Array.isArray(dataset.entries) || !dataset.entries.length) {
    root.hidden = true;
    return;
  }

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const entries = dataset.entries;
  const state = {
    edition: entries[0].edition,
    id: entries[0].id,
    view: "structured"
  };

  const bdmTone = (score) => {
    if (score == null) return "neutral";
    if (score >= 55) return "bull";
    if (score <= 40) return "bear";
    return "neutral";
  };

  const currentList = () => entries.filter((item) => item.edition === state.edition);

  const getPrevSameEdition = (entry) => {
    const list = entries.filter((item) => item.edition === entry.edition && item.bdmScore != null);
    const idx = list.findIndex((item) => item.id === entry.id);
    return idx >= 0 && idx + 1 < list.length ? list[idx + 1] : null;
  };

  const getBdmDeltaInfo = (entry) => {
    if (entry?.bdmScore == null) return null;
    const prev = getPrevSameEdition(entry);
    if (!prev || prev.bdmScore == null) return null;
    const delta = Number((entry.bdmScore - prev.bdmScore).toFixed(1));
    const cls = delta > 0 ? "is-up" : delta < 0 ? "is-down" : "is-flat";
    const arrow = delta > 0 ? "▲" : delta < 0 ? "▼" : "•";
    const sign = delta > 0 ? "+" : "";
    const shortText = delta === 0 ? "• 持平" : `${arrow} ${sign}${delta.toFixed(1)}`;
    const prevDate = String(prev.date || "").slice(5);
    const fullText = `${shortText}（较 ${prevDate} · ${Number(prev.bdmScore).toFixed(1)}）`;
    return { delta, cls, shortText, fullText };
  };

  const pickEntry = () => {
    const list = currentList();
    return list.find((item) => item.id === state.id) || list[0] || entries[0];
  };

  const renderScenarioBar = (scenarios) => {
    if (!scenarios || !scenarios.length) return "";
    return `
      <div class="ia-prob-bar" role="img" aria-label="三情景概率分布">
        ${scenarios.map((s) => `<span class="ia-prob-seg is-${escapeHTML(s.kind)}" style="width:${Math.max(8, Number(s.prob) || 0)}%">${escapeHTML(s.label.replace("情景", ""))} ${escapeHTML(s.prob)}%</span>`).join("")}
      </div>
    `;
  };

  const renderInlineRich = (text) => {
    const raw = String(text || "");
    const parts = [];
    const linkRe = /\*\*\[([^\]]+)\]\((https:\/\/[^\s)]+)\)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g;
    let last = 0;
    let m;
    const fmtBold = (s) => escapeHTML(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    while ((m = linkRe.exec(raw)) !== null) {
      if (m.index > last) parts.push(fmtBold(raw.slice(last, m.index)));
      const isBoldWrap = m[1] !== undefined;
      const label = fmtBold(isBoldWrap ? m[1] : m[3]);
      const url = isBoldWrap ? m[2] : m[4];
      const anchor = `<a class="ia-inline-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      parts.push(isBoldWrap ? `<strong>${anchor}</strong>` : anchor);
      last = m.index + m[0].length;
    }
    if (last < raw.length) parts.push(fmtBold(raw.slice(last)));
    return parts.join("");
  };

  const groupBilingualSources = (sections) => {
    const groups = [];
    const byKey = new Map();
    const parseSource = (sec) => {
      const en = String(sec.headingEn || "");
      const zh = String(sec.headingZh || "");
      const mEn = en.match(/^Source\s*(\d+)\s*[·:\-—]\s*(.+)$/i);
      if (mEn) {
        const num = mEn[1];
        const restEn = mEn[2].trim();
        const zhClean = zh.replace(/^源[一二三四五六七八九十\d]+[：:·\s-]*/, "").trim();
        return { key: `source-${num}`, num, restEn, restZh: zhClean, rawEn: en, rawZh: zh };
      }
      if (/markets\s*wrap/i.test(en) || /markets\s*wrap/i.test(zh)) {
        return { key: "source-2", num: "2", restEn: en, restZh: zh, rawEn: en, rawZh: zh };
      }
      if (/morning\s*tea|彭博财经早茶/i.test(en + " " + zh)) {
        return { key: "source-3", num: "3", restEn: en, restZh: zh, rawEn: en, rawZh: zh };
      }
      return null;
    };
    const hasMulti = sections.some((sec) => parseSource(sec) !== null);
    if (!hasMulti) return null;

    const cnNum = { "1": "一", "2": "二", "3": "三", "4": "四" };
    for (const sec of sections) {
      const info = parseSource(sec) || { key: "source-1", num: "1", restEn: sec.headingEn || "", restZh: sec.headingZh || "", rawEn: sec.headingEn || "", rawZh: sec.headingZh || "" };
      let grp = byKey.get(info.key);
      if (!grp) {
        const splitTitleEn = info.restEn.split(/\s+[—–-]\s+/)[0].trim();
        const splitTitleZh = info.restZh.split(/[·—–]/)[0].trim();
        grp = {
          key: info.key,
          badge: `SOURCE ${info.num}`,
          titleZh: `源${cnNum[info.num] || info.num} · ${splitTitleZh || splitTitleEn}`,
          titleEn: splitTitleEn,
          sections: [],
        };
        byKey.set(info.key, grp);
        groups.push(grp);
      }
      const subEn = info.restEn.includes("—") ? info.restEn.split(/\s*—\s*/).slice(1).join(" — ").trim() : info.restEn;
      const subZh = info.restZh.includes("·") ? info.restZh.split(/\s*·\s*/).slice(1).join(" · ").trim() : info.restZh;
      grp.sections.push({
        ...sec,
        subHeadingEn: subEn,
        subHeadingZh: subZh,
      });
    }
    return groups.length > 1 ? groups : null;
  };

  const renderBilingualSection = (sec, useSubHeading = false, hideHead = false) => {
    const hEn = hideHead ? "" : (useSubHeading ? (sec.subHeadingEn || sec.headingEn || "") : (sec.headingEn || ""));
    const hZh = hideHead ? "" : (useSubHeading ? (sec.subHeadingZh || sec.headingZh || "") : (sec.headingZh || ""));
    return `
      <div class="ia-bilingual-sec">
        ${(hEn || hZh) ? `
          <div class="ia-bilingual-sec-head">
            <strong>${escapeHTML(hEn)}</strong>
            <span>${escapeHTML(hZh)}</span>
          </div>
        ` : ""}
        ${(sec.pairs || []).map((pair) => {
          const zhOnly = !pair.en && pair.zh;
          return `
          <div class="ia-bilingual-item${pair.img ? " has-img" : ""}">
            ${pair.img?.url ? `
              <figure class="ia-bilingual-fig">
                <img src="${escapeHTML(pair.img.url)}" alt="${escapeHTML(pair.img.caption || hEn || "")}" loading="lazy" referrerpolicy="no-referrer">
                ${pair.img.caption ? `<figcaption>${escapeHTML(pair.img.caption)}</figcaption>` : ""}
              </figure>
            ` : ""}
            <div class="ia-bilingual-row${zhOnly ? " is-zh-only" : ""}">
              ${zhOnly ? `<div class="ia-bilingual-zh">${renderInlineRich(pair.zh)}</div>` : `
              <div class="ia-bilingual-en">${renderInlineRich(pair.en)}</div>
              <div class="ia-bilingual-zh">${renderInlineRich(pair.zh)}</div>
              `}
            </div>
          </div>
        `;
        }).join("")}
      </div>
    `;
  };

  const renderBilingualBody = (sections) => {
    const groups = groupBilingualSources(sections);
    if (!groups) {
      return `
        <div class="ia-bilingual-wrap">
          <div class="ia-bilingual-colhead">
            <span>Original Source (English)</span>
            <span>中文逐段精译 / 中文原文</span>
          </div>
          ${sections.map((sec) => renderBilingualSection(sec, false)).join("")}
        </div>
      `;
    }
    return `
      <div class="ia-source-groups">
        ${groups.map((grp) => {
          const pairCount = grp.sections.reduce((n, s) => n + (s.pairs?.length || 0), 0);
          const hasEn = grp.sections.some((s) => (s.pairs || []).some((p) => p.en));
          const hideSingleSubHead = grp.sections.length === 1;
          return `
            <details class="ia-source-group">
              <summary class="ia-source-summary">
                <div class="ia-source-title">
                  <span class="ia-source-badge">${escapeHTML(grp.badge)}</span>
                  <strong>${escapeHTML(grp.titleZh)}</strong>
                  <span class="ia-source-count">${pairCount} 段</span>
                </div>
                <span class="ia-source-toggle" aria-hidden="true"></span>
              </summary>
              <div class="ia-bilingual-wrap is-nested">
                ${hasEn ? `
                  <div class="ia-bilingual-colhead">
                    <span>Original Source (English)</span>
                    <span>中文逐段精译</span>
                  </div>
                ` : ""}
                ${grp.sections.map((sec) => renderBilingualSection(sec, true, hideSingleSubHead)).join("")}
              </div>
            </details>
          `;
        }).join("")}
      </div>
    `;
  };

  const renderStructured = (entry) => `
    ${entry.bilingualEmail?.length ? `
      <details class="ia-highlights">
        <summary>
          <span>原文与双语对照（三源合辑 · 保留原文超链接 · ${entry.bilingualEmail.reduce((n, sec) => n + (sec.pairs?.length || 0), 0)} 段）</span>
          <small>点击展开分源切换</small>
        </summary>
        ${renderBilingualBody(entry.bilingualEmail)}
      </details>
    ` : (entry.highlights?.length ? `
      <details class="ia-highlights">
        <summary>
          <span>核心情报与跨市场快照（${entry.highlights.length} 条）</span>
          <small>点击展开原始要点</small>
        </summary>
        <ol class="ia-highlight-list">
          ${entry.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
        </ol>
      </details>
    ` : "")}

    <div class="ia-module-grid">
      <article class="ia-module">
        <div class="ia-module-head"><span>MODULE 01</span><h3>谢林信号真伪过滤</h3></div>
        <ul class="ia-bullet-list">
          ${(entry.schelling || []).map((item) => `
            <li>${item.label ? `<strong>${escapeHTML(item.label)}：</strong>` : ""}${escapeHTML(item.text)}</li>
          `).join("")}
        </ul>
      </article>

      <article class="ia-module">
        <div class="ia-module-head"><span>MODULE 02</span><h3>BDM 权力加权博弈矩阵</h3></div>
        ${entry.bdmMatrix?.scale ? `<p class="ia-scale-note">${escapeHTML(entry.bdmMatrix.scale)}</p>` : ""}
        <div class="ia-table-wrap">
          <table class="ia-table">
            <thead>
              <tr><th>博弈主体</th><th>立场</th><th>权重</th><th>核心利益与动作</th></tr>
            </thead>
            <tbody>
              ${(entry.bdmMatrix?.rows || []).map((row) => `
                <tr>
                  <td><strong>${escapeHTML(row.actor)}</strong></td>
                  <td class="num">${escapeHTML(row.stance)}</td>
                  <td class="num">${escapeHTML(row.weight)}</td>
                  <td>${escapeHTML(row.notes)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${entry.bdmScore != null ? (() => {
          const dInfo = getBdmDeltaInfo(entry);
          return `
          <div class="ia-bdm-inline is-${bdmTone(entry.bdmScore)}">
            <div class="ia-bdm-inline-head">
              <span>BDM 加权博弈均衡点</span>
              <div class="ia-bdm-score-wrap">
                <strong>${escapeHTML(entry.bdmScore.toFixed(1))}<small> / 100</small></strong>
                ${dInfo ? `<span class="ia-delta-pill ${dInfo.cls}">${escapeHTML(dInfo.fullText)}</span>` : ""}
              </div>
            </div>
            <div class="ia-gauge" aria-hidden="true"><span style="width:${Math.max(0, Math.min(100, entry.bdmScore))}%"></span></div>
          </div>
          `;
        })() : ""}
        ${entry.bdmSummary ? `<p class="ia-bdm-note">${escapeHTML(entry.bdmSummary)}</p>` : ""}
      </article>

      <article class="ia-module">
        <div class="ia-module-head"><span>MODULE 03</span><h3>帕特南双层博弈</h3></div>
        <ul class="ia-bullet-list">
          ${(entry.putnam || []).map((item) => `
            <li>${item.label ? `<strong>${escapeHTML(item.label)}：</strong>` : ""}${escapeHTML(item.text)}</li>
          `).join("")}
        </ul>
      </article>

      <article class="ia-module">
        <div class="ia-module-head">
          <span>MODULE 04</span>
          <h3>泰特洛克基准率与三情景概率</h3>
          ${entry.validationWindow ? `<small class="ia-window">验证窗口：${escapeHTML(entry.validationWindow)}</small>` : ""}
        </div>
        ${entry.tetlock?.baseRate ? `<p class="ia-base-rate"><strong>外部基准率：</strong>${escapeHTML(entry.tetlock.baseRate)}</p>` : ""}
        <div class="ia-scenario-list">
          ${(entry.tetlock?.scenarios || []).map((s) => `
            <div class="ia-scenario is-${escapeHTML(s.kind)}">
              <div class="ia-scenario-top">
                <span class="ia-scenario-tag">${escapeHTML(s.label)}</span>
                <strong class="ia-scenario-prob">${escapeHTML(s.prob)}%</strong>
              </div>
              <p class="ia-scenario-title">${escapeHTML(s.headline)}</p>
              ${s.detail ? `<p class="ia-scenario-detail">${escapeHTML(s.detail)}</p>` : ""}
            </div>
          `).join("")}
        </div>
      </article>
    </div>
  `;

  const renderChartView = (entry) => entry.chartWebp ? `
    <div class="ia-chart-panel">
      <div class="ia-chart-toolbar">
        <span>高清研判长图 · ${escapeHTML(entry.date)} ${escapeHTML(entry.editionLabel)}</span>
        <a href="${escapeHTML(entry.chartWebp)}" target="_blank" rel="noopener noreferrer">新标签打开原图 ↗</a>
      </div>
      <figure class="ia-chart-figure">
        <img src="${escapeHTML(entry.chartWebp)}" alt="${escapeHTML(entry.title)}" loading="lazy">
      </figure>
    </div>
  ` : `<p class="unavailable">该期暂未生成高清研判长图，请切换回“结构化四模块”阅读。</p>`;

  const render = () => {
    const entry = pickEntry();
    state.id = entry.id;
    if (!entry.chartWebp && state.view === "chart") state.view = "structured";
    const latestEl = document.querySelector("#interest-latest-date");
    if (latestEl) latestEl.textContent = dataset.latestDate || entry.date || "—";
    const list = currentList();
    const hasAsia = entries.some((e) => e.edition === "asia_morning");
    const hasMarkets = entries.some((e) => e.edition === "markets_daily");
    const tone = bdmTone(entry.bdmScore);
    const scorePct = entry.bdmScore != null ? Math.max(0, Math.min(100, entry.bdmScore)) : 50;

    root.innerHTML = `
      <div class="section-heading ia-heading">
        <span>01 / INTEREST ANALYSIS 2.0</span>
        <h2 id="interest-title">布隆伯格 · 利益分析 2.0（早报 / 晚报）</h2>
        <small class="ia-updated">自动同步：${escapeHTML(dataset.updatedAt || entry.date)}</small>
      </div>

      <div class="ia-controls" role="region" aria-label="利益分析筛选控制">
        <div class="ia-tabs" role="tablist">
          ${hasAsia ? `<button type="button" role="tab" class="ia-tab${state.edition === "asia_morning" ? " is-active" : ""}" data-edition="asia_morning" aria-selected="${state.edition === "asia_morning"}">亚洲早报 · 07:35</button>` : ""}
          ${hasMarkets ? `<button type="button" role="tab" class="ia-tab${state.edition === "markets_daily" ? " is-active" : ""}" data-edition="markets_daily" aria-selected="${state.edition === "markets_daily"}">Markets Daily · 20:10</button>` : ""}
        </div>

        <label class="ia-date-picker">
          <span>历史归档</span>
          <select id="ia-date-select" aria-label="选择历史日期">
            ${list.map((item) => {
              const dInfo = getBdmDeltaInfo(item);
              const dSuffix = dInfo ? ` (${dInfo.shortText})` : "";
              return `<option value="${escapeHTML(item.id)}"${item.id === entry.id ? " selected" : ""}>${escapeHTML(item.date)} · BDM ${item.bdmScore ?? "—"}${escapeHTML(dSuffix)}</option>`;
            }).join("")}
          </select>
        </label>

        ${entry.chartWebp ? `
        <div class="ia-view-switch" role="group" aria-label="展示模式">
          <button type="button" class="ia-view-btn${state.view === "structured" ? " is-active" : ""}" data-view="structured">结构化四模块</button>
          <button type="button" class="ia-view-btn${state.view === "chart" ? " is-active" : ""}" data-view="chart">高清研判长图</button>
        </div>` : ""}
      </div>

      <div class="ia-hero-card">
        <div class="ia-badges">
          <span class="ia-pill">${escapeHTML(entry.editionLabel)}</span>
          <span class="ia-pill is-muted">${escapeHTML(entry.date)}</span>
          <span class="ia-pill is-muted">${escapeHTML(entry.scheduleLabel)}</span>
          ${entry.bdmScore != null ? (() => {
            const dInfo = getBdmDeltaInfo(entry);
            return `<span class="ia-pill is-bdm-${tone}">BDM ${escapeHTML(entry.bdmScore.toFixed(1))}${dInfo ? ` · ${escapeHTML(dInfo.fullText)}` : ""}</span>`;
          })() : ""}
        </div>
        <h3 class="ia-entry-title">${escapeHTML(entry.title)}</h3>
        ${entry.snapshot ? `<p class="ia-snapshot">${escapeHTML(entry.snapshot)}</p>` : ""}
      </div>

      ${state.view === "chart" ? renderChartView(entry) : renderStructured(entry)}
      <p class="ia-footnote">利益分析法 2.0 纯净四模块自动归档（谢林信号 × BDM 矩阵 × 帕特南双层博弈 × 泰特洛克三情景），仅供研究参考，不构成投资建议。</p>
    `;

    root.querySelectorAll("[data-edition]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.edition = btn.dataset.edition;
        const nextList = currentList();
        state.id = nextList[0]?.id || entries[0].id;
        render();
      });
    });

    const select = root.querySelector("#ia-date-select");
    if (select) {
      select.addEventListener("change", () => {
        state.id = select.value;
        render();
      });
    }

    root.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        render();
      });
    });
  };

  render();
})();
