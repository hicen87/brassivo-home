window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-11-30 14:42 CST",
  "asOf": "2026-11-30",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%"
  },
  "macroAnchor": {
    "us10y": "4.92%",
    "note": "10Y 美债基准 · 12-09 FOMC 议息临近"
  },
  "summary": {
    "equityPct": 22.3,
    "cashPct": 77.7
  },
  "factorCaps": [
    {
      "label": "AI 算力 / 大科技同因子",
      "kind": "max",
      "currentPct": 22.3,
      "limitPct": 60.0,
      "members": "覆盖 MSFT / META / TSM / GOOG / AMZN / AAPL / NVDA",
      "note": "防止多只科技成长股在利率或 CapEx 周期中同涨同跌"
    },
    {
      "label": "硬件 / 301 关税高敏感子因子",
      "kind": "max",
      "currentPct": 22.3,
      "limitPct": 35.0,
      "members": "覆盖 TSM / AAPL / NVDA 等半导体与实体硬件供应链",
      "note": "控制单一地缘或关税冲击的组合最大回撤敞口"
    },
    {
      "label": "低相关防御压舱石",
      "kind": "min",
      "currentPct": 77.7,
      "limitPct": 40.0,
      "members": "SGOV 短期美债蓄水池 + BRK.A 实体保险基建",
      "note": "防守/均衡档 ≥40%，极端进攻档常备 ≥10% SGOV"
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
      "weightPct": 77.7,
      "maxWeightPct": null,
      "radarStatus": "随时划拨击球区 · 吃无风险短端利息",
      "radarLink": ""
    },
    {
      "ticker": "TSM",
      "name": "台积电 · TSMC",
      "assetClass": "equity",
      "role": "AI 先进制程垄断收费站（硬件/关税子因子）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 22.3,
      "maxWeightPct": 30.0,
      "radarStatus": "67.0 看多 · 合理分批配置区",
      "radarLink": "/radar/#TSM"
    },
    {
      "ticker": "MSFT",
      "name": "微软 · Microsoft",
      "assetClass": "equity",
      "role": "企业级软件与云水电煤（AI/大科技 · 免疫 301 关税）",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 0.0,
      "maxWeightPct": 40.0,
      "radarStatus": "71.1 看多 · 合理分批配置区",
      "radarLink": "/radar/#MSFT"
    },
    {
      "ticker": "META",
      "name": "Meta Platforms",
      "assetClass": "equity",
      "role": "社交效果广告水电厂（AI/大科技 · 免疫 301 关税）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 30.0,
      "radarStatus": "70.8 看多 · 合理分批配置区",
      "radarLink": "/radar/#META"
    },
    {
      "ticker": "BRK.A",
      "name": "伯克希尔 · Berkshire",
      "assetClass": "equity",
      "role": "保险浮存金 + 实体基建（非科技低相关压舱石）",
      "gateCode": "PASS",
      "gateLabel": "干净通过",
      "weightPct": 0.0,
      "maxWeightPct": 40.0,
      "radarStatus": "66.8 看多 · 观察区间 · ⚠️超买",
      "radarLink": "/radar/#BRK.A"
    },
    {
      "ticker": "GOOG",
      "name": "谷歌 · Alphabet",
      "assetClass": "equity",
      "role": "搜索/YouTube + 全栈 TPU 云（AI/大科技）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 30.0,
      "radarStatus": "65.2 看多 · 合理分批配置区",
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
      "maxWeightPct": 25.0,
      "radarStatus": "63.0 中性 · 合理分批配置区",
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
      "maxWeightPct": 40.0,
      "radarStatus": "62.3 中性 · 透支高估区 · ⚠️超买",
      "radarLink": "/radar/#AAPL"
    },
    {
      "ticker": "NVDA",
      "name": "英伟达 · NVIDIA",
      "assetClass": "equity",
      "role": "算力硬件周期之王（双门禁未过 · 仅观察）",
      "gateCode": "FAIL",
      "gateLabel": "未通过(治理/SEC风险)",
      "weightPct": 0.0,
      "maxWeightPct": 0.0,
      "radarStatus": "49.9 中性 · 合理分批配置区",
      "radarLink": "/radar/#NVDA"
    }
  ],
  "eventTriggers": [
    {
      "date": "2026-12-01（周二）",
      "event": "SGOV 除息低开 + NVDA 国会听证",
      "kind": "现金管理 / 观察",
      "plan": "除息低开后将约 55%–65% 闲置美元切入 SGOV 生息，保留约 15%–20% 机动活钱待命；NVDA 双门禁未过，仅观察不参与。"
    },
    {
      "date": "2026-12-05（周六）",
      "event": "周度慢变量定锚窗口",
      "kind": "周六定锚",
      "plan": "刷新 SA Watchlist 全池四维得分、10% 反向 DCF 击球区与同因子敞口，校准下周条件执行价位。"
    },
    {
      "date": "2026-12-09（周三）",
      "event": "美联储 FOMC 议息会议落地",
      "kind": "重大宏观窗口",
      "plan": "不赌议息前；若落地后 10Y 美债回落至 <4.85%，总股票水位由防守档（22.3%）上调至均衡档下沿（40%–55%），优先分批配置 MSFT / META；若鹰派砸盘入高性价比击球区，分 2–3 批卖 SGOV 吸纳。"
    },
    {
      "date": "2026-12-10（周四）",
      "event": "TSM 11 月营收公布",
      "kind": "企业基本面窗口",
      "plan": "若 AI/CoWoS 营收延续高增且 12-09 议息落地、价格面企稳，评估动用距 30% 单股上限剩余约 7.7pp 的合规空间。"
    },
    {
      "date": "任意交易日（突发）",
      "event": "极端击球区 / RSI ≥70 超买硬触线",
      "kind": "价格触发窗口",
      "plan": "双门禁通过美股跌入高性价比击球区（低买），或涨入偏贵透支区且 RSI ≥70 超买（高卖回 SGOV 再平衡），过 4 问熔断检查后分批执行。"
    }
  ]
};
