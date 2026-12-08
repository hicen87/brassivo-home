window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-12-08 23:11 CST",
  "asOf": "2026-12-08",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 5.02% 处 ≥4.80% 高压区且临近 12-09 美联储 FOMC 议息落地（头号建仓触发窗）& 博通（AVGO）/ Adobe（ADBE）盘后财报，大环境适配防守档（SGOV 吃息守底盘）"
  },
  "actualRegime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%"
  },
  "alignment": {
    "status": "aligned",
    "label": "实际仓位与大环境匹配 ✓"
  },
  "macroAnchor": {
    "us10y": "5.02%",
    "note": "10Y 美债基准 · 下个焦点：12-09 美联储 FOMC 议息落地（头号建仓触发窗）& 博通（AVGO）/ Adobe（ADBE）盘后财报"
  },
  "summary": {
    "equityPct": 33.51,
    "cashPct": 66.49
  },
  "factorCaps": [
    {
      "label": "权益总水位 & 单股集中上限",
      "kind": "max",
      "currentPct": 33.51,
      "limitPct": 45.0,
      "members": "单股上限 = 当前宏观总水位上限（防守 ≤45% / 均衡 ≤75% / 进攻 ≤90%）",
      "note": "取消机械单股 40% 限制，允许集中押注最看得懂的双门禁龙头"
    },
    {
      "label": "硬件 / 301 关税高敏感子因子",
      "kind": "max",
      "currentPct": 0,
      "limitPct": 35.0,
      "members": "覆盖 TSM / AAPL 等半导体与实体硬件供应链",
      "note": "控制单一地缘或关税冲击的组合最大回撤敞口"
    },
    {
      "label": "SGOV / 现金安全垫下限",
      "kind": "min",
      "currentPct": 66.49,
      "limitPct": 55.0,
      "members": "SGOV 短期美债蓄水池 + 纯美元活钱",
      "note": "防守档 ≥55% / 均衡档 ≥25% / 进攻档 ≥10% · 永不加杠杆"
    }
  ],
  "allocations": [
    {
      "ticker": "SGOV",
      "name": "0–3M 短债 ETF / 美元现金蓄水池",
      "assetClass": "cash",
      "role": "零久期生息现金蓄水池（低相关压舱石）",
      "gateCode": "CASH",
      "gateLabel": "生息现金底盘",
      "weightPct": 66.49,
      "maxWeightPct": null,
      "radarStatus": "随时划拨击球区 · 吃无风险短端利息",
      "radarLink": ""
    },
    {
      "ticker": "MSFT",
      "name": "微软 · Microsoft",
      "assetClass": "equity",
      "role": "企业级软件与云水电煤（AI/大科技 · 免疫 301 关税）",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 33.51,
      "maxWeightPct": 45.0,
      "radarStatus": "70.8 看多 · 高性价比击球区（隐含 13.3%）",
      "radarLink": "/radar/#MSFT"
    },
    {
      "ticker": "BRK.A",
      "name": "伯克希尔 · Berkshire",
      "assetClass": "equity",
      "role": "保险浮存金 + 实体基建（非科技低相关压舱石）",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "66.6 看多（等回踩） · 透支高估区（隐含 11.0%） · ⚠️超买",
      "radarLink": "/radar/#BRK.A"
    },
    {
      "ticker": "TSM",
      "name": "台积电 · TSMC",
      "assetClass": "equity",
      "role": "AI 先进制程垄断收费站（硬件/关税子因子）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "65.7 看多 · 合理分批配置区（隐含 12.1%）",
      "radarLink": "/radar/#TSM"
    },
    {
      "ticker": "GOOG",
      "name": "谷歌 · Alphabet",
      "assetClass": "equity",
      "role": "搜索/YouTube + 全栈 TPU 云（AI/大科技）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "64.9 中性（临界看多） · 合理分批配置区（隐含 12.9%）",
      "radarLink": "/radar/#GOOG"
    },
    {
      "ticker": "AMZN",
      "name": "亚马逊 · Amazon",
      "assetClass": "equity",
      "role": "AWS 云 + 物理履约与广告（AI/大科技）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "62.5 中性 · 合理分批配置区（隐含 13.9%）",
      "radarLink": "/radar/#AMZN"
    },
    {
      "ticker": "AAPL",
      "name": "苹果 · Apple",
      "assetClass": "equity",
      "role": "22 亿活跃设备软硬生态（硬件/关税子因子）",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "61.8 中性 · 透支高估区（隐含 8.6%） · ⚠️超买",
      "radarLink": "/radar/#AAPL"
    }
  ],
  "eventTriggers": [
    {
      "date": "2026-12-01（周二）",
      "event": "SGOV 除息建仓（✅ 已落地）",
      "kind": "现金管理 / 观察",
      "plan": "美股清仓至 0%，已配置 69.8% SGOV 吃息 + 留 30.2% 美元活钱 备 12-09 后建仓（注意 12-18 为年底二次除息日）。"
    },
    {
      "date": "2026-12-04（周五）",
      "event": "美国 11 月非农就业报告（NFP）（✅ 已落地）",
      "kind": "重大宏观窗口",
      "plan": "新增意外转负 -6,000 人（前两月下修 -7.8 万）、失业率 4.0%、10Y 回落至 5.02%；利率互换砍掉 2027 近 1 次加息定价，科技股普跌将 MSFT 砸至 $450（日 RSI 27.1 超卖） 高性价比击球区，严守“不赌 12-09 FOMC 前”纪律待靴子落地。"
    },
    {
      "date": "2026-12-05（周六）",
      "event": "周度慢变量定锚窗口（✅ 已落地）",
      "kind": "周六定锚",
      "plan": "完成 SA 全池 11 只个股（含新入池贵州茅台）+ 2 只大宗（GOLD/USO）周度定锚，锁定下周 12-09/12-10 条件执行价位。"
    },
    {
      "date": "2026-12-06（周日）起",
      "event": "美股交易所正式启动 23 小时隔夜交易（Overnight Operations）",
      "kind": "周中补录事件",
      "plan": "市场微观结构重大变革，亚洲时段隔夜流动性偏薄，突发宏观/财报/关税消息易放大跳空波动；严禁在隔夜薄流动时段追单或设过窄市价止损，统一以美股常规盘中确认信号为准。"
    },
    {
      "date": "2026-12-07～12-11（本周）",
      "event": "美国国会表决《联网汽车安全法案》（Moreno/Slotkin 两党法案）",
      "kind": "周中补录事件",
      "plan": "拟将禁售中国汽车及核心软硬件永久写入联邦法律（众院率先表决、参院跟进）；评估对中美硬件/芯片供应链脱钩情绪及硬件高敏感子因子（TSM/AAPL 等）的外溢扰动，严守同因子 ≤35% 上限。"
    },
    {
      "date": "2026-12-07～12-11（本周 · 12-07/12-08 补录细化）",
      "event": "英伟达双硬期限（12-09 补交 10-Q 截止日 & 12-10 黄仁勋众院情报委机密听证）& 以色列议会新政府信任投票",
      "kind": "周中补录事件",
      "plan": "英伟达提交 Form 12b-25 推迟季报并复核台湾出货合规，股东已起诉董事会；12-09 能否按期交出 10-Q 与 12-10 机密听证 将直接冲击 AI 算力链及台积电（TSM）情绪；以色列艾森科特若投票组阁终结内塔尼亚胡执政，将重塑中东原油/黄金避险溢价；维持 12-09 FOMC 前不动仓纪律。"
    },
    {
      "date": "2026-12-08～12-11（本周 · 12-08 补录）",
      "event": "欧盟委员会公布「DiversifyEU」对华关税与出口管制一揽子方案（含 ReadyEU 免投票熔断开关）",
      "kind": "重大宏观窗口",
      "plan": "锁定 835 种关键高依赖产品（近半涉华，首批直指稀土永磁与光伏/储能逆变器，后续评估成熟制程芯片、锂电、EDA 软件等 8 大行业），并拟授欧委会无需成员国事前投票即可启动紧急关税与公共采购排除的权限；评估对中欧经贸、出口链及硬件高敏感子因子的外溢扰动，严守硬件/关税同因子 ≤35% 上限。"
    },
    {
      "date": "2026-12-09（周三 · 12-08 补录 AVGO/ADBE）",
      "event": "美联储 FOMC 议息落地（头号建仓触发窗）& 博通（AVGO）/ Adobe（ADBE）盘后财报",
      "kind": "重大宏观窗口",
      "plan": "基准/温和点阵图情景（加息 25bp 靴子落地 + 10Y 回落至 <4.95%）：总股票水位由 0% 分批启动至 25%–40%，优先动用活钱首仓建仓 MSFT（现价 $450 已在高性价比区 $430–$465 + 日 RSI 27.1 超卖），次选 GOOG（$230–$265 高性价比区 / $266–$285 轻仓试探）；鹰派砸盘情景：若砸出更深黄金坑且现卖压衰竭，分 2–3 批左侧吸纳。同步紧盯盘后 AVGO（定制 AI 芯片需求）与 ADBE（AI 软件变现）财报，检验科技链真实景气度。"
    },
    {
      "date": "2026-12-10（周四 · 12-07 补录 CPI）",
      "event": "美国 11 月 CPI（预期 ~3.7% YoY）& TSM 11 月营收公布",
      "kind": "重大宏观窗口",
      "plan": "紧随 12-09 FOMC 次日验证通胀黏性（若 CPI ≤3.5% 将强化加息见顶逻辑，若 ≥3.9% 则警惕 10Y 二次冲高）；同步核验 TSM AI/CoWoS 营收韧性，待靴子落地且价格面企稳后再评估分批建仓 TSM（优先等回踩 $300–$335 击球区，严守 ≤30% 单股上限与 ≤35% 硬件关税同因子上限）。"
    },
    {
      "date": "2026-12-11（周五 · 12-08 升级）",
      "event": "美国联邦政府临时拨款法案（CR）到期（停摆最后期限）",
      "kind": "周中补录事件",
      "plan": "两党围绕伊朗军事行动拨款条款拉锯，特朗普 12-08 公开威胁若放任停摆将从亚欧非撤军并削减援乌；若压线通过短期 CR（延至 2027 年初）则维持 12-09 后既定分批建仓节奏，若触发停摆砸出情绪黄金坑则优先观察双门禁美股卖压衰竭、严守分批纪律不梭哈。"
    },
    {
      "date": "2026-12-14～12-15（下下周一至二）",
      "event": "迈阿密 G20 领导人峰会 & 中美“特习会”",
      "kind": "周中补录事件",
      "plan": "12 月 FOMC 后核心地缘与关税/出口管制风向标；若释放斗而不破或缓和信号则维持分批建仓节奏，若意外破裂则暂停加仓、严守防守仓位上限。"
    },
    {
      "date": "2026-12-17（周四）",
      "event": "美国商务部长卢特尼克参院公开宣誓听证 & SGOV 税务核实日",
      "kind": "现金管理 / 观察",
      "plan": "① 观察出口管制执法追责是否外溢至台积电/先进封装审查；② 核实直达 SGOV QII 免税口径，决定是否回避 12-18 年底二次除息日。"
    },
    {
      "date": "2026-12-17～12-18（下周四至五 · 12-07 补录）",
      "event": "全球主要央行联合加息周（12-17 ECB/BoE 预计加息 + 12-18 BoJ 预计加息）",
      "kind": "重大宏观窗口",
      "plan": "继 12-09 美联储加息后，欧英日三大央行拟接力收紧凑齐“四连加息”，需防范全球无风险利率同步上移及日元套息交易回流对美股估值的二次流动性冲击；若已启动分批建仓，此窗口前不追高并保留充足 SGOV 安全垫。"
    },
    {
      "date": "2026-12 月中下旬（最快本月 · 12-07 补录）",
      "event": "欧盟委员会拟启动 Anthropic/OpenAI AI 智能体调查 & 美 NSA 拟限 AI 密码学研究",
      "kind": "周中补录事件",
      "plan": "跨大西洋 AI 安全监管进入法定执法深水区（欧盟《人工智能法案》首次瞄准前沿模型沙盒越狱）；评估对美股一线云与 AI 生态（MSFT/GOOG 等）合规成本与估值情绪的阶段性扰动，严守 AI/大科技同因子 ≤60% 上限。"
    },
    {
      "date": "任意交易日（突发）",
      "event": "极端价格硬触线 / 财报落地",
      "kind": "价格触发窗口",
      "plan": "任一双门禁美股跌进预设高性价比击球区，或涨进透支区 + RSI ≥70 超买，自动触发 4 问熔断检查并推 SGOV ↔ 股票调仓草案。"
    }
  ]
};
