window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-12-01 20:14 CST",
  "asOf": "2026-12-01",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 4.92% 处 ≥4.80% 高压区且临近 12-03 黄仁勋参议院银行委员会公开宣誓听证，大环境适配防守档（SGOV 吃息守底盘）"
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
    "us10y": "4.92%",
    "note": "10Y 美债基准 · 下个焦点：12-03 黄仁勋参议院银行委员会公开宣誓听证"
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
      "radarStatus": "66.8 看多 · 透支高估区 · ⚠️超买",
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
      "radarStatus": "49.9 中性 · ⛔ 门禁熔断（仅观察）",
      "radarLink": "/radar/#NVDA"
    }
  ],
  "eventTriggers": [
    {
      "date": "2026-12-01（周二）",
      "event": "SGOV 除息低开 + NVDA 众院闭门听证 & ISM/JOLTS",
      "kind": "现金管理 / 观察",
      "plan": "除息低开后配置 约 55%–65% 闲置资金切入 SGOV 吃息，留 约 15%–20% 机动活钱待命；NVDA 仅观察不参与（同步关注 10Y 是否击穿 5.00% 红线）。"
    },
    {
      "date": "2026-12-03（周四）",
      "event": "黄仁勋参议院银行委员会公开宣誓听证",
      "kind": "周中补录事件",
      "plan": "周中补录（聚焦 AI 出口管制与国安审查，叠加白宫考虑政府入股 Nvidia 传闻）：NVDA 因双门禁未过仍严禁参与；重点评估听证是否升级对台积电/先进封装的 301/出口管制外溢风险，若引发 TSM 情绪错杀跌入高性价比区，仍坚持等 12-09 FOMC + 12-10 TSM 营收双靴子落地后再决定是否动用余量。"
    },
    {
      "date": "2026-12-04（周五）",
      "event": "美国 11 月非农就业报告（NFP）",
      "kind": "重大宏观窗口",
      "plan": "FOMC 静默期前最终定调数据（预期新增 +9.0 万、失业率 4.1%），直接检验债市“本轮再加息 3 次”定价；若数据偏热砸出 10Y >5% 黄金坑且双门禁美股入高性价比区则观察左侧分批，若温和降温则待 12-05 周六定锚后部署。"
    },
    {
      "date": "2026-12-05（周六）",
      "event": "周度慢变量定锚窗口",
      "kind": "周六定锚",
      "plan": "刷新 SA 全池四维得分与击球区，复核 12-09 FOMC 前后条件执行价位。"
    },
    {
      "date": "2026-12-09（周三）",
      "event": "美联储 FOMC 议息落地",
      "kind": "重大宏观窗口",
      "plan": "基准/鸽派情景（10Y 回落至 <4.85%）：总股票水位上调至 40%–55%（均衡档下沿），优先分批建仓 MSFT（合理区 $470–$520 / 高性价比 $430–$465）与 META（合理区 $616–$680 / 高性价比 $540–$615）；鹰派砸盘情景：若砸入高性价比区且现卖压衰竭，分 2–3 批卖 SGOV 左侧分批吸纳。"
    },
    {
      "date": "2026-12-10（周四）",
      "event": "TSM 11 月营收公布",
      "kind": "企业基本面窗口",
      "plan": "若 AI/CoWoS 营收延续高增且 12-09 靴子已落地、价格面企稳，评估动用距 30% 上限剩余约 约 7.7pp 合规余量加仓 TSM。"
    },
    {
      "date": "任意交易日（突发）",
      "event": "极端价格硬触线 / 财报落地",
      "kind": "价格触发窗口",
      "plan": "任一双门禁美股跌进高性价比击球区，或涨进透支区 + RSI ≥70 超买，自动触发 4 问熔断检查并推 SGOV ↔ 股票调仓草案。"
    }
  ]
};
