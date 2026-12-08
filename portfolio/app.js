(() => {
  const root = document.querySelector("#portfolio-root");
  const updatedEl = document.querySelector("#portfolio-updated");
  if (!root) return;

  const data = window.BRASSIVO_PORTFOLIO_DATA;
  if (!data || !Array.isArray(data.allocations)) {
    root.innerHTML = `<p class="unavailable">暂无已发布的动态资产配置模型数据。</p>`;
    return;
  }

  if (updatedEl) updatedEl.textContent = data.updatedAt || data.asOf || "—";

  const escapeHTML = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const fmtPct = (n) => (Number.isFinite(Number(n)) ? `${Number(n).toFixed(1)}%` : "—");

  const gateClass = (code) => {
    if (code === "CASH") return "pill-cash";
    if (code === "PASS") return "pill-pass";
    if (code === "FAIL") return "pill-fail";
    return "pill-reserve";
  };

  const regimeClass = (key) => {
    if (key === "offensive") return "is-offensive";
    if (key === "balanced") return "is-balanced";
    return "is-defensive";
  };

  const activeHoldings = data.allocations.filter((a) => Number(a.weightPct) > 0);
  const equityPct = Number(data.summary?.equityPct ?? 0);
  const cashPct = Number(data.summary?.cashPct ?? 0);

  const regimeTiers = [
    { key: "defensive", title: "防守档（股票 20%–45% / SGOV 55%–80%）", desc: "10Y 美债高位或重大宏观靴子落地前，以 SGOV 吃息守底盘" },
    { key: "balanced", title: "均衡档（股票 50%–75% / SGOV 25%–50%）", desc: "靴子落地、利率企稳，2–4 只双门禁标的落入合理/高性价比区" },
    { key: "offensive", title: "进攻档（股票 75%–90% / SGOV 10%–25%）", desc: "恐慌砸出大面积长坡错杀，常备 ≥10% SGOV，永不加杠杆" }
  ];

  const recKey = data.regime?.key || "defensive";
  const actKey = data.actualRegime?.key || recKey;
  const alignLabel = data.alignment?.label || "";
  const alignStatus = data.alignment?.status || "aligned";

  root.innerHTML = `
    <div class="kpi-strip">
      <div class="kpi-card ${regimeClass(recKey)}">
        <span>★ 大环境适配档位</span>
        <strong>★ ${escapeHTML(data.regime?.label || "防守档")}</strong>
        <small>${escapeHTML(alignLabel || data.regime?.targetBand || "")}</small>
      </div>
      <div class="kpi-card">
        <span>当前权益权重（${escapeHTML(data.actualRegime?.label || "防守档")}）</span>
        <strong>${escapeHTML(fmtPct(equityPct))}</strong>
        <small>活跃权益标的 ${escapeHTML(activeHoldings.filter((a) => a.assetClass === "equity").length)} 只</small>
      </div>
      <div class="kpi-card">
        <span>SGOV / 现金蓄水池</span>
        <strong>${escapeHTML(fmtPct(cashPct))}</strong>
        <small>零久期生息底盘，随时划拨击球区</small>
      </div>
      <div class="kpi-card">
        <span>宏观利率基准</span>
        <strong>${escapeHTML(data.macroAnchor?.us10y || "—")}</strong>
        <small>${escapeHTML(data.macroAnchor?.note || "10Y 美债基准")}</small>
      </div>
    </div>

    <div class="alloc-hero">
      <div class="alloc-bar" role="img" aria-label="当前资产配置比例条">
        ${activeHoldings
          .map((item) => {
            const cls = item.assetClass === "cash" ? "is-cash" : item.ticker === "BRK.A" ? "is-defensive" : "is-equity";
            const w = Math.max(4, Number(item.weightPct) || 0);
            return `<span class="alloc-seg ${cls}" style="width:${w}%">${escapeHTML(item.ticker)} ${escapeHTML(fmtPct(item.weightPct))}</span>`;
          })
          .join("")}
      </div>
      <div class="alloc-legend">
        ${activeHoldings
          .map((item) => {
            const color = item.assetClass === "cash" ? "var(--blue)" : item.ticker === "BRK.A" ? "var(--jade)" : "var(--gold)";
            return `<span><i class="alloc-dot" style="background:${color}"></i><strong>${escapeHTML(item.ticker)}</strong> ${escapeHTML(item.name)}（${escapeHTML(fmtPct(item.weightPct))}）</span>`;
          })
          .join("")}
      </div>
      ${data.regime?.reason ? `
        <div class="regime-verdict is-${escapeHTML(alignStatus)}">
          <strong>★ 当前大环境研判：</strong>${escapeHTML(data.regime.reason)}
          ${alignLabel ? `<span class="align-pill is-${escapeHTML(alignStatus)}">${escapeHTML(alignLabel)}</span>` : ""}
        </div>
      ` : ""}
      <div class="regime-scale">
        ${regimeTiers
          .map((t) => {
            const isRec = recKey === t.key;
            const isAct = actKey === t.key;
            return `
          <div class="regime-tier${isRec ? " is-recommended" : ""}${isAct ? " is-actual" : ""}">
            <div class="regime-badges">
              ${isRec ? `<span class="badge-star">★ 当前大环境适配</span>` : ""}
              ${isAct ? `<span class="badge-actual">● 当前实际仓位（${escapeHTML(fmtPct(equityPct))} 股）</span>` : ""}
            </div>
            <strong>${escapeHTML(t.title)}</strong>
            <span>${escapeHTML(t.desc)}</span>
          </div>`;
          })
          .join("")}
      </div>
    </div>

    <div class="section-heading">
      <span>01 / FACTOR RISK CAPS</span>
      <h2>组合同因子集中度硬上限</h2>
      <small>集中价值投资原则：取消机械单股 40% 限制，单股上限 = 当前宏观总水位上限</small>
    </div>

    <div class="factor-grid">
      ${(data.factorCaps || [])
        .map((f) => {
          const cur = Number(f.currentPct) || 0;
          const cap = Number(f.limitPct) || 100;
          const isMin = f.kind === "min";
          const ok = isMin ? cur >= cap : cur <= cap;
          const ratio = isMin ? Math.min(100, (cur / Math.max(1, cap)) * 100) : Math.min(100, (cur / Math.max(1, cap)) * 100);
          const badgeText = ok ? (isMin ? "达标合规" : `合规 · 余量 ${(cap - cur).toFixed(1)}pp`) : "触发上限警报";
          return `
          <article class="factor-card">
            <div class="factor-top">
              <strong>${escapeHTML(f.label)}</strong>
              <span class="factor-badge ${ok ? "is-ok" : "is-warn"}">${escapeHTML(badgeText)}</span>
            </div>
            <div class="factor-nums">
              <b>${escapeHTML(fmtPct(cur))}</b>
              <span>${isMin ? `下限 ≥ ${escapeHTML(fmtPct(cap))}` : `硬上限 ≤ ${escapeHTML(fmtPct(cap))}`}</span>
            </div>
            <div class="meter${ok ? "" : " is-warn"}" aria-hidden="true"><span style="width:${ratio}%"></span></div>
            <p class="factor-note">${escapeHTML(f.members || "")}${f.note ? ` · ${escapeHTML(f.note)}` : ""}</p>
          </article>`;
        })
        .join("")}
    </div>

    <div class="section-heading">
      <span>02 / UNIFIED ASSET POOL</span>
      <h2>SA 自选美股池与 SGOV 配置权重表</h2>
      <small>点击标的直达 /radar/ 全景研判 · 仅显示模型权重（%）</small>
    </div>

    <div class="table-wrap">
      <table class="port-table">
        <thead>
          <tr>
            <th>标的</th>
            <th>组合角色 / 因子</th>
            <th>双门禁状态</th>
            <th>当前权重</th>
            <th>单股上限（随总水位）</th>
            <th>可用剩余空间</th>
            <th>四维得分 / 击球区</th>
          </tr>
        </thead>
        <tbody>
          ${(() => {
            const totalEquityCap = recKey === "offensive" ? 90 : recKey === "balanced" ? 75 : 45;
            const totalEquityRoom = Math.max(0, totalEquityCap - equityPct);
            return data.allocations
              .map((a) => {
                const cur = Number(a.weightPct) || 0;
                const cap = a.maxWeightPct != null ? Number(a.maxWeightPct) : null;
                const room = cap != null ? (cap <= 0 ? 0 : Math.max(0, Math.min(cap - cur, totalEquityRoom))) : null;
                const tickerCell = a.radarLink
                  ? `<a class="ticker-link" href="${escapeHTML(a.radarLink)}">${escapeHTML(a.ticker)} ↗</a>`
                  : `<strong>${escapeHTML(a.ticker)}</strong>`;
                return `
                <tr>
                  <td>${tickerCell}<span class="stock-sub">${escapeHTML(a.name)}</span></td>
                  <td>${escapeHTML(a.role || "—")}</td>
                  <td><span class="pill ${gateClass(a.gateCode)}">${escapeHTML(a.gateLabel || "—")}</span></td>
                  <td class="num"><strong>${escapeHTML(fmtPct(cur))}</strong></td>
                  <td class="num">${cap != null ? escapeHTML(fmtPct(cap)) : "动态蓄水池"}</td>
                  <td class="num">${room != null ? `${room.toFixed(1)}pp` : "—"}</td>
                  <td>${escapeHTML(a.radarStatus || "—")}</td>
                </tr>`;
              })
              .join("");
          })()}
        </tbody>
      </table>
    </div>

    <div class="section-heading">
      <span>03 / EVENT-DRIVEN TRIGGERS</span>
      <h2>双轨调仓事件触发清单（周六定锚 + 事件驱动）</h2>
      <small>不赌消息前，只在事件落地或极端击球区触线后分批执行</small>
    </div>

    <div class="table-wrap">
      <table class="port-table">
        <thead>
          <tr>
            <th>预计日期</th>
            <th>触发事件</th>
            <th>类型</th>
            <th>预设条件与比例调整预案（纯 % 口径）</th>
          </tr>
        </thead>
        <tbody>
          ${(data.eventTriggers || [])
            .map(
              (ev) => `
            <tr>
              <td class="num"><strong>${escapeHTML(ev.date)}</strong></td>
              <td><strong>${escapeHTML(ev.event)}</strong></td>
              <td><span class="pill pill-cash">${escapeHTML(ev.kind || "事件窗口")}</span></td>
              <td>${escapeHTML(ev.plan)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="two-col">
      <article class="panel-box">
        <h3>下单前 30 秒「4 问熔断检查」</h3>
        <ul class="check-list">
          <li><strong>门禁过了吗？</strong> 双门禁未过标的（如治理/SEC 风险未出清）可买上限严格为 0%，价格绝不拯救门禁失败标的。</li>
          <li><strong>进击球区了吗？</strong> 10% 私人折现率反向 DCF 隐含回报 ≥10%，且严禁在任一周期 RSI ≥70 超买时追高。</li>
          <li><strong>是事件落地后吗？</strong> 绝不赌 FOMC 或财报前，只在事件落地、确认利率与盘面方向后分 2–3 批执行。</li>
          <li><strong>三道红线全合规吗？</strong> 成交后权益总水位（即单股集中上限：防守 ≤45% / 均衡 ≤75% / 进攻 ≤90%）、硬件/关税子因子（≤35%）与 SGOV 现金安全垫下限全部合规，且绝不加杠杆。</li>
        </ul>
      </article>
      <article class="panel-box">
        <h3>全站投研框架闭环关联</h3>
        <ul class="check-list">
          <li><strong>宏观定水位：</strong> 由「市场焦点」利益分析 2.0 与 10Y 美债决定防守 / 均衡 / 进攻总水位。</li>
          <li><strong>选股定击球区：</strong> 由「自选股研究」SA Watchlist 五步慢变量与 10% 反向 DCF 锁定买点。</li>
          <li><strong>边际交叉验证：</strong> 由「EPS 修正」与「独立事件分析」追踪盈利预期与突发博弈催化。</li>
          <li><strong>不为清单铁律：</strong> 不加杠杆、不做空、不碰能力圈外、不买门禁未过标的、不追高。</li>
        </ul>
        <div class="flow-links">
          <a href="/media/">市场焦点 ↗</a>
          <a href="/radar/">自选股研究 ↗</a>
          <a href="/events/">独立事件分析 ↗</a>
          <a href="/eps/">EPS 修正 ↗</a>
        </div>
      </article>
    </div>
  `;
})();
