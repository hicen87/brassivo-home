window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-12-12 11:27 CST",
  "asOf": "2026-12-12",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 4.88% 处 ≥4.80% 高压区且临近 12-17 全球主要央行联合加息周（12-17 ECB/BoE 预计加息 + 12-18 BoJ 预计加息），大环境适配防守档（SGOV 吃息守底盘）"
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
    "us10y": "4.88%",
    "note": "10Y 美债基准 · 下个焦点：12-17 全球主要央行联合加息周（12-17 ECB/BoE 预计加息 + 12-18 BoJ 预计加息）"
  },
  "summary": {
    "equityPct": 32.08,
    "cashPct": 67.92
  },
  "factorCaps": [
    {
      "label": "权益总水位 & 单股集中上限",
      "kind": "max",
      "currentPct": 32.08,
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
      "currentPct": 67.92,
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
      "role": "零久期生息现金蓄水池",
      "gateCode": "CASH",
      "gateLabel": "生息现金底盘",
      "weightPct": 67.92,
      "maxWeightPct": null,
      "radarStatus": "随时划拨击球区 · 吃无风险短端利息",
      "radarLink": ""
    },
    {
      "ticker": "MSFT",
      "name": "微软 · Microsoft",
      "assetClass": "equity",
      "role": "企业级软件与云水电煤",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 32.08,
      "maxWeightPct": 45.0,
      "radarStatus": "69.4 看多 · 高性价比击球区（隐含 13.4%）",
      "radarLink": "/radar/#MSFT"
    },
    {
      "ticker": "BRK.A",
      "name": "伯克希尔 · Berkshire",
      "assetClass": "equity",
      "role": "保险浮存金 + 实体基建压舱石",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "74.3 看多 · 合理分批配置区（隐含 11.2%）",
      "radarLink": "/radar/#BRK.A"
    },
    {
      "ticker": "TSM",
      "name": "台积电 · TSMC",
      "assetClass": "equity",
      "role": "AI 先进制程垄断收费站",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "65.1 看多 · 合理分批配置区（隐含 12.5%）",
      "radarLink": "/radar/#TSM"
    },
    {
      "ticker": "GOOG",
      "name": "谷歌 · Alphabet",
      "assetClass": "equity",
      "role": "搜索/YouTube + 全栈 TPU 云",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "64.3 中性 · 高性价比击球区（隐含 13.2%）",
      "radarLink": "/radar/#GOOG"
    },
    {
      "ticker": "AMZN",
      "name": "亚马逊 · Amazon",
      "assetClass": "equity",
      "role": "AWS 云 + 物理履约与广告",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "61.4 中性 · 合理分批配置区（隐含 13.9%）",
      "radarLink": "/radar/#AMZN"
    },
    {
      "ticker": "AAPL",
      "name": "苹果 · Apple",
      "assetClass": "equity",
      "role": "22 亿活跃设备软硬生态",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 0.0,
      "maxWeightPct": 45.0,
      "radarStatus": "60.5 中性 · 透支高估区（隐含 8.7%）",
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
      "date": "2026-12-09（周三）",
      "event": "美联储 FOMC 议息 & AVGO/ADBE 财报（✅ 已落地）",
      "kind": "重大宏观窗口",
      "plan": "美联储 12–0 全票加息 25bp 且沃什公开撤掉“Fed Put”；博通（AVGO）FY27 AI 指引上调至 $1,250 亿证伪顶层算力崩塌，Adobe 失手暴露弱软件分化。"
    },
    {
      "date": "2026-12-10（周四）",
      "event": "美国 11 月 CPI & TSM 11 月营收 & 黄仁勋闭门听证（✅ 已落地）",
      "kind": "重大宏观窗口",
      "plan": "11 月 CPI 总体 3.7% / 核心 2.9% 未阻 1 月加息定价引发 474 只标普成分股普跌；TSM 11 月营收同比 +63.5% 强力验真；众院情报委闭门听证后对英伟达追责升级。"
    },
    {
      "date": "2026-12-11（周五）",
      "event": "美国联邦政府 CR 停摆死线 & 油价暴跌（✅ 已落地）",
      "kind": "周中补录事件",
      "plan": "参议院 85–14 推进众院干净版 CR 延至 2027-03-19 化解停摆；以色列艾森科特 58–50 就职新总理带动 WTI 暴跌 -6.06% 至 $76.95，推动 10Y 跌破 4.90% 至 4.883%。"
    },
    {
      "date": "2026-12-12（周六）",
      "event": "周度慢变量定锚窗口（✅ 已落地）",
      "kind": "周六定锚",
      "plan": "完成 SA 全池 11 只个股 + 2 只大宗（GOLD/USO）周度定锚，确认 BRK.A 解除超买、MSFT/GOOG/TSM 落入击球区，锁定下周 G20 与全球央行加息周条件触发价位。"
    },
    {
      "date": "2026-12-14～12-15（下周一至二）",
      "event": "迈阿密 G20 领导人峰会 & 中美“特习会”",
      "kind": "周中补录事件",
      "plan": "12 月核心地缘与关税/出口管制风向标；若释放斗而不破或缓和信号则维持防守档内择机补仓节奏，若意外破裂则严守当前 32.08% 仓位不动。"
    },
    {
      "date": "2026-12-17（下周四）",
      "event": "美国商务部长卢特尼克参院公开宣誓听证 & SGOV 税务核实日",
      "kind": "现金管理 / 观察",
      "plan": "① 观察出口管制执法追责与 NDAA 芯片限制是否外溢至台积电（TSM）；② 务必向直达客服核实 SGOV QII 免税口径，决定是否回避 12-18 年底二次除息日。"
    },
    {
      "date": "2026-12-17～12-18（下周四至五）",
      "event": "全球主要央行联合加息周（12-17 ECB/BoE 预计加息 + 12-18 BoJ 预计加息）",
      "kind": "重大宏观窗口",
      "plan": "继 12-09 美联储加息后，欧英日三大央行拟接力收紧凑齐“四连加息”；靴子全部落地且确认价格面卖压衰竭后，按 2026-12-12 确立的“MSFT（企业流量入口）+ GOOG（自研 TPU/云现金流反转）互补组合”思路：暂不继续加仓 MSFT，优先动用防守档剩余 ~12.9%（约 合规比例内） 额度分批建仓 GOOG（现价 $264.80 已落入击球区，优先盯 $235–$260）；后期若宏观水位升至均衡档（50%–75%），继续优先增配 GOOG（严守 MSFT+GOOG 同因子合计 ≤60%），超额部分再配低相关压舱石（BRK）或 TSM（$300–$325）。"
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
