window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2027-01-02 08:08 CST",
  "asOf": "2027-01-02",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 5.20% 处 ≥4.80% 高压区且临近 01-14 核心财报密集窗（TSM 1-14 / MSFT 1-27 / AAPL 1-28）& 美联储/日央行 1 月议息，大环境适配防守档（SGOV 吃息守底盘）"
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
    "us10y": "5.20%",
    "note": "10Y 美债基准 · 下个焦点：01-14 核心财报密集窗（TSM 1-14 / MSFT 1-27 / AAPL 1-28）& 美联储/日央行 1 月议息"
  },
  "summary": {
    "equityPct": 32.95,
    "cashPct": 67.05
  },
  "factorCaps": [
    {
      "label": "权益总水位 & 单股集中上限",
      "kind": "max",
      "currentPct": 32.95,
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
      "currentPct": 67.05,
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
      "weightPct": 67.05,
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
      "weightPct": 32.95,
      "maxWeightPct": 45.0,
      "radarStatus": "69.0 看多 · 高性价比击球区（隐含 13.2%）",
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
      "radarStatus": "74.1 看多 · 合理分批配置区（隐含 11.0%）",
      "radarLink": "/radar/#BRK.A"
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
      "radarStatus": "62.9 中性 · 合理分批配置区（隐含 13.1%）",
      "radarLink": "/radar/#GOOG"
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
      "radarStatus": "60.5 中性 · 合理分批配置区（隐含 12.3%）",
      "radarLink": "/radar/#TSM"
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
      "radarStatus": "60.3 中性 · 合理分批配置区（隐含 13.7%）",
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
      "radarStatus": "58.3 中性 · 透支高估区（隐含 8.7%）",
      "radarLink": "/radar/#AAPL"
    }
  ],
  "eventTriggers": [
    {
      "date": "2027-01-02（周六 08:00 · ✅ 已完成）",
      "event": "2027 开年周度慢变量与组合定锚窗口",
      "kind": "周六定锚",
      "plan": "已刷新 SA 全池 11 只个股 + 6 大衍生品慢变量体检与组合水位核算（美元总资产 $713,448 / +1.38%，领先 10% 年化标尺 +0.17pp）。"
    },
    {
      "date": "2027-01-04（下周一）",
      "event": "欧美及港 A 股节后全面复市流动性检验 & SGOV 股息核验",
      "kind": "现金管理 / 观察",
      "plan": "重点观察 10Y 5.20% 平台、DXY 107.45 双超买是否回吐以及对伊传闻真伪；若 GOOG 盘中回踩 $235–$265 黄金击球区且现卖压衰竭，过 4 问熔断检查后可动用防守档剩余 ~12.05% 额度分批建仓；同步核验 SGOV 12-18 股息 QII 扣税实况。"
    },
    {
      "date": "2027-01 上旬（发酵中）",
      "event": "S.6088 芯片管制生效后中方稀土反制细则 & 15% 精炼铜关税实盘消化",
      "kind": "重大宏观窗口",
      "plan": "密切跟踪北京稀土/关键材料反制清单及 COMEX 铜价在 MA200 关口换手，严守硬件/关税高敏感子因子 ≤35% 红线与防守档纪律。"
    },
    {
      "date": "2027-01-09（下周六 08:00）",
      "event": "下一次周度慢变量与组合定锚窗口",
      "kind": "周六定锚",
      "plan": "复盘 2027 首周机构全面复市后的量价格局与 TSM 财报前夕定锚。"
    },
    {
      "date": "2027-01-14～01-28",
      "event": "核心财报密集窗（TSM 1-14 / MSFT 1-27 / AAPL 1-28）& 美联储/日央行 1 月议息",
      "kind": "重大宏观窗口",
      "plan": "市场定价美联储 1 月连续加息概率 >80%，且植田和男将 1 月会议纳入再加息评估窗口；不赌财报前、不赌议息前，待落地后按 4 问熔断检查动态调仓（若 10Y 有效回落至 4.85% 下方则评估切回均衡档）。"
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
