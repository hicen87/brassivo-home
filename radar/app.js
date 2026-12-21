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
    detailOpen: Boolean(initialHash),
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

  const formatDelta = (delta) => {
    if (delta == null || !Number.isFinite(Number(delta))) return "";
    const n = Number(delta);
    if (n > 0) return `▲ +${n.toFixed(1)}`;
    if (n < 0) return `▼ ${n.toFixed(1)}`;
    return "→ 0.0";
  };

  const deltaClass = (delta) => {
    if (delta == null || !Number.isFinite(Number(delta))) return "is-flat";
    const n = Number(delta);
    if (n > 0) return "is-up";
    if (n < 0) return "is-down";
    return "is-flat";
  };

  const parsePriceNum = (v) => {
    if (v == null) return null;
    if (typeof v === "number") return Number.isFinite(v) ? v : null;
    const m = String(v).replace(/,/g, "").match(/([0-9]+(?:\.[0-9]+)?)/);
    return m ? Number(m[1]) : null;
  };

  const detectCurrency = (ticker, priceStr) => {
    const s = String(priceStr || "");
    if (s.includes("HK$")) return "HK$";
    if (s.includes("¥") || /^(SHA|SHE):/i.test(String(ticker || ""))) return "¥";
    if (/^HKG:/i.test(String(ticker || ""))) return "HK$";
    return "$";
  };

  const formatShortPrice = (val, ccy = "$") => {
    if (val == null || !Number.isFinite(val)) return "—";
    if (val >= 100000) return `${ccy}${(val / 1000).toFixed(0)}k`;
    if (val >= 1000) return `${ccy}${Math.round(val).toLocaleString("en-US")}`;
    return `${ccy}${val.toFixed(val >= 100 ? 1 : 2)}`;
  };

  const renderBdmPriceOverlayChart = ({
    title,
    points,
    bdmDelta,
    prevDate,
    prevBdmScore,
    fourDimDelta,
    currency = "$",
    priceLabel = "标的现价",
    isNew = false,
    extraMarginTop = false,
  }) => {
    const list = (Array.isArray(points) ? points : []).filter((p) => p && p.date);
    if (!list.length) return "";

    const bdmVals = list.map((p) => (p.bdmScore != null ? Number(p.bdmScore) : null)).filter((v) => v != null && Number.isFinite(v));
    const priceVals = list.map((p) => parsePriceNum(p.price)).filter((v) => v != null && Number.isFinite(v));
    const hasPrice = priceVals.length >= 1;

    let pricePctDelta = null;
    if (priceVals.length >= 2) {
      const pCurr = priceVals[priceVals.length - 1];
      const pPrev = priceVals[priceVals.length - 2];
      if (pPrev > 0) pricePctDelta = Number((((pCurr - pPrev) / pPrev) * 100).toFixed(2));
    }

    const W = 760;
    const H = 216;
    const padL = 44;
    const padR = hasPrice ? 62 : 24;
    const padT = 26;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const bMinRaw = bdmVals.length ? Math.min(...bdmVals) : 35;
    const bMaxRaw = bdmVals.length ? Math.max(...bdmVals) : 65;
    const bMin = Math.max(0, Math.floor((Math.min(bMinRaw, 40) - 5) / 5) * 5);
    const bMax = Math.min(100, Math.ceil((Math.max(bMaxRaw, 60) + 5) / 5) * 5);
    const bSpan = Math.max(10, bMax - bMin);

    let pMin = 0;
    let pMax = 100;
    let pSpan = 100;
    if (hasPrice) {
      const rawMin = Math.min(...priceVals);
      const rawMax = Math.max(...priceVals);
      const pad = Math.max((rawMax - rawMin) * 0.22, rawMax * 0.015, 0.5);
      pMin = Math.max(0, rawMin - pad);
      pMax = rawMax + pad;
      pSpan = Math.max(0.01, pMax - pMin);
    }

    const xOf = (i) => (list.length === 1 ? padL + plotW / 2 : padL + (i / (list.length - 1)) * plotW);
    const yBdm = (v) => padT + plotH - ((v - bMin) / bSpan) * plotH;
    const yPrice = (v) => padT + plotH - ((v - pMin) / pSpan) * plotH;

    const ticks = [0, 0.333, 0.667, 1];
    const gridSvg = ticks.map((t) => {
      const y = padT + plotH - t * plotH;
      const bVal = bMin + t * bSpan;
      const pVal = pMin + t * pSpan;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />
        <text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" class="ov-axis-bdm">${bVal.toFixed(0)}</text>
        ${hasPrice ? `<text x="${W - padR + 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="start" class="ov-axis-price">${escapeHTML(formatShortPrice(pVal, currency))}</text>` : ""}
      `;
    }).join("");

    const ref50Svg = (50 > bMin && 50 < bMax)
      ? `<line x1="${padL}" y1="${yBdm(50).toFixed(1)}" x2="${W - padR}" y2="${yBdm(50).toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4" />`
      : "";

    const priceCoords = [];
    list.forEach((p, i) => {
      const pv = parsePriceNum(p.price);
      if (pv != null) priceCoords.push({ i, x: xOf(i), y: yPrice(pv), v: pv, date: p.date });
    });
    let pricePathSvg = "";
    if (priceCoords.length >= 2) {
      const pts = priceCoords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
      const areaPts = `${priceCoords[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} ${pts} ${priceCoords[priceCoords.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)}`;
      pricePathSvg = `
        <polygon points="${areaPts}" fill="#d97706" fill-opacity="0.08" />
        <polyline fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
      `;
    }

    const bdmCoords = [];
    list.forEach((p, i) => {
      if (p.bdmScore != null && Number.isFinite(Number(p.bdmScore))) {
        const bv = Number(p.bdmScore);
        const prevB = bdmCoords.length ? bdmCoords[bdmCoords.length - 1].v : null;
        const delta = prevB != null ? Number((bv - prevB).toFixed(1)) : null;
        bdmCoords.push({ i, x: xOf(i), y: yBdm(bv), v: bv, delta, date: p.date, price: parsePriceNum(p.price) });
      }
    });
    let bdmPathSvg = "";
    if (bdmCoords.length >= 2) {
      const pts = bdmCoords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
      bdmPathSvg = `<polyline fill="none" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />`;
    }

    const compactLabels = list.length > 7;
    const priceDotsSvg = priceCoords.map((c, idx) => {
      const showLbl = !compactLabels || idx === 0 || idx === priceCoords.length - 1;
      const bdmHit = bdmCoords.find((b) => b.i === c.i);
      const below = bdmHit && Math.abs(bdmHit.y - c.y) < 22 && c.y >= bdmHit.y;
      const dy = below ? 15 : (c.y < padT + 18 ? 15 : -9);
      return `
        <g class="ov-pt">
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.6" fill="#ffffff" stroke="#d97706" stroke-width="2">
            <title>${escapeHTML(c.date)} · ${escapeHTML(priceLabel)} ${escapeHTML(formatShortPrice(c.v, currency))}</title>
          </circle>
          ${showLbl ? `<text x="${c.x.toFixed(1)}" y="${(c.y + dy).toFixed(1)}" text-anchor="middle" class="ov-lbl-price">${escapeHTML(formatShortPrice(c.v, currency))}</text>` : ""}
        </g>
      `;
    }).join("");

    const bdmDotsSvg = bdmCoords.map((c, idx) => {
      const showLbl = !compactLabels || idx === 0 || idx === bdmCoords.length - 1 || (c.delta != null && Math.abs(c.delta) >= 2);
      const isLast = idx === bdmCoords.length - 1;
      const dy = c.y < padT + 20 ? 17 : -10;
      const deltaStr = !compactLabels && c.delta != null ? ` (${c.delta > 0 ? "+" : ""}${c.delta.toFixed(1)})` : "";
      const tip = `${c.date} · BDM ${c.v.toFixed(1)}${c.delta != null ? ` (${formatDelta(c.delta)})` : ""}${c.price != null ? ` · ${priceLabel} ${formatShortPrice(c.price, currency)}` : ""}`;
      return `
        <g class="ov-pt">
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${isLast ? 4.8 : 3.8}" fill="#15803d" stroke="#ffffff" stroke-width="1.5">
            <title>${escapeHTML(tip)}</title>
          </circle>
          ${showLbl ? `<text x="${c.x.toFixed(1)}" y="${(c.y + dy).toFixed(1)}" text-anchor="middle" class="ov-lbl-bdm${isLast ? " is-latest" : ""}">${c.v.toFixed(1)}${escapeHTML(deltaStr)}</text>` : ""}
        </g>
      `;
    }).join("");

    const formatSlotLabel = (d) => {
      const s = String(d || "");
      const m = s.match(/^\d{4}-(\d{2}-\d{2})(?:\s+(AM|PM))?$/);
      if (!m) return s.slice(5);
      if (m[2] === "AM") return `${m[1]}早`;
      if (m[2] === "PM") return `${m[1]}晚`;
      return m[1];
    };

    const xLabelsSvg = list.map((p, i) => {
      const step = list.length > 9 ? Math.ceil(list.length / 7) : 1;
      if (i !== 0 && i !== list.length - 1 && i % step !== 0) return "";
      return `<text x="${xOf(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="ov-axis-date">${escapeHTML(formatSlotLabel(p.date))}</text>`;
    }).join("");

    let rightPill = "";
    if (isNew || list.length <= 1) {
      rightPill = `<span class="bdm-delta-pill is-flat">首期基线建档 · 下期更新起连线叠加对比</span>`;
    } else {
      const parts = [];
      if (fourDimDelta != null) parts.push(`四维 ${formatDelta(fourDimDelta)}`);
      if (bdmDelta != null) parts.push(`BDM 边际 ${formatDelta(bdmDelta)}`);
      if (pricePctDelta != null) parts.push(`现价 ${pricePctDelta > 0 ? "+" : ""}${pricePctDelta.toFixed(2)}%`);
      const refTxt = prevDate ? `（较 ${formatSlotLabel(prevDate)}${prevBdmScore != null ? ` · ${Number(prevBdmScore).toFixed(1)}` : ""}）` : "";
      rightPill = `<span class="bdm-delta-pill ${deltaClass(bdmDelta)}">${escapeHTML(parts.join(" ｜ "))}${escapeHTML(refTxt)}</span>`;
    }

    return `
      <div class="bdm-ledger-strip ov-chart-card"${extraMarginTop ? ' style="margin-top:12px"' : ""}>
        <div class="bdm-ledger-head">
          <div class="ov-title-wrap">
            <span>${escapeHTML(title)}</span>
            <div class="ov-legend" aria-label="图例">
              <span class="ov-leg-item"><i class="ov-leg-line is-bdm"></i>BDM 博弈均衡（左轴）</span>
              ${hasPrice ? `<span class="ov-leg-item"><i class="ov-leg-line is-price"></i>${escapeHTML(priceLabel)}（右轴 · ${escapeHTML(currency)}）</span>` : ""}
            </div>
          </div>
          ${rightPill}
        </div>
        <div class="ov-svg-wrap">
          <svg class="ov-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHTML(title)}">
            ${gridSvg}
            ${ref50Svg}
            ${pricePathSvg}
            ${bdmPathSvg}
            ${priceDotsSvg}
            ${bdmDotsSvg}
            ${xLabelsSvg}
          </svg>
        </div>
      </div>
    `;
  };

  const getStockHistory = (ticker, weekIdx) => {
    const tk = String(ticker || "").toUpperCase();
    const byDate = new Map();
    for (let i = weeks.length - 1; i >= weekIdx; i--) {
      const w = weeks[i];
      const hit = (w.stocks || []).find((s) => String(s.ticker || "").toUpperCase() === tk);
      if (hit) {
        const weeklyPrice = parsePriceNum(hit.price);
        if (i === 0 && Array.isArray(hit.dailyHistory) && hit.dailyHistory.length && hit.dailyScoreDate && hit.dailyScoreDate > w.date) {
          if (hit.weeklyBase && (hit.weeklyBase.fourDimScore != null || hit.weeklyBase.bdmScore != null)) {
            byDate.set(w.date, {
              date: w.date,
              fourDimScore: hit.weeklyBase.fourDimScore ?? null,
              bdmScore: hit.weeklyBase.bdmScore ?? null,
              price: weeklyPrice,
              isDaily: false,
            });
          }
          for (const d of hit.dailyHistory) {
            if (d?.date) {
              byDate.set(d.date, {
                date: d.date,
                fourDimScore: d.fourDimScore ?? null,
                bdmScore: d.bdmScore ?? null,
                price: parsePriceNum(d.price) ?? weeklyPrice,
                isDaily: true,
              });
            }
          }
        } else {
          byDate.set(w.date, {
            date: w.date,
            fourDimScore: hit.fourDimScore ?? null,
            bdmScore: hit.bdmScore ?? null,
            price: weeklyPrice,
            isDaily: false,
          });
        }
      }
    }
    const historyAsc = [...byDate.values()]
      .sort((a, b) => String(a.date).localeCompare(String(b.date)))
      .slice(-16);
    let fourDimDelta = null;
    let bdmDelta = null;
    let prevDate = "";
    let prevBdmScore = null;
    if (historyAsc.length >= 2) {
      const curr = historyAsc[historyAsc.length - 1];
      const prev = historyAsc[historyAsc.length - 2];
      prevDate = prev.date;
      prevBdmScore = prev.bdmScore;
      if (curr.fourDimScore != null && prev.fourDimScore != null) {
        fourDimDelta = Number((curr.fourDimScore - prev.fourDimScore).toFixed(1));
      }
      if (curr.bdmScore != null && prev.bdmScore != null) {
        bdmDelta = Number((curr.bdmScore - prev.bdmScore).toFixed(1));
      }
    }
    return { historyAsc, fourDimDelta, bdmDelta, prevDate, prevBdmScore, isNew: historyAsc.length <= 1 };
  };

  const renderStockLedgerStrip = (stock, weekIdx) => {
    const histInfo = getStockHistory(stock.ticker, weekIdx);
    const hist = histInfo.historyAsc;
    if (!hist.length) return "";
    const ccy = detectCurrency(stock.ticker, stock.price);
    const title = stock.dailyScoreDate
      ? `BDM 博弈均衡 × 股价双轴走势（持仓日频快变量 · 截至 ${stock.dailyScoreDate} · 共 ${hist.length} 期）`
      : `BDM 博弈均衡 × 股价双轴走势（周度追踪 · 共 ${hist.length} 期）`;
    return renderBdmPriceOverlayChart({
      title,
      points: hist,
      bdmDelta: histInfo.bdmDelta,
      prevDate: histInfo.prevDate,
      prevBdmScore: histInfo.prevBdmScore,
      fourDimDelta: histInfo.fourDimDelta,
      currency: ccy,
      priceLabel: `${stock.ticker} 股价`,
      isNew: histInfo.isNew,
      extraMarginTop: true,
    });
  };

  const extractBdmWeight = (text) => {
    const m = String(text || "").match(/(?:有效)?权重\s*[：:=]?\s*([0-9]+(?:\.[0-9]+)?)/);
    return m ? Number(m[1]) : null;
  };

  const sortBdmPlayers = (players = []) =>
    players
      .map((p, idx) => ({ p, idx, w: extractBdmWeight(p?.detail || "") }))
      .sort((a, b) => {
        if (a.w == null && b.w == null) return a.idx - b.idx;
        if (a.w == null) return 1;
        if (b.w == null) return -1;
        return b.w !== a.w ? b.w - a.w : a.idx - b.idx;
      })
      .map((x) => x.p);

  const sortSectionBlocks = (sec) => {
    const blocks = sec?.blocks || [];
    if (!String(sec?.heading || "").includes("BDM")) return blocks;
    const weighted = [];
    const others = [];
    blocks.forEach((b, idx) => {
      const w = extractBdmWeight(b);
      if (w != null && !String(b).includes("加权博弈均衡点") && !String(b).includes("精确计算")) {
        weighted.push({ b, idx, w });
      } else {
        others.push(b);
      }
    });
    if (!weighted.length) return blocks;
    weighted.sort((a, b) => (b.w !== a.w ? b.w - a.w : a.idx - b.idx));
    return [...weighted.map((x) => x.b), ...others];
  };

  const renderDetail = (stock) => {
    if (!stock) return "";
    const histInfo = getStockHistory(stock.ticker, state.weekIndex);
    return `
      <details class="detail-card detail-collapsible" id="stock-detail" aria-labelledby="detail-title"${state.detailOpen ? " open" : ""}>
        <summary class="detail-head detail-summary">
          <div>
            <span class="tier-pill ${tierClass(stock.tier)}">#${escapeHTML(stock.rank)} · ${escapeHTML(stock.tier)}</span>
            <h3 id="detail-title">${escapeHTML(stock.name)}（${escapeHTML(stock.ticker)}）</h3>
          </div>
          <div class="detail-scores">
            <div class="detail-score-box">
              <span>四维加权得分</span>
              <strong>${stock.fourDimScore != null ? escapeHTML(stock.fourDimScore.toFixed(1)) : "—"}<small class="verdict-tag ${verdictClass(stock.fourDimVerdict)}">${escapeHTML(stock.fourDimVerdict || "—")}</small>${histInfo.fourDimDelta != null ? `<em class="bdm-delta-pill ${deltaClass(histInfo.fourDimDelta)}" style="margin-left:5px;font-style:normal">${escapeHTML(formatDelta(histInfo.fourDimDelta))}</em>` : ""}</strong>
            </div>
            <div class="detail-score-box">
              <span>BDM 博弈均衡</span>
              <strong>${stock.bdmScore != null ? escapeHTML(stock.bdmScore.toFixed(1)) : "—"}<small class="verdict-tag ${verdictClass(stock.bdmVerdict)}">${escapeHTML(stock.bdmVerdict || "—")}</small>${histInfo.bdmDelta != null ? `<em class="bdm-delta-pill ${deltaClass(histInfo.bdmDelta)}" style="margin-left:5px;font-style:normal">${escapeHTML(formatDelta(histInfo.bdmDelta))}</em>` : ""}</strong>
            </div>
            <div class="detail-score-box signal-box">
              <span>当前击球区 / 仓位建议</span>
              <div class="signal-top">
                <span class="zone-tag ${zoneClass(stock.currentZone)}">${escapeHTML(stock.currentZone || "—")}</span>
              </div>
              <div class="signal-sub">
                ${stock.positionHint ? `<em class="signal-alloc">${escapeHTML(stock.positionHint)}</em>` : ""}
                ${stock.overboughtWarning ? `<span class="warn-badge">⚠️ RSI 超买警示</span>` : ""}
              </div>
            </div>
            <span class="collapse-hint" aria-hidden="true"></span>
          </div>
        </summary>
        <div class="detail-collapse-body">
          ${stock.overboughtWarning ? `<div class="overbought-banner" role="alert">${escapeHTML(stock.overboughtWarning)}</div>` : ""}
          ${renderStockLedgerStrip(stock, state.weekIndex)}
          ${renderEpsDetailStrip(stock.ticker)}

          ${stock.sections?.length ? `
            <div class="full-sections">
              <h4 class="sub-heading">完整全景研判模块（点击展开逐项复核）</h4>
              ${stock.sections.map((sec, idx) => `
                <details${idx < 2 ? " open" : ""}>
                  <summary>${escapeHTML(sec.heading)}</summary>
                  <div class="sec-body">
                    ${sortSectionBlocks(sec).map((b) => `<p>${escapeHTML(b)}</p>`).join("")}
                  </div>
                </details>
              `).join("")}
            </div>
          ` : ""}
        </div>
      </details>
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

  const renderStackedVal = (rawVal) => {
    const s = String(rawVal || "—").trim();
    if (!s || s === "—") return `<span class="eps-none">—</span>`;
    const parts = s.split(/\s*\/\s*/);
    if (parts.length >= 2) {
      return `<div class="val-stack"><strong class="val-top">${escapeHTML(parts[0])}</strong><small class="val-sub">${escapeHTML(parts.slice(1).join(" / "))}</small></div>`;
    }
    return `<div class="val-stack"><strong class="val-top">${escapeHTML(s)}</strong></div>`;
  };

  const renderVal5y = (val5y) => {
    if (!val5y || !val5y.top) return `<span class="eps-none">—</span>`;
    const toneCls = val5y.tone === "discount" ? "is-discount" : (val5y.tone === "premium" ? "is-premium" : "is-fair");
    return `<div class="val-stack"><span class="val-5y-top">${escapeHTML(val5y.top)}</span>${val5y.sub ? `<span class="val-5y-pill ${toneCls}">${escapeHTML(val5y.sub)}</span>` : ""}</div>`;
  };

  const renderMarketBoard = (meta, marketStocks, active) => {
    const sorted = [...marketStocks].sort((a, b) => {
      const sa = a.fourDimScore ?? -1;
      const sb = b.fourDimScore ?? -1;
      if (sb !== sa) return sb - sa;
      return (b.bdmScore ?? -1) - (a.bdmScore ?? -1);
    });
    const showEps = true;
    const rawBench = dataset.benchmarks?.[meta.code];
    const benchList = Array.isArray(rawBench) ? rawBench : (rawBench ? [rawBench] : []);
    const benchRow = benchList.map((bench, bIdx) => `
      <tr class="benchmark-row${bIdx === benchList.length - 1 ? " is-bench-last" : ""}">
        <td class="rank-num"><span class="bench-pill">基准</span></td>
        <td><span class="tier-pill bench-tier">大盘锚</span></td>
        <td class="stock-cell"><strong>${escapeHTML(bench.ticker)}</strong><small>${escapeHTML(bench.name)}</small></td>
        <td class="num"><strong>${escapeHTML(bench.price)}</strong>${bench.changePct ? `<br><small class="bench-chg">${escapeHTML(bench.changePct)}</small>` : ""}</td>
        <td class="num">${renderStackedVal(bench.pe)}</td>
        <td class="num">${renderVal5y(bench.val5y)}</td>
        <td class="num"><span class="eps-none">—</span></td>
        <td><span class="eps-none">市场基准（不计入排名）</span></td>
        <td class="num"><span class="eps-none">大盘参照</span></td>
        ${showEps ? `<td><span class="eps-none">ETF 不适用</span></td>` : ""}
        <td>
          <span class="zone-tag bench-zone">${escapeHTML(bench.trend)} · ${escapeHTML(bench.rsi)}</span>
          ${bench.overboughtWarning ? `<br><span class="warn-badge">${escapeHTML(bench.overboughtWarning)}</span>` : ""}
        </td>
      </tr>
    `).join("");
    return `
      <div class="market-board jump-target" id="board-${escapeHTML(meta.code.toLowerCase())}" data-market="${escapeHTML(meta.code)}">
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
                <th>核心估值锚</th>
                <th>5Y 中枢</th>
                <th>ROIC / ROE</th>
                <th>四维得分</th>
                <th>BDM 均衡</th>
                ${showEps ? "<th>EPS 边际（只读）</th>" : ""}
                <th>当前击球区 / 仓位建议</th>
              </tr>
            </thead>
            <tbody>
              ${benchRow}
              ${sorted.map((s, idx) => {
                const rankNum = idx + 1;
                const isSel = active && s.ticker === active.ticker;
                const sc = s.fourDimScore ?? 0;
                const hInfo = getStockHistory(s.ticker, state.weekIndex);
                const fourDimBadge = hInfo.isNew
                  ? `<span class="bdm-delta-inline is-flat">新入池</span>`
                  : (hInfo.fourDimDelta != null ? `<span class="bdm-delta-inline ${deltaClass(hInfo.fourDimDelta)}">${escapeHTML(formatDelta(hInfo.fourDimDelta))}</span>` : "");
                const bdmBadge = hInfo.isNew
                  ? `<span class="bdm-delta-inline is-flat">新入池</span>`
                  : (hInfo.bdmDelta != null ? `<span class="bdm-delta-inline ${deltaClass(hInfo.bdmDelta)}">${escapeHTML(formatDelta(hInfo.bdmDelta))}</span>` : "");
                return `
                  <tr class="${isSel ? "is-selected" : ""}" data-ticker="${escapeHTML(s.ticker)}">
                    <td class="rank-num">#${escapeHTML(rankNum)}</td>
                    <td><span class="tier-pill ${tierClass(s.tier)}">${escapeHTML(s.tier)}</span></td>
                    <td class="stock-cell"><strong>${escapeHTML(s.ticker)}</strong><small>${escapeHTML(s.name)}</small></td>
                    <td class="num"><strong>${escapeHTML(s.price)}</strong></td>
                    <td class="num">${renderStackedVal(s.pe)}</td>
                    <td class="num">${renderVal5y(s.val5y)}</td>
                    <td class="num">${escapeHTML(s.roic)}</td>
                    <td class="metric-cell">
                      <div class="metric-top"><strong>${s.fourDimScore != null ? escapeHTML(s.fourDimScore.toFixed(1)) : "—"}</strong><span class="verdict-tag ${verdictClass(s.fourDimVerdict)}">${escapeHTML(s.fourDimVerdict || "—")}</span></div>
                      <div class="metric-sub"><div class="score-bar${sc < 68 ? " is-mid" : ""}" aria-hidden="true"><span style="width:${Math.min(100, Math.max(0, sc))}%"></span></div>${fourDimBadge}</div>
                    </td>
                    <td class="metric-cell num">
                      <div class="metric-top"><strong>${s.bdmScore != null ? escapeHTML(s.bdmScore.toFixed(1)) : "—"}</strong><small class="bdm-verdict">${escapeHTML(s.bdmVerdict || "")}</small></div>
                      ${bdmBadge ? `<div class="metric-sub">${bdmBadge}</div>` : ""}
                    </td>
                    ${showEps ? `<td>${renderEpsCell(s.ticker)}</td>` : ""}
                    <td>
                      <span class="zone-tag ${zoneClass(s.currentZone)}">${escapeHTML(s.currentZone)}</span>
                      ${s.positionHint ? `<br><span class="pos-hint">${escapeHTML(s.positionHint)}</span>` : ""}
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

    const usCount = (grouped.get("US") || []).length;
    const cnCount = (grouped.get("CN") || []).length;
    const usTop = (grouped.get("US") || [])[0] || stocks[0];
    const cnTop = (grouped.get("CN") || [])[0];
    const commodities = (Array.isArray(dataset.commodities) && dataset.commodities.length)
      ? dataset.commodities
      : (dataset.goldMacro ? [{
          key: "GOLD",
          symbol: "GLD",
          name: "黄金",
          subtitle: "GLD / COMEX GC",
          tag: "COMMODITY MACRO · GLD / COMEX GC",
          ...dataset.goldMacro,
        }] : []);
    const renderGldFlowsStrip = (item) => {
      const gf = item?.gldFlows;
      if (!gf || !gf.latestDate) return "";
      const fmtFlow = (m) => {
        if (m == null || Number.isNaN(Number(m))) return "—";
        const v = Number(m);
        if (Math.abs(v) < 0.05) return "$0.0M";
        const sign = v > 0 ? "+" : "-";
        const absV = Math.abs(v);
        return absV >= 1000 ? `${sign}$${(absV / 1000).toFixed(2)}B` : `${sign}$${absV.toFixed(1)}M`;
      };
      const clsFlow = (m) => {
        const v = Number(m || 0);
        if (v > 0.05) return "is-up";
        if (v < -0.05) return "is-down";
        return "is-flat";
      };
      const recent = Array.isArray(gf.recent20) ? gf.recent20 : [];
      const maxAbs = Math.max(1, ...recent.map((r) => Math.abs(Number(r.flowM || 0))));
      const sigKind = gf.signalKind || "neutral";
      return `
        <div class="gld-flow-strip">
          <div class="gld-flow-head">
            <div>
              <strong>SPDR GLD 机构资金流向</strong>
              <small>SSGA 官方日频（截至 ${escapeHTML(gf.latestDate)}）· ${escapeHTML(gf.streakText || "")}</small>
            </div>
            <span class="gld-flow-sig is-${escapeHTML(sigKind)}">${escapeHTML(gf.signal || "—")}</span>
          </div>
          <div class="gld-flow-kpis">
            <div class="gld-flow-kpi"><span>最新单日净流</span><strong class="${clsFlow(gf.flow1dM)}">${escapeHTML(fmtFlow(gf.flow1dM))}</strong></div>
            <div class="gld-flow-kpi"><span>5 日滚动净流</span><strong class="${clsFlow(gf.flow5dM)}">${escapeHTML(fmtFlow(gf.flow5dM))}</strong></div>
            <div class="gld-flow-kpi"><span>20 日滚动净流</span><strong class="${clsFlow(gf.flow20dM)}">${escapeHTML(fmtFlow(gf.flow20dM))}</strong></div>
            <div class="gld-flow-kpi"><span>60 日滚动净流</span><strong class="${clsFlow(gf.flow60dM)}">${escapeHTML(fmtFlow(gf.flow60dM))}</strong></div>
            <div class="gld-flow-kpi"><span>GLD 总规模 AUM</span><strong>$${escapeHTML(Number(gf.aumB || 0).toFixed(2))}B</strong></div>
          </div>
          ${recent.length ? `
            <div class="gld-flow-bars-wrap">
              <div class="gld-flow-bars" role="img" aria-label="SPDR GLD 近 20 个交易日每日资金净流入柱状图">
                ${recent.map((r) => {
                  const v = Number(r.flowM || 0);
                  const h = v === 0 ? 2 : Math.max(4, Math.round((Math.abs(v) / maxAbs) * 28));
                  const dir = v > 0.05 ? "is-pos" : (v < -0.05 ? "is-neg" : "is-zero");
                  const tip = `${r.date}：${fmtFlow(v)}（AUM $${Number(r.aumB || 0).toFixed(2)}B）`;
                  return `<span class="gld-flow-col" title="${escapeHTML(tip)}"><i class="gld-flow-bar ${dir}" style="height:${h}px"></i></span>`;
                }).join("")}
              </div>
              <div class="gld-flow-axis">
                <span>${escapeHTML(recent[0].date.slice(5))}</span>
                <span>近 20 交易日：净流入 ${escapeHTML(gf.inflowDays20d ?? 0)} 天 · 净流出 ${escapeHTML(gf.outflowDays20d ?? 0)} 天 · 持平 ${escapeHTML(gf.flatDays20d ?? 0)} 天（口径：Δ份额 × NAV，用于右侧突破与背离确认）</span>
                <span>${escapeHTML(recent[recent.length - 1].date.slice(5))}</span>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    };

    const renderBdmHistoryStrip = (item) => {
      const hist = Array.isArray(item.history) ? item.history : [];
      if (!hist.length) return "";
      const sym = item.symbol || item.key || "";
      return renderBdmPriceOverlayChart({
        title: `BDM 每日边际变化 × ${sym} 现价双轴叠加走势（共 ${hist.length} 期）`,
        points: hist,
        bdmDelta: item.bdmDelta,
        prevDate: item.prevDate,
        prevBdmScore: item.prevBdmScore,
        currency: "$",
        priceLabel: `${sym} 现价`,
        isNew: hist.length <= 1,
        extraMarginTop: false,
      });
    };

    const commodityMeta = commodities.length
      ? `${commodities.length} 只 · 利益分析法 2.0（谢林 × BDM × 帕特南）`
      : "纯利益分析法 2.0（谢林 × BDM × 帕特南）";

    const parse10Y = (s) => {
      const m = String(s || "").match(/([0-9]+(?:\.[0-9]+)?)/);
      return m ? Number(m[1]) : null;
    };
    const parseFwdPe = (s) => {
      const m = String(s || "").match(/Fwd\s*([0-9]+(?:\.[0-9]+)?)x/i);
      return m ? Number(m[1]) : null;
    };
    const tenYVal = parse10Y(week.benchmark10Y);
    const usStocks = grouped.get("US") || [];
    const usHitCnt = usStocks.filter((s) => String(s.currentZone || "").includes("高性价比击球区") && !s.overboughtWarning).length;
    let usRegimePos = "建议总水位 50%–75%（均衡配置）";
    if (tenYVal != null && tenYVal >= 4.8) {
      usRegimePos = "建议总水位 20%–45%（防守分批）";
    } else if (tenYVal != null && tenYVal < 4.2) {
      usRegimePos = usHitCnt === 0 ? "建议总水位 50%–75%（低利无坑防追高）" : "建议总水位 75%–90%（进攻配置）";
    } else if (usHitCnt === 0) {
      usRegimePos = "建议总水位 25%–45%（无击球区控仓）";
    }

    // 02 China Market Total Water Level: anchored strictly to MCHI/ASHR Fwd PE × China M1 YoY (no RSI!)
    const cnBenchList = Array.isArray(dataset.benchmarks?.CN) ? dataset.benchmarks.CN : [];
    const cnFwdPes = cnBenchList.map((b) => parseFwdPe(b.pe)).filter((v) => v != null);
    const cnAvgFwdPe = cnFwdPes.length ? Number((cnFwdPes.reduce((a, b) => a + b, 0) / cnFwdPes.length).toFixed(1)) : null;
    const cnM1Val = dataset.chinaM1?.value ?? null;
    let cnRegimePos = "建议总水位 40%–65%（均衡分批）";
    if ((cnAvgFwdPe != null && cnAvgFwdPe > 14.5) || (cnM1Val != null && cnM1Val < 0)) {
      cnRegimePos = "建议总水位 15%–35%（防守观察）";
    } else if (cnAvgFwdPe != null && cnAvgFwdPe <= 11.5 && cnM1Val != null && cnM1Val >= 6.0) {
      cnRegimePos = "建议总水位 70%–85%（进攻配置）";
    } else if (cnAvgFwdPe != null && cnAvgFwdPe <= 12.5 && (cnM1Val == null || cnM1Val >= 0)) {
      cnRegimePos = "建议总水位 40%–65%（均衡分批）";
    } else {
      cnRegimePos = "建议总水位 30%–50%（结构逢跌）";
    }
    const cnAnchorSuffix = [
      cnAvgFwdPe != null ? `MCHI/ASHR ${cnAvgFwdPe.toFixed(1)}x` : "",
      cnM1Val != null ? `M1 ${cnM1Val > 0 ? "+" : ""}${cnM1Val.toFixed(1)}%` : ""
    ].filter(Boolean).join(" × ");

    const derivHitCnt = commodities.filter((c) => c.actionSignal?.kind === "hit").length;
    const derivScores = commodities.map((c) => c.bdmScore).filter((v) => v != null && Number.isFinite(Number(v))).map(Number);
    const derivAvgBdm = derivScores.length ? derivScores.reduce((a, b) => a + b, 0) / derivScores.length : null;
    let derivRegimePos = "建议总水位 0%–25%（中性轻仓观望）";
    if (derivHitCnt >= 2 || (derivAvgBdm != null && derivAvgBdm >= 60)) {
      derivRegimePos = "建议总水位 50%–75%（顺风配置）";
    } else if (derivHitCnt === 1 || (derivAvgBdm != null && derivAvgBdm >= 52)) {
      derivRegimePos = "建议总水位 25%–50%（结构分批）";
    } else if (derivAvgBdm != null && derivAvgBdm < 40) {
      derivRegimePos = "建议总水位 0%（逆风空仓防守）";
    }
    const derivPosText = commodities.length
      ? `${derivRegimePos} · ${derivHitCnt} 只击球区`
      : "";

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
          ${dataset.chinaM1?.label ? `<span>中国 M1 基准：${escapeHTML(dataset.chinaM1.label)}</span>` : ""}
          ${state.epsAsOf ? `<span>EPS 边际截至：${escapeHTML(state.epsAsOf)}</span>` : ""}
          <span>分市场独立排行：${escapeHTML(marketSummary || "—")}</span>
          <span>自动同步：${escapeHTML(dataset.updatedAt || week.date)}</span>
        </div>
      </div>

      <nav class="kpi-strip" aria-label="页面框架快速跳转">
        <button type="button" class="kpi-card kpi-jump" data-jump="#board-us">
          <span class="jump-kicker">01 / US EQUITIES <i>↓</i></span>
          <strong>美股价值排序</strong>
          <small>${escapeHTML(usCount)} 只${usTop ? ` · 榜首 ${escapeHTML(usTop.ticker)} (${escapeHTML(usTop.fourDimScore)})` : ""}</small>
          <em class="kpi-pos-pill">${escapeHTML(usRegimePos)} · ${escapeHTML(usHitCnt)} 只击球区</em>
        </button>
        <button type="button" class="kpi-card kpi-jump" data-jump="#board-cn">
          <span class="jump-kicker">02 / CHINA MARKET <i>↓</i></span>
          <strong>中国价值排序</strong>
          <small>${escapeHTML(cnCount)} 只${cnTop ? ` · 榜首 ${escapeHTML(cnTop.ticker)} (${escapeHTML(cnTop.fourDimScore)})` : ""}</small>
          <em class="kpi-pos-pill">${escapeHTML(cnRegimePos)}${cnAnchorSuffix ? ` · ${escapeHTML(cnAnchorSuffix)}` : ""}</em>
        </button>
        <button type="button" class="kpi-card kpi-jump" data-jump="#stock-detail-section">
          <span class="jump-kicker">03 / PANORAMIC DOSSIER <i>↓</i></span>
          <strong>个股全景研判</strong>
          <small>当前：${active ? escapeHTML(active.ticker) : "—"} · 双门禁 × DCF × 利益分析</small>
        </button>
        <button type="button" class="kpi-card kpi-jump" data-jump="#gold-macro-section">
          <span class="jump-kicker">04 / DERIVATIVES FRAMEWORK <i>↓</i></span>
          <strong>衍生品框架</strong>
          <small>${escapeHTML(commodityMeta)}</small>
          ${derivPosText ? `<em class="kpi-pos-pill">${escapeHTML(derivPosText)}</em>` : ""}
        </button>
      </nav>

      ${activeMarkets.map((m) => renderMarketBoard(m, grouped.get(m.code), active)).join("")}

      <div class="section-heading jump-target" id="stock-detail-section">
        <span>PANORAMIC DOSSIER</span>
        <h2>个股全景研判详情</h2>
        <small>五步慢变量 × DCF 折现率 × 利益分析法 2.0</small>
      </div>

      ${renderDetail(active)}

      ${commodities.length ? `
        <div class="section-heading jump-target" id="gold-macro-section">
          <span>DERIVATIVES FRAMEWORK · ${escapeHTML(commodities.map((c) => c.symbol || c.key).join(" / "))}</span>
          <h2>衍生品框架（利益分析法 2.0）</h2>
          <small>随 Stock Analysis 自选大宗/衍生品 ETF 自动增删（共 ${escapeHTML(commodities.length)} 只）· 纯利益分析法 2.0 推演，不含个人账户信息</small>
        </div>
        ${commodities.map((item) => `
          <details class="detail-card detail-collapsible" id="commodity-card-${escapeHTML(String(item.key || item.symbol || "item").toLowerCase())}" style="margin-bottom:16px">
            <summary class="detail-head detail-summary">
              <div>
                <span class="tier-pill tier-3">衍生品框架 · ${escapeHTML(item.date || "—")}</span>
                <h3>${escapeHTML(item.name || item.symbol || "大宗商品")}（${escapeHTML(item.subtitle || item.symbol || "")}）利益分析 2.0</h3>
              </div>
              <div class="detail-scores">
                ${item.bdmScore != null ? `
                  <div class="detail-score-box">
                    <span>BDM 博弈均衡</span>
                    <strong>${escapeHTML(item.bdmScore.toFixed(1))}<small>${escapeHTML(item.bdmVerdict || "")}</small>${item.bdmDelta != null ? `<em class="bdm-delta-pill ${deltaClass(item.bdmDelta)}" style="margin-left:6px;font-style:normal">${escapeHTML(formatDelta(item.bdmDelta))}</em>` : ""}</strong>
                  </div>
                ` : ""}
                ${item.actionSignal ? `
                  <div class="detail-score-box signal-box">
                    <span>行动信号 / 参考水位</span>
                    <div class="signal-top">
                      <span class="zone-tag is-${escapeHTML(item.actionSignal.kind || "neutral")}">${escapeHTML(item.actionSignal.zone || "—")}</span>
                      <em class="signal-alloc">水位 ${escapeHTML(item.actionSignal.allocation || "—")}</em>
                    </div>
                    <div class="signal-sub">
                      <small>确定性 ${escapeHTML(item.actionSignal.certainty || "—")}</small>
                      ${(item.actionSignal.warnings || []).map((w) => `<span class="warn-badge">${escapeHTML(w)}</span>`).join("")}
                    </div>
                  </div>
                ` : ""}
                <span class="collapse-hint" aria-hidden="true"></span>
              </div>
            </summary>
            <div class="detail-collapse-body">
              ${item.summary ? `<div class="positioning-box"><strong>核心状态：</strong>${escapeHTML(item.summary)}</div>` : ""}
              ${renderBdmHistoryStrip(item)}
              ${renderGldFlowsStrip(item)}

              ${(item.schelling?.length || item.bdmPlayers?.length || item.putnam?.length || item.scenarios?.length) ? `
                <div class="framework-band" style="margin-top:6px">
                  <div class="framework-band-head">
                    <span class="framework-tag">INTEREST ANALYSIS 2.0</span>
                    <h4>${escapeHTML(item.name || item.symbol || "大宗商品")}利益分析法 2.0</h4>
                    <small>1. 谢林信号过滤 → 2. BDM 权力加权矩阵 → 3. 帕特南双层博弈 → 4. 泰特洛克基准率与三情景概率</small>
                  </div>
                  <div class="framework-stack">
                    ${item.schelling?.length ? `
                      <div class="panel-box">
                        <h4>1. 谢林信号真伪过滤</h4>
                        <ul class="dim-list">
                          ${item.schelling.map((s) => `
                            <li><strong>${escapeHTML(s.label)}：</strong><span>${escapeHTML(s.value)}</span></li>
                          `).join("")}
                        </ul>
                      </div>
                    ` : ""}
                    ${item.bdmPlayers?.length ? `
                      <div class="panel-box">
                        <h4>2. BDM 权力加权矩阵${item.bdmScore != null ? `（均衡点 ${escapeHTML(item.bdmScore.toFixed(1))} ${escapeHTML(item.bdmVerdict || "")}）` : ""}</h4>
                        <ul class="dim-list">
                          ${sortBdmPlayers(item.bdmPlayers).map((p) => `
                            <li><strong>${escapeHTML(p.actor)}：</strong><span>${escapeHTML(p.detail)}</span></li>
                          `).join("")}
                        </ul>
                      </div>
                    ` : ""}
                    ${item.putnam?.length ? `
                      <div class="panel-box">
                        <h4>3. 帕特南双层博弈（Win-Set 交集判定）</h4>
                        <ul class="dim-list">
                          ${item.putnam.map((p) => `
                            <li><strong>${escapeHTML(p.label)}：</strong><span>${escapeHTML(p.value)}</span></li>
                          `).join("")}
                        </ul>
                      </div>
                    ` : ""}
                    ${item.scenarios?.length ? `
                      <div class="panel-box">
                        <h4>4. 泰特洛克基准率与三情景概率（基于 1–3 步递进推演）</h4>
                        ${item.baseRate ? `<p style="margin:6px 0 8px;color:var(--muted);font-size:13px"><strong>外部基准率：</strong>${escapeHTML(item.baseRate)}</p>` : ""}
                        <div class="scenario-grid" style="margin-top:8px">
                          ${item.scenarios.map((s) => `
                            <div class="scen-card is-${escapeHTML(s.kind)}">
                              <strong>${s.prob ? `${escapeHTML(s.prob)}%` : "情景推演"}</strong>
                              <span>${escapeHTML(s.text)}</span>
                            </div>
                          `).join("")}
                        </div>
                      </div>
                    ` : ""}
                  </div>
                </div>
              ` : ""}
            </div>
          </details>
        `).join("")}
      ` : ""}
    `;

    const sel = root.querySelector("#week-select");
    if (sel) {
      sel.addEventListener("change", () => {
        state.weekIndex = Number(sel.value) || 0;
        render();
      });
    }

    root.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(btn.dataset.jump);
        if (target?.scrollIntoView) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    root.querySelectorAll("[data-eps-link]").forEach((link) => {
      link.addEventListener("click", (ev) => ev.stopPropagation());
    });

    const stockDetailEl = root.querySelector("#stock-detail");
    if (stockDetailEl) {
      stockDetailEl.addEventListener("toggle", () => {
        state.detailOpen = stockDetailEl.open;
      });
    }

    root.querySelectorAll("tr[data-ticker]").forEach((row) => {
      row.addEventListener("click", () => {
        state.selectedTicker = row.dataset.ticker;
        state.detailOpen = true;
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
