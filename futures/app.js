(function () {
  "use strict";

  const root = document.getElementById("futures-root");
  const DATA = window.BRASSIVO_FUTURES_DATA;

  if (!DATA) {
    root.innerHTML = '<p class="unavailable">未找到期货模拟看板数据（futures-data.js）。</p>';
    return;
  }

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const fmtMoney = (n, sym) => {
    const num = Number(n || 0);
    return sym + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const fmtSignedMoney = (n, sym) => {
    const num = Number(n || 0);
    const sign = num >= 0 ? "+" : "-";
    return sign + sym + Math.abs(num).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  function dirClass(allowed) {
    if (allowed === "long_only") return "is-long";
    if (allowed === "short_only") return "is-short";
    return "is-none";
  }

  function dirLabel(allowed) {
    if (allowed === "long_only") return "边际转强 · 只逢低做多";
    if (allowed === "short_only") return "边际转弱 · 只逢高做空";
    return "噪声区 · 不新开仓";
  }

  function buildSparkline(series) {
    if (!series || series.length < 2) {
      return '<div class="spark-axis"><span>暂无走势</span></div>';
    }
    const w = 320, h = 46, padX = 4, padY = 6;
    const scores = series.map((d) => Number(d.score));
    const minV = Math.min(30, ...scores, 50) - 2;
    const maxV = Math.max(60, ...scores, 50) + 2;
    const xAt = (i) => padX + (i / (series.length - 1)) * (w - padX * 2);
    const yAt = (v) => padY + ((maxV - v) / (maxV - minV || 1)) * (h - padY * 2);

    const pts = series.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.score).toFixed(1)}`).join(" ");
    const y50 = yAt(50).toFixed(1);
    const lastX = xAt(series.length - 1).toFixed(1);
    const lastY = yAt(series[series.length - 1].score).toFixed(1);

    return `
      <svg class="spark-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
        <line x1="${padX}" y1="${y50}" x2="${w - padX}" y2="${y50}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3" />
        <polyline fill="none" stroke="#1d4ed8" stroke-width="1.8" points="${pts}" />
        <circle cx="${lastX}" cy="${lastY}" r="3" fill="#1d4ed8" />
      </svg>
      <div class="spark-axis">
        <span>${esc(series[0].label.split(" ")[0])}</span>
        <span>虚线 = 50（仅水平参考）</span>
        <span>${esc(series[series.length - 1].label)}</span>
      </div>
    `;
  }

  function buildEquityCurve(curve, baseVal, color) {
    if (!curve || curve.length < 2) {
      return '<div class="empty-box">暂无曲线数据</div>';
    }
    const w = 520, h = 150, padX = 12, padY = 14;
    const vals = curve.map((d) => Number(d.equity));
    const minV = Math.min(baseVal, ...vals);
    const maxV = Math.max(baseVal, ...vals);
    const span = Math.max(maxV - minV, baseVal * 0.005);
    const lo = minV - span * 0.12;
    const hi = maxV + span * 0.12;
    const xAt = (i) => padX + (i / (curve.length - 1)) * (w - padX * 2);
    const yAt = (v) => padY + ((hi - v) / (hi - lo || 1)) * (h - padY * 2);

    const pts = curve.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.equity).toFixed(1)}`).join(" ");
    const areaPts = `${padX},${h - padY} ${pts} ${xAt(curve.length - 1).toFixed(1)},${h - padY}`;
    const yBase = yAt(baseVal).toFixed(1);
    const circles = curve
      .map(
        (d, i) =>
          `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(d.equity).toFixed(1)}" r="3.5" fill="${color}"><title>${esc(d.date)}: ${Number(d.equity).toLocaleString("en-US")}</title></circle>`
      )
      .join("");

    return `
      <svg class="curve-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <line x1="${padX}" y1="${yBase}" x2="${w - padX}" y2="${yBase}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,4" />
        <polygon fill="${color}" fill-opacity="0.08" points="${areaPts}" />
        <polyline fill="none" stroke="${color}" stroke-width="2.2" points="${pts}" />
        ${circles}
      </svg>
      <div class="curve-axis">
        <span>${esc(curve[0].date)}</span>
        <span>本金基线 ${Number(baseVal).toLocaleString("en-US")}</span>
        <span>${esc(curve[curve.length - 1].date)}</span>
      </div>
    `;
  }

  function renderSignalCard(c) {
    const cls = dirClass(c.allowedDirection);
    const deltaVal = Number(c.delta || 0);
    const deltaStr = (deltaVal >= 0 ? "+" : "") + deltaVal.toFixed(1);
    const clamped = Math.max(-15, Math.min(15, deltaVal));
    const pct = ((clamped + 15) / 30) * 100;

    const playersHtml =
      c.players && c.players.length
        ? `<ul>${c.players.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
        : "";

    return `
      <article class="sig-card">
        <div class="sig-head">
          <div class="sig-title-wrap">
            <span class="sig-title c-${esc(c.instrument)}">${esc(c.title)}</span>
            <span class="sig-contract">${esc(c.contract)}</span>
          </div>
          <span class="sig-date">${esc(c.pageDate)} 打分</span>
        </div>
        <div class="sig-sub">${esc(c.subtitle)}</div>

        <div class="sig-score-row">
          <span class="sig-delta-label">Δ 边际</span>
          <span class="sig-delta ${cls}">${esc(deltaStr)}</span>
          <span class="sig-level">BDM 水平 <b>${c.bdmScore != null ? Number(c.bdmScore).toFixed(1) : "—"}</b></span>
        </div>
        <div class="sig-verdict">${esc(c.verdict)}</div>

        <div class="gauge-wrap">
          <div class="gauge-labels">
            <span>Δ -15 空</span>
            <span>0 · ±0.5 噪声区</span>
            <span>多 +15</span>
          </div>
          <div class="gauge-track">
            <div class="gauge-noise"></div>
            <div class="gauge-mid"></div>
            <div class="gauge-dot ${cls}" style="left:${pct.toFixed(2)}%"></div>
          </div>
        </div>

        <div class="sig-action ${cls}">${dirLabel(c.allowedDirection)}</div>
        <div class="sig-budget">${esc(c.budgetText)}</div>
        ${c.note ? `<div class="sig-note">${esc(c.note)}</div>` : ""}

        <div class="spark-wrap">
          ${buildSparkline(c.series)}
        </div>

        <details class="sig-details">
          <summary>打分依据摘要</summary>
          <div class="sig-details-body">
            <div>前一期同时间段 BDM：<b>${c.prevScore != null ? c.prevScore : "—"}</b>；页面环比变化：<b>${c.pageDelta != null ? (c.pageDelta >= 0 ? "+" : "") + c.pageDelta : "—"}</b></div>
            ${c.summary ? `<p style="margin:6px 0 0">${esc(c.summary)}</p>` : ""}
            ${playersHtml}
          </div>
        </details>
      </article>
    `;
  }

  function render() {
    const cme = DATA.accounts.cme;
    const ifAcc = DATA.accounts.if;
    const filledTrades = (DATA.trades || []).filter((t) => t.isFilled);

    const posRows = (DATA.positions || [])
      .map(
        (p) => `
        <tr>
          <td>${esc(p.trade_id)}</td>
          <td><b>${esc(p.instrument)}</b> (${esc(p.contract)})</td>
          <td>${esc(p.direction)}</td>
          <td class="num">${esc(p.contracts)}</td>
          <td class="num">${esc(p.entry_price)}</td>
          <td class="num">${esc(p.stop_price)}</td>
          <td class="num">${esc(p.target_price)}</td>
          <td>${esc(p.entry_time_bjt)}</td>
        </tr>`
      )
      .join("");

    const orderRows = (DATA.workingOrders || [])
      .map(
        (o) => `
        <tr>
          <td>${esc(o.order_id)}</td>
          <td><b>${esc(o.instrument)}</b> (${esc(o.contract)})</td>
          <td>LIMIT ${esc(o.direction)}</td>
          <td class="num">${esc(o.contracts)}</td>
          <td class="num">${esc(o.price)}</td>
          <td class="num">${esc(o.stop_price)}</td>
          <td class="num">${esc(o.target_price)}</td>
          <td>${esc(o.created_at)}</td>
        </tr>`
      )
      .join("");

    const lbRows = (DATA.leaderboard.strategies || [])
      .map((s) => {
        const rCls = s.totalR >= 0 ? "pnl-pos" : "pnl-neg";
        const liveTag = s.isLive ? '<span class="live-badge">● 实盘中</span>' : "";
        const obsTag = s.trades < 30 ? '<span class="obs-badge">&lt;30笔未判定</span>' : "";
        return `
          <tr class="${s.isLive ? "is-live" : ""}">
            <td class="num">${s.rank}</td>
            <td><code>${esc(s.strategy)}</code>${liveTag}${obsTag}</td>
            <td class="num ${rCls}">${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R</td>
            <td class="num">${s.trades}</td>
            <td class="num">${esc(s.winRate)}</td>
            <td class="num">${esc(s.cmePnl)}</td>
            <td class="num">${esc(s.ifPnl)}</td>
            <td class="num">${s.maxDdR.toFixed(2)}R</td>
          </tr>`;
      })
      .join("");

    const tradeRows = filledTrades
      .map((t) => {
        const pnlCls = (t.netPnlUsd || 0) >= 0 ? "pnl-pos" : "pnl-neg";
        const rStr = t.rMultiple != null ? (t.rMultiple >= 0 ? "+" : "") + Number(t.rMultiple).toFixed(2) + "R" : "—";
        const pnlStr = t.netPnlUsd != null ? fmtSignedMoney(t.netPnlUsd, "$") : "—";
        return `
          <tr>
            <td>${esc(t.date)}</td>
            <td><code>${esc(t.tradeId)}</code></td>
            <td>${esc(t.instrument)} (${esc(t.contract)})</td>
            <td>${esc(t.direction)}</td>
            <td class="num">${esc(t.contracts)}</td>
            <td class="num">${esc(t.entryPrice)} → ${esc(t.exitPrice)}</td>
            <td class="num ${pnlCls}">${pnlStr}</td>
            <td class="num ${pnlCls}">${rStr}</td>
            <td>${esc(t.exitReason)}</td>
          </tr>`;
      })
      .join("");

    const reviewsHtml = (DATA.reviews || [])
      .map(
        (rv) => `
        <details class="review-item">
          <summary>${esc(rv.date)} · ${esc(rv.title)}</summary>
          <pre class="review-pre">${esc(rv.content)}</pre>
        </details>`
      )
      .join("");

    root.innerHTML = `
      <div class="top-meta-bar">
        <div class="top-meta-text">
          模拟盘 · CME 本金 $100,000 · 沪深300本金 ¥1,000,000 · 美盘五品种 + 沪深300 · ${esc(DATA.executionMode)} · 策略 <b>${esc(DATA.strategyVersion)}</b> · 看板同步 ${esc(DATA.generatedAtBjt)}（北京） · CME 权益记至 ${esc(cme.lastDate)} · 沪深300权益记至 ${esc(ifAcc.lastDate)}
        </div>
        <a class="action-pill" href="/radar/" target="_blank" rel="noopener">查看 Radar BDM 源页 ↗</a>
      </div>

      <div class="top-sub-meta">打分上次拉取 · ${esc(DATA.signals.fetchedAtBjt)}（北京）</div>

      <section class="signal-grid" aria-label="六品种 BDM 边际信号">
        ${(DATA.signals.cards || []).map(renderSignalCard).join("")}
      </section>

      <div class="signal-footnote">
        打分来源 <a href="/radar/">brassivo.com/radar/</a> · 页面标注同步 ${esc(DATA.signals.updatedAt || "—")} · 六品种同一边际规则（v2.0）：Δ = 最新分 − 昨日同一时段分，Δ &gt; +0.5 只做多、Δ &lt; −0.5 只做空、|Δ| ≤ 0.5 噪声区不开仓；50 不再作多空分界，BDM 水平只作背景。
      </div>

      <div class="sec-head">
        <h2>模拟账户与双账户资金曲线</h2>
        <span>CME 美元账户与沪深300 人民币账户分开核算</span>
      </div>

      <section class="acct-grid">
        <div class="acct-card">
          <div class="acct-top">
            <span class="acct-name">CME 模拟账户（USD · 五品种微型合约）</span>
            <span class="acct-eq">${fmtMoney(cme.equity, "$")}</span>
          </div>
          <div class="acct-kpis">
            <span>累计盈亏 <b class="${cme.cumPnl >= 0 ? "pos" : "neg"}">${fmtSignedMoney(cme.cumPnl, "$")}</b></span>
            <span>峰值 ${fmtMoney(cme.peak, "$")}</span>
            <span>回撤 ${cme.drawdownPct.toFixed(2)}%</span>
            <span>连亏 ${cme.consecLosses}</span>
          </div>
          ${buildEquityCurve(DATA.cmeCurve, cme.initial, "#1d4ed8")}
        </div>

        <div class="acct-card">
          <div class="acct-top">
            <span class="acct-name">沪深300 模拟账户（CNY · IF 主力合约）</span>
            <span class="acct-eq">${fmtMoney(ifAcc.equity, "¥")}</span>
          </div>
          <div class="acct-kpis">
            <span>累计盈亏 <b class="${ifAcc.cumPnl >= 0 ? "pos" : "neg"}">${fmtSignedMoney(ifAcc.cumPnl, "¥")}</b></span>
            <span>峰值 ${fmtMoney(ifAcc.peak, "¥")}</span>
            <span>回撤 ${ifAcc.drawdownPct.toFixed(2)}%</span>
            <span>连亏 ${ifAcc.consecLosses}</span>
          </div>
          ${buildEquityCurve(DATA.ifCurve, ifAcc.initial, "#b44b22")}
        </div>
      </section>

      <div class="sec-head">
        <h2>影子策略锦标赛排行榜</h2>
        <span>截至 ${esc(DATA.leaderboard.asOfDate)} · 第一代冻结 ${esc(DATA.leaderboard.freezePeriod)} · 仅 S10 为实盘孪生</span>
      </div>

      <section class="panel">
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th class="num">排名</th>
                <th>策略</th>
                <th class="num">总 R</th>
                <th class="num">笔数</th>
                <th class="num">胜率</th>
                <th class="num">CME 盈亏 ($)</th>
                <th class="num">IF 盈亏 (¥)</th>
                <th class="num">最大回撤 (R)</th>
              </tr>
            </thead>
            <tbody>${lbRows || '<tr><td colspan="8" class="empty-box">暂无排行数据</td></tr>'}</tbody>
          </table>
        </div>
      </section>

      <div class="sec-head">
        <h2>当前持仓与活动挂单</h2>
        <span>本地纯记账账本实时同步</span>
      </div>

      <section class="panel">
        ${
          posRows || orderRows
            ? `<div class="table-scroll"><table>
                <thead><tr><th>编号</th><th>品种</th><th>方向</th><th class="num">手数</th><th class="num">价格</th><th class="num">止损</th><th class="num">止盈</th><th>时间</th></tr></thead>
                <tbody>${posRows}${orderRows}</tbody>
              </table></div>`
            : '<div class="empty-box">当前双账户空仓，无活动挂单（保证金占用 $0 / ¥0）。</div>'
        }
      </section>

      <details class="fold-panel">
        <summary>
          <span>逐笔交易台账（已成交 ${filledTrades.length} 笔）</span>
          <small>点击展开全部历史记录</small>
        </summary>
        <div class="fold-inner table-scroll">
          <table>
            <thead>
              <tr>
                <th>日期</th>
                <th>单号</th>
                <th>品种</th>
                <th>方向</th>
                <th class="num">手数</th>
                <th class="num">入场 → 出场</th>
                <th class="num">净盈亏 (USD口径)</th>
                <th class="num">R 倍数</th>
                <th>出场原因</th>
              </tr>
            </thead>
            <tbody>${tradeRows || '<tr><td colspan="9" class="empty-box">暂无已成交交易</td></tr>'}</tbody>
          </table>
        </div>
      </details>

      <details class="fold-panel">
        <summary>
          <span>每日复盘（${(DATA.reviews || []).length} 篇）</span>
          <small>按日期倒序，点击展开</small>
        </summary>
        <div class="fold-inner">
          ${reviewsHtml || '<div class="empty-box">暂无复盘记录</div>'}
        </div>
      </details>
    `;
  }

  render();
})();
