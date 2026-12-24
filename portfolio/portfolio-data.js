window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-12-24 15:14 CST",
  "asOf": "2026-12-24",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 4.98% 处 ≥4.80% 高压区，大环境适配防守档（SGOV 吃息守底盘）"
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
    "us10y": "4.98%",
    "note": "10Y 美债基准 · 下个焦点：常规宏观跟踪期"
  },
  "summary": {
    "equityPct": 32.73,
    "cashPct": 67.27
  },
  "factorCaps": [
    {
      "label": "权益总水位 & 单股集中上限",
      "kind": "max",
      "currentPct": 32.73,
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
      "currentPct": 67.27,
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
      "weightPct": 67.27,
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
      "weightPct": 32.73,
      "maxWeightPct": 45.0,
      "radarStatus": "72.2 看多 · 高性价比击球区（隐含 13.2%）",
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
      "radarStatus": "74.4 看多 · 合理分批配置区（隐含 11.0%）",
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
      "radarStatus": "65.0 看多 · 合理分批配置区（隐含 12.2%）",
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
      "radarStatus": "64.6 中性 · 合理分批配置区（隐含 12.8%）",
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
      "radarStatus": "62.1 中性 · 合理分批配置区（隐含 13.6%）",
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
      "radarStatus": "60.5 中性 · 透支高估区（隐含 8.6%）",
      "radarLink": "/radar/#AAPL"
    }
  ],
  "eventTriggers": [
    {
      "date": "2026-12-23（周三 · ✅ 已落地）",
      "event": "美国 11 月核心 PCE（环比 +0.2% / 同比 3.4%）+ 标普下调 NVDA 评级至 AA- + 美中官宣贸易休战延至 2027-07-10",
      "kind": "重大宏观窗口",
      "plan": "11 月核心 PCE 环比 0.2% 稳住底线但同比 3.4% 锁死 10Y 美债 5.01%–5.02% 与 1 月加息定价；贝森特官宣中美贸易休战延长半年至 2027-07-10、特朗普暗示倾向否决国会芯片法案，短线缓和脱钩风险，继续维持防守档纪律（剩余 ~12.3% 额度优先盯 GOOG $235–$265 回踩分批建仓）。"
    },
    {
      "date": "2026-12-26（周六 08:00）",
      "event": "下一次周度慢变量与组合定锚窗口",
      "kind": "周六定锚",
      "plan": "刷新 SA 全池 11 只个股 + 6 大衍生品慢变量体检与组合水位核算（SGOV 保持 Jacky 手动截图静态基线，有操作再同步更新）。"
    },
    {
      "date": "2026-12 下旬～2027-01（待定排期）",
      "event": "特朗普对 S.6088 芯片法案最终签否动作 & 中国稀土反制预案 & 参院传唤听证",
      "kind": "周中补录事件",
      "plan": "国会两党压倒性通过 S.6088 芯片出口管制法案，特朗普暗示倾向否决但尚未正式落锤；跟踪白宫最终签否与北京稀土清单动向，严守硬件/301 关税高敏感子因子 ≤35% 红线与防守档纪律。"
    },
    {
      "date": "2027-01-01 起（2027 年初）",
      "event": "德国 2027 创纪录国债发行启动 & 欧央行进一步加息窗口 / 英国央行 2 月加息复审",
      "kind": "重大宏观窗口",
      "plan": "欧央行年内第三次加息至 2.75% 叠加德国创纪录发债推升全球长端期限溢价，10Y 美债仍卡在 5.01% 临界位；继续以 10Y 是否有效回落至 4.85% 下方作为防守/均衡档切换核心标尺。"
    },
    {
      "date": "2027-01 下旬",
      "event": "美联储 1 月 FOMC 议息 & 日本央行（BoJ）1 月议息会议（逐次评估再加息窗口）",
      "kind": "重大宏观窗口",
      "plan": "市场定价美联储 1 月连续第二次加息概率 >80%，且植田和男将 1 月会议纳入再加息评估窗口；若 10Y 稳居 5.0% 上方且日元套息持续平仓，严守防守档与 SGOV 安全垫下限 ≥55%。"
    },
    {
      "date": "2027-07-10（延期后）",
      "event": "中美贸易休战半年展期到期日",
      "kind": "周中补录事件",
      "plan": "12-23 贝森特已官宣由原定 2027-01-10 延长半年至 2027-07-10，大幅缓解跨年关税脱钩尾部风险，持续跟踪履约与科技分轨进展。"
    },
    {
      "date": "任意交易日（突发）",
      "event": "极端价格硬触线 / 财报落地",
      "kind": "价格触发窗口",
      "plan": "任一双门禁美股跌进预设高性价比击球区，或涨进透支区 + RSI ≥70 超买，自动触发 4 问熔断检查并推 SGOV ↔ 股票调仓草案。"
    }
  ]
};
