(() => {
  const root = document.querySelector("#events-ledger");
  if (!root) return;

  const dataset = window.BRASSIVO_EVENTS_LEDGER || { updatedAt: "—", latestDate: "—", entries: [] };
  const entries = Array.isArray(dataset.entries) ? dataset.entries : [];

  const latestEl = document.querySelector("#events-latest-date");
  if (latestEl) {
    latestEl.textContent = dataset.latestDate || entries[0]?.date || dataset.updatedAt || "—";
  }

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const safeHref = (url) => {
    if (!url) return "";
    const trimmed = String(url).trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : "";
  };

  const CATEGORY_META = {
    interest: { label: "利益分析", pill: "pill-interest", card: "cat-interest" },
    business: { label: "商业模式", pill: "pill-business", card: "cat-business" },
    other: { label: "专项拆解", pill: "pill-other", card: "cat-other" }
  };

  const STATUS_META = {
    tracking: { label: "追踪中", pill: "pill-status-tracking" },
    verified: { label: "已验证", pill: "pill-status-verified" },
    falsified: { label: "已证伪", pill: "pill-status-falsified" },
    archived: { label: "已归档", pill: "pill-status-archived" }
  };

  const catInfo = (cat) => CATEGORY_META[cat] || CATEGORY_META.other;
  const statusInfo = (status) => STATUS_META[status] || STATUS_META.tracking;

  const bdmTone = (score) => {
    if (score == null) return "neutral";
    if (score >= 55) return "bull";
    if (score <= 40) return "bear";
    return "neutral";
  };

  const initialHash = (window.location?.hash || "").replace(/^#/, "");
  const state = {
    category: "all",
    status: "all",
    tag: "",
    query: "",
    openId: initialHash || ""
  };

  const collectTags = () => {
    const counts = new Map();
    for (const entry of entries) {
      for (const tag of entry.tags || []) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([tag]) => tag);
  };

  const matchesQuery = (entry, q) => {
    if (!q) return true;
    const haystack = [
      entry.title,
      entry.summary,
      entry.verdict,
      entry.context,
      entry.source,
      entry.date,
      entry.bdmSummary,
      entry.falsification,
      entry.review?.notes,
      entry.review?.actual,
      entry.review?.attribution,
      entry.review?.lesson,
      entry.review?.outcome,
      ...(entry.tags || []),
      ...(entry.sections || []).flatMap((s) => [s.title, s.note, ...(s.items || []).map((i) => `${i.label || ""} ${i.text || ""}`)])
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  };

  const filteredEntries = () => {
    const q = state.query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (state.category !== "all" && (entry.category || "other") !== state.category) return false;
      if (state.status !== "all" && (entry.status || "tracking") !== state.status) return false;
      if (state.tag && !(entry.tags || []).includes(state.tag)) return false;
      return matchesQuery(entry, q);
    });
  };

  const renderScenarioBar = (scenarios) => {
    if (!scenarios || !scenarios.length) return "";
    return `
      <div class="prob-bar" role="img" aria-label="三情景概率分布">
        ${scenarios
          .map(
            (s) =>
              `<span class="prob-seg is-${escapeHTML(s.kind || "base")}" style="width:${Math.max(8, Number(s.prob) || 0)}%">${escapeHTML(
                String(s.label || "").replace("情景", "")
              )} ${escapeHTML(s.prob)}%</span>`
          )
          .join("")}
      </div>
    `;
  };

  const renderInterestModules = (entry) => {
    const hasInterest =
      (entry.schelling && entry.schelling.length) ||
      (entry.bdmMatrix && entry.bdmMatrix.rows && entry.bdmMatrix.rows.length) ||
      (entry.putnam && entry.putnam.length) ||
      (entry.tetlock && entry.tetlock.scenarios && entry.tetlock.scenarios.length);
    if (!hasInterest) return "";

    return `
      <div class="module-grid">
        ${
          entry.schelling?.length
            ? `
          <article class="module-box">
            <div class="module-head"><span>MODULE 01</span><h3>谢林信号真伪过滤</h3></div>
            <ul class="bullet-list">
              ${entry.schelling
                .map((item) => `<li>${item.label ? `<strong>${escapeHTML(item.label)}：</strong>` : ""}${escapeHTML(item.text)}</li>`)
                .join("")}
            </ul>
          </article>
        `
            : ""
        }
        ${
          entry.bdmMatrix?.rows?.length
            ? `
          <article class="module-box">
            <div class="module-head"><span>MODULE 02</span><h3>BDM 权力加权博弈矩阵</h3></div>
            ${entry.bdmMatrix.scale ? `<p class="scale-note">${escapeHTML(entry.bdmMatrix.scale)}</p>` : ""}
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>博弈主体</th><th>立场</th><th>权重</th><th>核心利益与动作</th></tr></thead>
                <tbody>
                  ${entry.bdmMatrix.rows
                    .map(
                      (row) => `
                    <tr>
                      <td><strong>${escapeHTML(row.actor)}</strong></td>
                      <td class="num">${escapeHTML(row.stance)}</td>
                      <td class="num">${escapeHTML(row.weight)}</td>
                      <td>${escapeHTML(row.notes)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            ${
              entry.bdmScore != null
                ? `
              <div class="bdm-inline is-${bdmTone(entry.bdmScore)}">
                <div class="bdm-inline-head">
                  <span>BDM 加权博弈均衡点</span>
                  <strong>${escapeHTML(entry.bdmScore)}<small> / 100</small></strong>
                </div>
                <div class="bdm-gauge" aria-hidden="true"><span style="width:${Math.max(0, Math.min(100, Number(entry.bdmScore) || 0))}%"></span></div>
              </div>
            `
                : ""
            }
            ${entry.bdmSummary ? `<p class="bdm-summary-text">${escapeHTML(entry.bdmSummary)}</p>` : ""}
          </article>
        `
            : ""
        }
        ${
          entry.putnam?.length
            ? `
          <article class="module-box">
            <div class="module-head"><span>MODULE 03</span><h3>帕特南双层博弈</h3></div>
            <ul class="bullet-list">
              ${entry.putnam
                .map((item) => `<li>${item.label ? `<strong>${escapeHTML(item.label)}：</strong>` : ""}${escapeHTML(item.text)}</li>`)
                .join("")}
            </ul>
          </article>
        `
            : ""
        }
        ${
          entry.tetlock?.scenarios?.length
            ? `
          <article class="module-box">
            <div class="module-head">
              <span>MODULE 04</span>
              <h3>泰特洛克基准率与三情景概率</h3>
              ${entry.validationWindow ? `<small class="module-window">验证窗口：${escapeHTML(entry.validationWindow)}</small>` : ""}
            </div>
            ${entry.tetlock.baseRate ? `<p class="scale-note"><strong>外部基准率：</strong>${escapeHTML(entry.tetlock.baseRate)}</p>` : ""}
            <div class="scenario-list">
              ${entry.tetlock.scenarios
                .map(
                  (s) => `
                <div class="scenario-item is-${escapeHTML(s.kind || "base")}">
                  <div class="scenario-top">
                    <span class="scenario-tag">${escapeHTML(s.label)}</span>
                    <strong class="scenario-prob">${escapeHTML(s.prob)}%</strong>
                  </div>
                  <p class="scenario-title">${escapeHTML(s.headline)}</p>
                  ${s.detail ? `<p class="scenario-detail">${escapeHTML(s.detail)}</p>` : ""}
                </div>
              `
                )
                .join("")}
            </div>
          </article>
        `
            : ""
        }
      </div>
    `;
  };

  const renderGenericSections = (sections) => {
    if (!sections || !sections.length) return "";
    return `
      <div class="module-grid">
        ${sections
          .map(
            (sec, idx) => `
          <article class="module-box${sec.wide ? " is-wide" : ""}">
            <div class="module-head">
              <span>${escapeHTML(sec.code || `PART 0${idx + 1}`)}</span>
              <h3>${escapeHTML(sec.title)}</h3>
            </div>
            ${sec.note ? `<p class="scale-note">${escapeHTML(sec.note)}</p>` : ""}
            ${
              sec.items?.length
                ? `
              <ul class="bullet-list">
                ${sec.items
                  .map((item) =>
                    typeof item === "string"
                      ? `<li>${escapeHTML(item)}</li>`
                      : `<li>${item.label ? `<strong>${escapeHTML(item.label)}：</strong>` : ""}${escapeHTML(item.text)}</li>`
                  )
                  .join("")}
              </ul>
            `
                : ""
            }
            ${
              sec.table?.headers?.length && sec.table?.rows?.length
                ? `
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr>${sec.table.headers.map((h) => `<th>${escapeHTML(h)}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${sec.table.rows
                      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHTML(cell)}</td>`).join("")}</tr>`)
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
                : ""
            }
          </article>
        `
          )
          .join("")}
      </div>
    `;
  };

  const renderEntryCard = (entry) => {
    const cat = catInfo(entry.category);
    const st = statusInfo(entry.status);
    const isOpen = state.openId === entry.id;
    const sourceHref = safeHref(entry.sourceUrl);
    return `
      <details class="event-card ${cat.card}" id="${escapeHTML(entry.id)}" data-entry-id="${escapeHTML(entry.id)}"${isOpen ? " open" : ""}>
        <summary class="event-summary">
          <div class="event-head-row">
            <span class="pill ${cat.pill}">${escapeHTML(cat.label)}</span>
            <span class="pill pill-date">${escapeHTML(entry.date || "—")}</span>
            <span class="pill ${st.pill}">${escapeHTML(st.label)}</span>
            <span class="expand-hint" aria-hidden="true"></span>
          </div>
          <h2 class="event-title">${escapeHTML(entry.title)}</h2>
          ${entry.verdict || entry.summary ? `<p class="event-verdict">${escapeHTML(entry.verdict || entry.summary)}</p>` : ""}
          ${
            entry.tags?.length
              ? `<div class="event-tags">${entry.tags.map((t) => `<span class="event-tag">#${escapeHTML(t)}</span>`).join("")}</div>`
              : ""
          }
        </summary>
        <div class="event-body">
          <div class="event-meta-strip">
            <span><strong>条目编号：</strong>${escapeHTML(entry.id)}</span>
            ${
              entry.source
                ? `<span><strong>信息来源：</strong>${
                    sourceHref ? `<a href="${escapeHTML(sourceHref)}" target="_blank" rel="noopener noreferrer">${escapeHTML(entry.source)} ↗</a>` : escapeHTML(entry.source)
                  }</span>`
                : ""
            }
            ${entry.validationWindow ? `<span><strong>验证窗口：</strong>${escapeHTML(entry.validationWindow)}</span>` : ""}
            ${entry.falsification ? `<span><strong>证伪条件：</strong>${escapeHTML(entry.falsification)}</span>` : ""}
          </div>
          ${entry.context ? `<div class="event-context"><strong>事件 / 案例背景：</strong>${escapeHTML(entry.context)}</div>` : ""}
          ${renderInterestModules(entry)}
          ${renderGenericSections(entry.sections)}
          ${
            entry.chartWebp
              ? `<figure class="chart-figure"><img src="${escapeHTML(entry.chartWebp)}" alt="${escapeHTML(entry.title)}" loading="lazy"></figure>`
              : ""
          }
          ${
            entry.review && (entry.review.notes || entry.review.actual || entry.review.lesson)
              ? `
            <div class="review-box${entry.status === "falsified" ? " is-falsified" : ""}">
              <div class="review-head">
                <span>事后复盘</span>
                ${entry.review.date ? `<span>${escapeHTML(entry.review.date)}</span>` : ""}
                ${entry.review.outcome ? `<span class="review-pill">${escapeHTML(entry.review.outcome)}</span>` : ""}
                ${entry.review.brierScore != null ? `<span class="review-pill is-brier">Brier ${escapeHTML(Number(entry.review.brierScore).toFixed(4))}</span>` : ""}
                ${entry.review.attributionType ? `<span class="review-pill is-attr">${escapeHTML(entry.review.attributionType)}</span>` : ""}
              </div>
              ${entry.review.actual ? `<p class="review-row"><strong>客观实际结果：</strong>${escapeHTML(entry.review.actual)}</p>` : ""}
              ${entry.review.attribution ? `<p class="review-row"><strong>偏差与逻辑归因：</strong>${escapeHTML(entry.review.attribution)}</p>` : ""}
              ${entry.review.lesson ? `<p class="review-row review-lesson"><strong>方法论修正条：</strong>${escapeHTML(entry.review.lesson)}</p>` : ""}
              ${entry.review.notes ? `<p class="review-row">${escapeHTML(entry.review.notes)}</p>` : ""}
            </div>
          `
              : ""
          }
        </div>
      </details>
    `;
  };

  const renderEmptyLedger = () => `
    <div class="empty-ledger">
      <h2>台账已就绪，等待收录第一条独立事件</h2>
      <p>之后只要你发来具体新闻、政策动向或创业案例，完成分析后会按日期与分类直接入账到这里，方便随时搜索、筛选与事后复盘。</p>
      <div class="template-grid">
        <article class="template-card">
          <span>TEMPLATE 01 · INTEREST ANALYSIS</span>
          <h3>专项新闻 · 利益分析法 2.0</h3>
          <p>完整记录谢林信号真伪过滤、BDM 权力加权博弈矩阵、帕特南双层博弈、泰特洛克基准率与三情景概率，附带验证窗口与证伪条件。</p>
        </article>
        <article class="template-card is-biz">
          <span>TEMPLATE 02 · BUSINESS MODEL</span>
          <h3>创业例子 · 商业模式拆解</h3>
          <p>结构化拆解需求痛点、价值主张、收入引擎与单位经济（UE）、获客杠杆、护城河与脆弱点，并沉淀可复用的决策启示。</p>
        </article>
      </div>
    </div>
  `;

  const render = () => {
    const interestCount = entries.filter((e) => e.category === "interest").length;
    const businessCount = entries.filter((e) => e.category === "business").length;
    const otherCount = entries.filter((e) => !["interest", "business"].includes(e.category)).length;
    const reviewedEntries = entries.filter((e) => e.status === "verified" || e.status === "falsified" || e.review?.notes || e.review?.actual);
    const reviewedCount = reviewedEntries.length;
    const trackingCount = entries.filter((e) => (e.status || "tracking") === "tracking").length;
    const brierVals = reviewedEntries
      .map((e) => (e.review && e.review.brierScore != null ? Number(e.review.brierScore) : NaN))
      .filter((v) => Number.isFinite(v));
    const avgBrier = brierVals.length ? (brierVals.reduce((a, b) => a + b, 0) / brierVals.length).toFixed(4) : "—";
    const verifiedCount = reviewedEntries.filter((e) => e.status === "verified").length;
    const hitRate = reviewedCount ? `${Math.round((verifiedCount / reviewedCount) * 100)}%` : "—";
    const tags = collectTags();
    const visible = filteredEntries();

    root.innerHTML = `
      ${
        entries.length
          ? `
        <div class="calibration-bar" role="region" aria-label="事后复盘校准记分板">
          <div class="cal-item"><span>已复盘 / 总条目</span><strong>${reviewedCount} / ${entries.length}</strong><small>追踪中 ${trackingCount} 条</small></div>
          <div class="cal-item"><span>基准命中率</span><strong>${hitRate}</strong><small>已验证 ${verifiedCount} · 已证伪 ${reviewedEntries.filter((e) => e.status === "falsified").length}</small></div>
          <div class="cal-item"><span>平均 Brier Score</span><strong>${avgBrier}</strong><small>越低越准（瞎猜基准 0.6667）</small></div>
        </div>
        <div class="toolbar" role="region" aria-label="筛选与检索">
          <div class="cat-tabs" role="tablist" aria-label="按分析类型筛选">
            <button type="button" class="cat-tab${state.category === "all" ? " is-active" : ""}" data-cat="all">全部<small>${entries.length}</small></button>
            <button type="button" class="cat-tab${state.category === "interest" ? " is-active" : ""}" data-cat="interest">利益分析<small>${interestCount}</small></button>
            <button type="button" class="cat-tab${state.category === "business" ? " is-active" : ""}" data-cat="business">商业模式<small>${businessCount}</small></button>
            ${otherCount ? `<button type="button" class="cat-tab${state.category === "other" ? " is-active" : ""}" data-cat="other">专项拆解<small>${otherCount}</small></button>` : ""}
          </div>
          <div class="search-wrap">
            <input id="events-search" class="search-input" type="search" value="${escapeHTML(state.query)}" placeholder="搜索事件标题、公司、标签、核心结论或复盘记录…" aria-label="搜索台账">
          </div>
          <select id="events-status" class="status-select" aria-label="按复盘状态筛选">
            <option value="all"${state.status === "all" ? " selected" : ""}>全部状态</option>
            <option value="tracking"${state.status === "tracking" ? " selected" : ""}>追踪中</option>
            <option value="verified"${state.status === "verified" ? " selected" : ""}>已验证</option>
            <option value="falsified"${state.status === "falsified" ? " selected" : ""}>已证伪</option>
            <option value="archived"${state.status === "archived" ? " selected" : ""}>已归档</option>
          </select>
        </div>

        ${
          tags.length
            ? `
          <div class="tag-bar" aria-label="按标签筛选">
            ${tags
              .slice(0, 16)
              .map((tag) => `<button type="button" class="tag-chip${state.tag === tag ? " is-active" : ""}" data-tag="${escapeHTML(tag)}">#${escapeHTML(tag)}</button>`)
              .join("")}
          </div>
        `
            : ""
        }

        <div class="ledger-list">
          ${visible.length ? visible.map(renderEntryCard).join("") : `<div class="unavailable">没有找到匹配的台账记录，请尝试清空筛选条件或更换关键词。</div>`}
        </div>
      `
          : renderEmptyLedger()
      }
    `;

    root.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat") || "all";
        render();
      });
    });

    root.querySelectorAll(".tag-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.getAttribute("data-tag") || "";
        state.tag = state.tag === t ? "" : t;
        render();
      });
    });

    const searchInput = root.querySelector("#events-search");
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.query = event.target.value || "";
        render();
        const nextInput = root.querySelector("#events-search");
        if (nextInput && typeof nextInput.focus === "function") {
          nextInput.focus();
          if (typeof nextInput.setSelectionRange === "function") {
            const len = nextInput.value.length;
            nextInput.setSelectionRange(len, len);
          }
        }
      });
    }

    const statusSelect = root.querySelector("#events-status");
    if (statusSelect) {
      statusSelect.addEventListener("change", (event) => {
        state.status = event.target.value || "all";
        render();
      });
    }

    root.querySelectorAll("details.event-card").forEach((el) => {
      el.addEventListener("toggle", () => {
        if (el.open) {
          state.openId = el.getAttribute("data-entry-id") || "";
        }
      });
    });
  };

  render();
})();
