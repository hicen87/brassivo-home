window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-12-26 08:09 CST",
  "asOf": "2026-12-26",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 5.03% 处 ≥4.80% 高压区且临近 01-01 德国 2027 创纪录国债发行启动 & 欧央行进一步加息窗口 / 英国央行 2 月加息复审，大环境适配防守档（SGOV 吃息守底盘）"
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
    "us10y": "5.03%",
    "note": "10Y 美债基准 · 下个焦点：01-01 德国 2027 创纪录国债发行启动 & 欧央行进一步加息窗口 / 英国央行 2 月加息复审"
  },
  "summary": {
    "equityPct": 33.41,
    "cashPct": 66.59
  },
  "factorCaps": [
    {
      "label": "权益总水位 & 单股集中上限",
      "kind": "max",
      "currentPct": 33.41,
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
      "currentPct": 66.59,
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
      "weightPct": 66.59,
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
      "weightPct": 33.41,
      "maxWeightPct": 45.0,
      "radarStatus": "72.6 看多 · 合理分批配置区（隐含 13.1%）",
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
      "radarStatus": "74.2 看多 · 合理分批配置区（隐含 11.0%）",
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
      "radarStatus": "65.4 看多 · 合理分批配置区（隐含 12.9%）",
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
      "radarStatus": "63.4 中性 · 合理分批配置区（隐含 12.2%）",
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
      "radarStatus": "62.5 中性 · 合理分批配置区（隐含 13.6%）",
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
      "radarStatus": "60.0 中性 · 透支高估区（隐含 8.6%） · ⚠️超买",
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
      "date": "2026-12-26（周六 08:00 · ✅ 已完成）",
      "event": "周度慢变量与组合定锚窗口",
      "kind": "周六定锚",
      "plan": "已刷新 SA 全池 11 只个股 + 6 大衍生品慢变量体检与组合水位核算（美元总资产 $717,810 / +2.00%，领先 10% 年化标尺 +0.98pp）。"
    },
    {
      "date": "2026-12-28（下周一）",
      "event": "节后欧美港股复市跨年流动性窗口 & SGOV 股息扣税核验",
      "kind": "现金管理 / 观察",
      "plan": "观察节后放量下 NQ/QQQ 对 MA200 攻守与 10Y 5.0% 平台表现；若 GOOG 回踩 $235–$265 击球区且卖压衰竭，可动用防守档剩余 ~11.6% 额度分批建仓。"
    },
    {
      "date": "2026-12 下旬～2027-01（⚠️ 12-24 反转升温）",
      "event": "特朗普正式签字 S.6088《2026 出口管制现代化法案》& 中国稀土反制细则",
      "kind": "周中补录事件",
      "plan": "国会两党压倒性通过 S.6088（参院全票 / 众院 331–0）；12-24 特朗普向 NBC 确认“将签署、不否决”，中国驻美使馆随即警告“坚决反制”；密切跟踪豁免细则与北京稀土清单动向，严守硬件/301 关税高敏感子因子 ≤35% 红线与防守档纪律。"
    },
    {
      "date": "2027-01-01 起（2027 年初）",
      "event": "德国 2027 创纪录国债发行启动 & 欧央行进一步加息窗口 / 英国央行 2 月加息复审",
      "kind": "重大宏观窗口",
      "plan": "德国创纪录发债与东京核心 CPI 3.1% 推升全球长端期限溢价，10Y 美债稳钉 5.028%；继续以 10Y 是否有效回落至 4.85% 下方作为防守/均衡档切换核心标尺。"
    },
    {
      "date": "2027-01-02（下周六 08:00）",
      "event": "下一次周度慢变量与组合定锚窗口",
      "kind": "周六定锚",
      "plan": "复盘 2026 年末收官与 2027 开年流动性定锚。"
    },
    {
      "date": "2027-01-14～01-28",
      "event": "核心财报密集窗（TSM 1-14 / MSFT 1-27 / AAPL 1-28）& 美联储/日央行 1 月议息",
      "kind": "重大宏观窗口",
      "plan": "市场定价美联储 1 月连续加息概率 >80%，且植田和男将 1 月会议纳入再加息评估窗口；不赌财报前、不赌议息前，待落地后按 4 问熔断检查动态调仓。"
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
