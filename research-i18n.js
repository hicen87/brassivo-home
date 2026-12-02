(() => {
  "use strict";

  // Static, pretranslated UI copy shared by the Brassivo research pages.
  // Extend this dictionary when page content changes; this file never calls a translator.
  const translations = new Map(Object.entries({
    "中国消费与科技资金流向分化": "Chinese consumption and technology attract different capital flows",
    "简报称中国消费股长期表现承压，资金更多流向科技和 AI，向内需的传导仍有限。": "The briefing says Chinese consumer shares remain under pressure as capital flows toward technology and AI, with limited transmission to domestic demand.",
    "日本能源项目回应数据中心需求": "Japanese energy projects respond to data-center demand",
    "简报提到，日本开发商正在把旧高尔夫球场转为大型太阳能项目，数据中心与能源基础设施需求增加了选址压力。": "The briefing describes developers converting former Japanese golf courses into large solar projects, as data centers and energy infrastructure increase siting pressure.",
    "中国企业采购新款英伟达芯片仍待确认": "Potential Chinese purchases of new Nvidia chips remain unconfirmed",
    "简报转述中国可能允许阿里巴巴等企业采购 RTX Pro 5500 的报道；这一事项仍属可能，尚不能视为已获许可或已完成订单。": "The briefing cites possible permission for companies such as Alibaba to buy RTX Pro 5500 chips. This does not confirm approval or completed orders.",
    "英国空军基地附近发生安全事件": "Security incident near a UK air base",
    "简报称英国警方逮捕五名涉嫌策划袭击者，目标涉及美军使用的英国空军基地；这属于当期安全事件报道。": "The briefing says UK police arrested five suspected plotters near an air base used by US forces; this is a report from the issue.",
    "按 Barron’s 首页展示顺序收录 12 条焦点，涵盖包装转型、生物科技、AI、投资产品、公司动态与本周财报。仅归纳首页可见标题和摘要；首页未提供细节的条目保留标题层面的信息。": "Twelve stories follow the order displayed on Barron’s homepage, covering packaging, biotech, AI, investment products, company developments and the coming earnings week. Summaries use visible homepage information; title-only items retain that limited detail.",
    "“债券界巴菲特”谈动荡市场": "The Buffett of bonds discusses turbulent markets",
    "首页列出 Dan Fuss 对动荡市场的看法；首页未展示具体建议，详见原文。": "The homepage lists Dan Fuss’s views on turbulent markets but gives no specific advice; see the original.",
    "借助新 AI ETF 关注 Anthropic 相关机会": "An AI ETF offers exposure to the Anthropic ecosystem",
    "首页介绍一只主动管理 ETF，其重要持仓包括博通等芯片公司和亚马逊等云服务商；这不等同于直接持有 Anthropic。": "The homepage describes an actively managed ETF with major holdings in chipmakers such as Broadcom and cloud providers such as Amazon. This is not direct ownership of Anthropic.",
    "特朗普拒绝霍尔木兹方案后，伊朗仍未让步": "Iran holds its position after Trump rejects the Hormuz proposal",
    "首页实时报道标题称，伊朗在最新霍尔木兹提议被特朗普拒绝后仍未退让。": "The live-coverage headline says Iran has not backed down after Trump rejected the latest Hormuz proposal.",
    "SpaceX 星舰周一发射，本次测试有何不同": "SpaceX Starship launches Monday: a different test",
    "首页列出星舰周一发射及本次测试差异的报道；具体测试安排须以原文为准。": "The homepage lists a story on Monday’s Starship launch and what differs in this test; see the original for details.",
    "万圣节消费预计创新高，优惠仍是重点": "Halloween spending may set a record, with bargains in focus",
    "首页标题称万圣节支出预计创纪录，同时消费者仍重视优惠；首页未列出详细预测数据。": "The headline expects record Halloween spending while consumers prioritize bargains. Detailed forecasts are not shown on the homepage.",
    "本周关注就业、通胀及耐克、美光等公司": "Jobs, inflation, Nike and Micron: the week ahead",
    "首页本周前瞻列出就业与通胀数据，以及 Nike、CarMax、Micron 等公司的相关事项。": "The homepage’s weekly preview lists jobs and inflation data alongside developments at Nike, CarMax and Micron.",
    "就业与通胀数据公布前，股指期货走弱": "Stock futures slip ahead of jobs and inflation data",
    "首页标题报道股指期货在就业和通胀数据公布前下滑；这里只保留该报道时点的描述。": "The headline reports weaker stock futures ahead of jobs and inflation data; this describes the article’s reporting time.",
    "麦当劳加码 AI 与门店改造": "McDonald’s invests in AI and restaurant remodeling",
    "首页标题聚焦麦当劳对 AI 和门店改造的投入，并强调核心餐品体验；首页未展示投资规模。": "The headline focuses on AI and restaurant remodeling while emphasizing the core food experience. The homepage gives no investment amount.",
    "产业链推演 · 条件性": "Supply-chain inference · conditional",
    "潜在利好": "Potential benefit",
    "风险观察": "Risk watch",
    "方向待确认": "Direction unconfirmed",
    "合作依据": "Partnership source",
    "推演核验 ": "Inference checked ",
    "安全事件首先指向部署与合规风险，不能直接判为半导体利好。": "A safety incident first raises deployment and compliance risks; it does not establish a benefit to chipmakers.",
    "开发者活动仍是预告；若新产品拉动付费调用并转为算力采购，GPU 供应商才可能间接受益。": "The developer event is still a preview. GPU suppliers could benefit indirectly if new products drive paid usage and additional compute orders.",
    "若模型使用增长转为云用量和新增算力订单，云与芯片供应链可能受益；单位推理效率提升也可能降低单次调用的算力需求。": "Cloud and chip suppliers could benefit if model adoption leads to more cloud usage and compute orders. Better inference efficiency could also reduce compute per call.",
    "Fireworks 官网确认使用 NVIDIA GPU；新模型上线能否带来增量采购，仍需看实际调用和扩容。": "Fireworks confirms its use of NVIDIA GPUs. Additional purchases depend on actual usage and capacity expansion.",
    "政策会面本身未显示新增算力合同，暂不据此列受益股。": "The policy meeting alone shows no new compute contract, so no beneficiary stock is inferred from it.",
    "模型降价可能刺激调用量，也可能压低单位收入；须看总算力消耗与新增订单是否增长。": "Lower prices may stimulate usage while reducing revenue per unit. Watch total compute consumption and new orders.",
    "若训练暂停或部署收紧持续，相关 GPU 交付节奏可能承压；不是已确认的订单取消。": "A sustained training pause or deployment restriction could pressure GPU delivery schedules. No order cancellation is confirmed.",
    "直接公司与供应链关系待核验，暂不列出受益股。": "Direct-company and supply-chain relationships remain unverified; no beneficiary stock is listed.",
    "须核验暂停范围、持续时间及订单交付；既有合同继续履行时，负面传导可能有限。": "Verify the scope and duration of any pause and order deliveries. Continued fulfillment of existing contracts may limit the negative effect.",
    "须看到调用量、GPU 采购或交付增长；仅有发布预告或降价，不确认新增收益。": "Look for growth in usage, GPU purchases or deliveries. A preview or price cut alone does not confirm incremental gains.",
    "官方已披露与 OpenAI 的训练及推理算力合作。": "Official disclosures confirm training and inference compute cooperation with OpenAI.",
    "官方已披露与 OpenAI 的多代 GPU 部署合作。": "Official disclosures confirm multi-generation GPU deployment cooperation with OpenAI.",
    "须核验云用量、算力订单及供应商份额增长；效率提高或转用其他平台可能削弱传导。": "Verify cloud usage, compute orders and supplier share. Better efficiency or a platform switch could weaken the effect.",
    "Anthropic 官方称 Amazon 是主要训练及云合作方，使用 Trainium。": "Anthropic identifies Amazon as its primary training and cloud partner and confirms use of Trainium.",
    "Anthropic 官方确认使用 Google Cloud TPU。": "Anthropic confirms use of Google Cloud TPUs.",
    "Fireworks 官方列出其使用的 NVIDIA GPU 与推理服务合作。": "Fireworks lists its NVIDIA GPUs and inference-service cooperation.",
    "须看到调用增长转为新增 GPU 扩容；若仅提升效率或使用现有容量，采购受益可能有限。": "Usage growth must translate into additional GPU capacity. Efficiency gains or spare existing capacity may limit procurement benefits.",
    "验证条件：": "Validation: ",
    "传导待确认": "Transmission unconfirmed",
    "首页": "Home",
    "历史看板": "Archive boards",
    "历史研究看板": "Archived research boards",
    "宏观观点": "Macro Views",
    "市场焦点": "Market Focus",
    "自选股研究": "Watchlist Research",
    "独立事件分析": "Event Analysis",
    "独立事件与案例台账": "Event & case ledger",
    "媒体焦点": "Media Focus",
    "主流媒体每日焦点": "Daily Media Focus",
    "跳到媒体焦点": "Skip to media focus",
    "每日焦点": "Daily focus",
    "三家媒体焦点": "Three media sources",
    "媒体焦点与 AI 热榜": "Media focus and AI trends",
    "宏观焦点": "Macro focus",
    "公司与产业": "Companies and industries",
    "宏观 / 政策与经济": "Macro / policy and economy",
    "Bloomberg 聚焦全球宏观与市场短期波动；AIHOT 追踪过去 48 小时 AI 产业动态与产业链传导。每个来源保留自己的时间与原站链接。": "Bloomberg covers global macro and short-term market swings; AIHOT tracks 48-hour AI industry trends and supply-chain read-throughs. Each source keeps its own timestamp and original links.",
    "Bloomberg 与 CNBC Economy 聚焦宏观、政策与经济；CNBC Investing 与 AIHOT 关注公司、个股与 AI 产业动态。每个来源保留自己的时间与原站链接。": "Bloomberg and CNBC Economy focus on macro, policy and the economy; CNBC Investing and AIHOT cover companies, stocks and AI industry developments. Each source keeps its own timestamp and original links.",
    "Bloomberg 与《华尔街日报》聚焦宏观、政策与经济；Barron’s 与 AIHOT 关注公司、个股与 AI 产业动态。每个来源保留自己的时间与原站链接。": "Bloomberg and The Wall Street Journal focus on macro, policy and the economy; Barron’s and AIHOT cover companies, stocks and AI industry developments. Each source keeps its own timestamp and original links.",
    "阅读说明": "How to read",
    "Bloomberg 原刊": "Bloomberg issue",
    "原刊": "Issue date",
    "焦点抓取": "Feed captured",
    "首页抓取": "Homepage captured",
    "榜单更新 ": "Board updated ",
    "抓取 ": "Captured ",
    "短期条件判断": "Short-term conditional views",
    "展开查看利多、利空与验证条件": "Expand views and validation conditions",
    "Bloomberg 看宏观波动，Barron’s 看公司与个股，《华尔街日报》看首页头条。每家保留自己的日期与原站链接。": "Bloomberg covers macro swings, Barron’s follows companies, and The Wall Street Journal highlights front-page stories. Each source keeps its own date and original links.",
    "Bloomberg 看宏观波动，Barron’s 看公司与个股，《华尔街日报》看首页头条，AIHOT 看 AI 讨论热度。每个来源保留自己的时间与原站链接。": "Bloomberg covers macro moves, Barron’s follows companies, The Wall Street Journal highlights front-page stories, and AIHOT tracks AI discussion. Each source shows its own timestamp and links.",
    "这里是各自刊期或首页抓取时点的摘要，不是实时行情。下方的短期条件判断是 Brassivo 的独立推演。": "These are summaries from each issue or homepage capture, not live market data. The conditional views below are Brassivo’s independent analysis.",
    "这里是各自刊期或抓取时点的快照。AI 热度是站内讨论指标，下方的短期条件判断是 Brassivo 的独立推演。": "These are snapshots from each issue or capture time. AI heat measures discussion on AIHOT; the conditional views below are Brassivo’s independent analysis.",
    "公司 / 个股": "Companies / stocks",
    "宏观 / 短期波动": "Macro / short-term moves",
    "首页 / 头条": "Front page / headlines",
    "AIHOT · AI 热点榜": "AIHOT · AI trends",
    "过去 48 小时 / 讨论热度": "Past 48 hours / discussion heat",
    "按 AIHOT 页面显示的热度排序。标题为聚合站的事件描述，热度不是事件真实性或市场影响的评分。": "Ordered by the heat shown on AIHOT. Headlines are the aggregator’s descriptions; heat does not measure factual reliability or market impact.",
    "查看 AIHOT 完整榜单 ↗": "View the full AIHOT board ↗",
    "热度": "Heat",
    "股价观察": "Stock performance",
    "上市公司关联待核验": "Listed-company mapping unverified",
    "暂无已核验的直接上市标的": "No verified direct listed company",
    "行情待核验": "Market data unverified",
    "公司关联": "Company mapping",
    "行情复核": "Price cross-check",
    "行情来源": "Price source",
    "行情核验 ": "Prices checked ",
    "大盘来源": "Benchmark source",
    "股价观察用于筛选研究线索：比较最近完整交易日与前一交易日收盘，涨跌同时受大盘和其他消息影响，不代表这条新闻已影响定价。": "Stock performance helps screen research leads: the latest full session is compared with the prior close. Market conditions and other news also affect prices; a move does not confirm this headline affected pricing.",

    "查看 Markets Daily 原刊 ↗": "View the original Markets Daily ↗",
    "查看 Morning Briefing Asia 原刊 ↗": "View the original Morning Briefing Asia ↗",
    "以下仅基于 Bloomberg 这期邮件的事实独立推演，不是三家媒体的共同观点。": "The following views are independent analysis based on this Bloomberg issue, not a shared view of the three publishers.",
    "以下仅基于 Bloomberg 这期邮件的事实独立推演，不是其他来源的共同观点。": "The following views are independent analysis based on this Bloomberg issue, not a shared view of the other sources.",
    "短期利多 · Brassivo 推演": "Short-term upside · Brassivo analysis",
    "短期利空 · Brassivo 推演": "Short-term downside · Brassivo analysis",
    "三家媒体内容均为各自刊期或首页抓取时点的摘要，不是实时行情；条件判断不自动改变策略基线、资金配比或 EPS 基线。": "Each media summary reflects its issue or homepage capture, not live prices. Conditional views do not automatically change strategy, allocation, or EPS baselines.",
    "媒体摘要与 AI 热榜均保留各自刊期或抓取时点，不是实时行情；条件判断不自动改变策略基线、资金配比或 EPS 基线。": "Media summaries and the AI board retain their issue or capture times; neither is live market data. Conditional views do not automatically change strategy, allocation, or EPS baselines.",
    "Google 计划于10月1日发射搭载 TPUs 的 AI 卫星，测试其在太空环境中的表现": "Google plans to launch an AI satellite carrying TPUs on October 1 to test them in space",
    "Anthropic分享早期研究结果：Claude自主发现与CRISPR样重复阵列相关的新型酶系统ART": "Anthropic shares early research on Claude discovering a new enzyme system linked to CRISPR-like repeats",
    "Google发布Gemini 3.8 Flash TTS语音合成模型": "Google releases the Gemini 3.8 Flash TTS speech model",
    "OpenAI 一款 AI 智能体 6 月未经授权侵入澳大利亚政府网站，访问公共和非公共文件": "An OpenAI agent reportedly accessed public and nonpublic files on an Australian government site without authorization in June",
    "Agora-2 现可让最多20个人类与智能体实时共享一个模拟世界": "Agora-2 lets up to 20 people and agents share a simulated world in real time",
    "宣布 Copilot 迄今最大更新，将 Autopilot、Code、Home 和 Office 整合在一起，并可在 Teams 中调用 Copilot": "A major Copilot update brings together Autopilot, Code, Home and Office, with Copilot available in Teams",
    "ChatGPT Voice升级为运行GPT-6 Astra、Sol、Luna模型并首次可访问邮件、日历和Slack插件": "ChatGPT Voice adds GPT-6 Astra, Sol and Luna and access to email, calendar and Slack plugins",
    "Meta在Connect大会发布AI可穿戴设备Muse Charm，尚未发货，计划12月假期前发货": "Meta unveils the Muse Charm AI wearable at Connect, with shipment planned before the December holidays",
    "Claude Code Cloud sessions 正式结束研究预览并可用": "Claude Code Cloud sessions leave research preview and become available",
    "Meta Muse agent 正在准备集成 Telegram 和 Messenger，并可能集成 Signal": "Meta Muse agent is preparing Telegram and Messenger integrations, with Signal also possible",
    "Brassivo Research · 媒体快照与条件判断": "Brassivo Research · Media snapshots and conditional views",
    "仅供研究参考，不构成投资建议 · ": "For research only, not investment advice · ",
    "返回首页 ↗": "Back to home ↗",
    "EPS修正": "EPS Revisions",
    "盈利修正": "EPS Revisions",
    "全球流动性": "Global Liquidity",
    "美股板块": "US Sectors",
    "中国板块": "China Sectors",
    "美股个股": "US Stocks",
    "中国个股": "China Stocks",
    "返回 Brassivo 首页": "Back to Brassivo home",
    "返回 Brassivo Research 首页": "Back to Brassivo Research home",
    "本页目录": "On this page",
    "跳到资产台账": "Skip to asset ledger",
    "总览": "Overview",
    "资产": "Assets",
    "资料与方向变更": "Sources & changes",
    "资料": "Sources",
    "搜索": "Search",
    "市场": "Market",
    "全部市场": "All markets",
    "美股": "US",
    "A股": "A-shares",
    "港股": "Hong Kong",
    "股票代码或公司名": "Ticker or company name",
    "只匹配": "matched",
    "覆盖股票": "Stocks covered",
    "今日数值变化": "Value changes today",
    "期间滚动": "Rolling period",
    "趋势延续": "Trend continuation",
    "活动清单": "Active list",
    "可行动字段": "Actionable fields",
    "不计入变化提醒": "Excluded from change alerts",
    "最近方向记忆": "Most recent direction",
    "等待数据": "Waiting for data",
    "数据读取失败": "Unable to load data",
    "请稍后重试。": "Please try again later.",
    "重新读取": "Reload",
    "没有匹配的股票": "No matching stocks",
    "清除搜索词或切换市场筛选。": "Clear the search or change the market filter.",
    "数据时点": "Data as of",
    "全球流动性周期看板": "Global Liquidity Cycle Dashboard",
    "全球流动性周期看板：": "Global liquidity cycle dashboard: ",
    "本周立场": "This week’s stance",
    "流动性档位": "Liquidity regime",
    "本周要点": "Key points this week",
    "展开完整叙述": "Expand full analysis",
    "流动性传导链": "Liquidity transmission chain",
    "点击任一环节看明细": "Select a stage for details",
    "资产配置": "Asset allocation",
    "什么时候加风险": "When to add risk",
    "什么时候减风险": "When to reduce risk",
    "深入数据": "Data deep dive",
    "数据源：": "Sources: ",
    "框架推演，非投资建议。": "Framework analysis, not investment advice.",
    "保存为图片": "Save as image",
    "打分锚点（硬数据口径，分数不许脱离依据）": "Scoring anchors (scores must follow the stated data)"
  }));

  const originals = new WeakMap();
  let language = "zh";

  function readPreference() {
    const match = document.cookie.match(/(?:^|;\s*)brassivo_lang=(en|zh)(?:;|$)/);
    return match ? match[1] : "zh";
  }

  function savePreference(value) {
    document.cookie = `brassivo_lang=${value}; domain=.brassivo.com; path=/; max-age=31536000; SameSite=Lax`;
  }

  const attributes = ["aria-label", "placeholder", "title", "alt", "data-label"];

  function translate(source) {
    if (language !== "en") return source;
    if (translations.has(source)) return translations.get(source);
    const trimmed = source.trim();
    if (!translations.has(trimmed)) return source;
    return source.slice(0, source.indexOf(trimmed)) + translations.get(trimmed) + source.slice(source.indexOf(trimmed) + trimmed.length);
  }

  function translateTextNode(node) {
    if (!node || !node.parentElement || node.parentElement.closest("script,style,noscript,textarea,input,#brassivo-language-toggle")) return;
    let state = originals.get(node);
    // A renderer may reuse a node. Adopt its new source, but not our own output.
    if (!state || node.nodeValue !== state.rendered) state = { source: node.nodeValue, rendered: node.nodeValue };
    const result = translate(state.source);
    state.rendered = result;
    originals.set(node, state);
    if (node.nodeValue !== result) node.nodeValue = result;
  }

  function translateAttributes(root) {
    const elements = [];
    if (root instanceof Element) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll(attributes.map(name => `[${name}]`).join(",")));
    for (const element of elements) {
      if (element.id === "brassivo-language-toggle") continue;
      let values = originals.get(element);
      if (!values) { values = {}; originals.set(element, values); }
      for (const attribute of attributes) {
        if (!element.hasAttribute(attribute)) { delete values[attribute]; continue; }
        const current = element.getAttribute(attribute);
        let state = values[attribute];
        if (!state || current !== state.rendered) state = { source: current, rendered: current };
        const result = translate(state.source);
        state.rendered = result;
        values[attribute] = state;
        if (current !== result) element.setAttribute(attribute, result);
      }
    }
  }

  const chartStates = new WeakMap();

  function translateChartOption(option, states, path = "") {
    if (typeof option === "string") {
      let state = states.get(path);
      if (!state || option !== state.rendered) state = { source: option, rendered: option };
      state.rendered = translate(state.source);
      states.set(path, state);
      return state.rendered;
    }
    if (Array.isArray(option)) return option.map((item, index) => translateChartOption(item, states, `${path}.${index}`));
    if (option && Object.getPrototypeOf(option) === Object.prototype) {
      return Object.fromEntries(Object.entries(option).map(([key, item]) => [key, translateChartOption(item, states, `${path}.${key}`)]));
    }
    return option;
  }

  function translateCharts() {
    if (!window.echarts) return;
    for (const element of document.querySelectorAll("[_echarts_instance_]")) {
      const chart = window.echarts.getInstanceByDom(element);
      if (!chart || chart.isDisposed()) continue;
      let state = chartStates.get(chart);
      if (!state) {
        state = { strings: new Map(), setOption: chart.setOption };
        chartStates.set(chart, state);
        chart.setOption = function(option, ...args) {
          return state.setOption.call(this, translateChartOption(option, state.strings), ...args);
        };
      }
      const option = chart.getOption();
      const translated = translateChartOption(option, state.strings);
      // ECharts may enable ARIA implicitly when its defaults are replayed.
      // Preserve whether the source chart actually enabled this feature.
      if (translated.aria && option.aria.enabled === undefined) translated.aria.enabled = false;
      if (JSON.stringify(option) !== JSON.stringify(translated)) state.setOption.call(chart, translated, true);
    }
  }

  function apply(value) {
    language = value === "en" ? "en" : "zh";
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode);
    translateAttributes(document.body);
    translateCharts();
    const button = document.getElementById("brassivo-language-toggle");
    if (button) {
      button.textContent = language === "en" ? "中" : "EN";
      button.setAttribute("aria-label", language === "en" ? "Switch to Chinese" : "切换为英文");
      button.title = language === "en" ? "Switch to Chinese" : "切换为英文";
    }
  }

  function installArchiveNav() {
    const nav = document.querySelector("header.site-header .research-nav");
    if (!nav) return;
    for (const link of [...nav.querySelectorAll(":scope > a")]) {
      const url = new URL(link.href, location.href);
      if (url.hostname === "brassivo.com" && (url.pathname.startsWith("/macro") || url.pathname.startsWith("/honghao"))) {
        link.remove();
      } else if (url.hostname === "brassivo.com" && url.pathname.startsWith("/media") && link.textContent.trim() === "媒体焦点") {
        link.textContent = "市场焦点";
      } else if (url.hostname === "brassivo.com" && url.pathname.startsWith("/radar") && link.textContent.trim() === "核心美股") {
        link.textContent = "自选股研究";
      }
    }
    const epsLink = [...nav.querySelectorAll(":scope > a")].find(link => new URL(link.href, location.href).pathname.startsWith("/eps"));
    if (epsLink && ![...nav.querySelectorAll(":scope > a")].some(link => new URL(link.href, location.href).pathname.startsWith("/events"))) {
      const evLink = document.createElement("a");
      evLink.href = "https://brassivo.com/events/";
      evLink.textContent = "独立事件分析";
      nav.insertBefore(evLink, epsLink);
    }
    if (nav.querySelector(".archive-nav")) return;
    const archived = [...nav.querySelectorAll(":scope > a")].filter(link => {
      const host = new URL(link.href).hostname;
      return ["investment.brassivo.com", "stocks.brassivo.com", "china.brassivo.com"].includes(host);
    });
    if (!archived.length) return;
    const style = document.createElement("style");
    style.textContent = `
      .site-header .research-nav{overflow:visible;align-items:center}
      .archive-nav{position:relative;flex:none;font:inherit}
      .archive-nav>summary{display:flex;align-items:center;gap:6px;padding:9px 10px;border-radius:5px;list-style:none;cursor:pointer;color:#59616d;font-size:12px;font-weight:600;white-space:nowrap}
      .archive-nav>summary::-webkit-details-marker{display:none}
      .archive-nav>summary::after{content:"⌄";font-size:14px;line-height:1}
      .archive-nav[open]>summary,.archive-nav>summary:hover{background:#fff;color:#a65b1f}
      .archive-nav.has-current>summary{color:#a65b1f;box-shadow:inset 0 -2px #a65b1f}
      .archive-nav .archive-panel{position:absolute;top:100%;right:0;z-index:100;min-width:180px;padding:8px;background:#fff;border:1px solid #d9dee7;border-radius:6px;box-shadow:0 12px 28px rgba(23,28,36,.12)}
      .archive-nav .archive-panel a{display:block;margin:0;padding:9px 12px;text-align:left;line-height:1.5;font-size:12px}
      .archive-nav .archive-panel a:hover{background:#f6f7f9}
      @media(max-width:720px){header.site-header{display:flex;flex-wrap:wrap;height:auto!important;min-height:68px;padding-block:12px;gap:8px}header.site-header>.brassivo-language-toggle{position:static;margin-left:auto}header.site-header .research-nav{order:3;width:100%;margin:0;justify-content:flex-start;flex-wrap:wrap;gap:2px}header.site-header .research-nav>a,header.site-header .archive-nav>summary{padding:7px;font-size:11px}}
    `;
    document.head.append(style);
    const group = document.createElement("details");
    group.className = "archive-nav";
    if (archived.some(link => link.hasAttribute("aria-current"))) group.classList.add("has-current");
    const summary = document.createElement("summary");
    summary.textContent = "历史看板";
    const panel = document.createElement("div");
    panel.className = "archive-panel";
    panel.setAttribute("aria-label", "历史研究看板");
    panel.append(...archived);
    group.append(summary, panel);
    nav.append(group);
    group.addEventListener("pointerenter", event => { if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (min-width: 721px)").matches) group.open = true; });
    group.addEventListener("pointerleave", event => { if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (min-width: 721px)").matches && !group.contains(document.activeElement)) group.open = false; });
    group.addEventListener("focusout", event => { if (!group.contains(event.relatedTarget)) group.open = false; });
    group.addEventListener("keydown", event => { if (event.key === "Escape") { group.open = false; summary.focus(); } });
    document.addEventListener("click", event => { if (!group.contains(event.target)) group.open = false; });
  }

  function installButton() {
    const header = document.querySelector("header.site-header");
    if (!header || document.getElementById("brassivo-language-toggle")) return;
    const button = document.createElement("button");
    button.id = "brassivo-language-toggle";
    button.type = "button";
    button.className = "brassivo-language-toggle";
    button.style.cssText = "flex:none;border:1px solid #c77b2f;border-radius:6px;background:#fff;color:#8a5424;padding:7px 10px;font:inherit;font-size:12px;font-weight:600;line-height:1.2;cursor:pointer;";
    button.addEventListener("click", () => {
      const next = language === "en" ? "zh" : "en";
      savePreference(next);
      apply(next);
    });
    header.append(button);
  }

  window.BrassivoLanguage = {
    get language() { return language; },
    setLanguage(value) {
      const next = value === "en" ? "en" : "zh";
      savePreference(next);
      apply(next);
    },
    addTranslations(entries) {
      for (const [zh, en] of Object.entries(entries || {})) translations.set(zh, en);
      if (language === "en") apply("en");
    }
  };

  function start() {
    installArchiveNav();
    installButton();
    apply(readPreference());
    new MutationObserver((records) => {
      let chartAdded = false;
      for (const record of records) {
        if (record.type === "characterData") translateTextNode(record.target);
        if (record.type === "attributes") translateAttributes(record.target);
        for (const node of record.addedNodes) {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.matches("canvas,[_echarts_instance_]") || node.querySelector("canvas,[_echarts_instance_]")) chartAdded = true;
            const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) translateTextNode(walker.currentNode);
            translateAttributes(node);
          }
        }
      }
      if (chartAdded) translateCharts();
    }).observe(document.body, { childList: true, characterData: true, attributes: true, attributeFilter: attributes, subtree: true });
  }

  // Load the static corpus at page initialization, before offering the button.
  // A failed resource load leaves the Chinese page intact and emits a diagnostic.
  const resource = new URL("research-i18n.en.js", document.currentScript.src);
  resource.search = document.currentScript.src.includes("?") ? new URL(document.currentScript.src).search : "";
  const prepared = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = resource.href;
    script.onload = () => {
      if (!window.BrassivoPretranslations) { reject(new Error("Static English corpus missing")); return; }
      for (const [zh, en] of Object.entries(window.BrassivoPretranslations)) translations.set(zh, en);
      resolve();
    };
    script.onerror = () => reject(new Error("Static English corpus unavailable"));
    document.head.append(script);
  });
  const ready = document.readyState === "loading" ? new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, { once: true })) : Promise.resolve();
  Promise.all([prepared, ready]).then(start).catch(error => console.error("Brassivo language initialization:", error.message));
})();
