window.BRASSIVO_PORTFOLIO_DATA = {
  "updatedAt": "2026-12-04 20:14 CST",
  "asOf": "2026-12-04",
  "regime": {
    "key": "defensive",
    "label": "防守档",
    "targetBand": "股票 20%–45% / SGOV 55%–80%",
    "reason": "10Y 美债 4.92% 处 ≥4.80% 高压区且临近 12-04 美国 11 月非农就业报告（NFP），大环境适配防守档（SGOV 吃息守底盘）"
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
    "note": "10Y 美债基准 · 下个焦点：12-04 美国 11 月非农就业报告（NFP）"
  },
  "summary": {
    "equityPct": 0,
    "cashPct": 100.0
  },
  "factorCaps": [
    {
      "label": "AI 算力 / 大科技同因子",
      "kind": "max",
      "currentPct": 0,
      "limitPct": 60.0,
      "members": "覆盖 MSFT / META / TSM / GOOG / AMZN / AAPL / NVDA",
      "note": "防止多只科技成长股在利率或 CapEx 周期中同涨同跌"
    },
    {
      "label": "硬件 / 301 关税高敏感子因子",
      "kind": "max",
      "currentPct": 0,
      "limitPct": 35.0,
      "members": "覆盖 TSM / AAPL / NVDA 等半导体与实体硬件供应链",
      "note": "控制单一地缘或关税冲击的组合最大回撤敞口"
    },
    {
      "label": "低相关防御压舱石",
      "kind": "min",
      "currentPct": 100.0,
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
      "weightPct": 100.0,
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
      "weightPct": 0.0,
      "maxWeightPct": 40.0,
      "radarStatus": "71.1 看多 · 高性价比击球区（隐含 13.1%）",
      "radarLink": "/radar/#MSFT"
    },
    {
      "ticker": "TSM",
      "name": "台积电 · TSMC",
      "assetClass": "equity",
      "role": "AI 先进制程垄断收费站（硬件/关税子因子）",
      "gateCode": "PASS_WITH_RESERVE",
      "gateLabel": "通过(有保留)",
      "weightPct": 0.0,
      "maxWeightPct": 30.0,
      "radarStatus": "67.0 看多 · 合理分批配置区（隐含 11.9%）",
      "radarLink": "/radar/#TSM"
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
      "radarStatus": "66.8 看多 · 合理分批配置区（隐含 11.1%）",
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
      "radarStatus": "65.2 看多 · 高性价比击球区（隐含 12.8%）",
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
      "radarStatus": "63.0 中性 · 高性价比击球区（隐含 13.8%）",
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
      "radarStatus": "62.3 中性 · 观察等待区（隐含 8.6%） · ⚠️超买",
      "radarLink": "/radar/#AAPL"
    },
    {
      "ticker": "TSLA",
      "name": "特斯拉",
      "assetClass": "equity",
      "role": "SA 自选美股池",
      "gateCode": "FAIL",
      "gateLabel": "未通过(盈利<10年/单人依赖)",
      "weightPct": 0.0,
      "maxWeightPct": 0.0,
      "radarStatus": "43.7 中性 · ⛔ 门禁熔断（仅观察）",
      "radarLink": "/radar/#TSLA"
    }
  ],
  "eventTriggers": [
    {
      "date": "2026-12-01（周二）",
      "event": "SGOV 除息建仓（✅ 已落地）",
      "kind": "现金管理 / 观察",
      "plan": "美股清仓至 0%，已配置 69.7% SGOV 吃息 + 留 30.3% 美元活钱 备 12-09 后建仓（注意 12-18 为年底二次除息日）。"
    },
    {
      "date": "2026-12-03（周四）",
      "event": "黄仁勋参议院银行委员会公开宣誓听证（✅ 已落地）",
      "kind": "周中补录事件",
      "plan": "两党高压质询英伟达芯片转口与 Megaspeed 丑闻，特朗普公开护盘；但参院银行委已压倒性投票正式授权对商务部长卢特尼克签发传票，逼出 12-17 公开听证，空仓期继续严守观望纪律。"
    },
    {
      "date": "2026-12-04（周五）",
      "event": "美国 11 月非农就业报告（NFP）",
      "kind": "重大宏观窗口",
      "plan": "FOMC 静默期前最终定调数据（预期新增 +9.0 万、失业率 4.1%）；若数据偏热砸出 10Y >5% 黄金坑且双门禁美股入高性价比区则观察左侧分批，若温和降温则待 12-05 周六定锚后部署。"
    },
    {
      "date": "2026-12-05（周六）",
      "event": "周度慢变量定锚窗口",
      "kind": "周六定锚",
      "plan": "刷新 SA 全池四维得分与击球区，复核 12-09 FOMC 前后条件执行价位。"
    },
    {
      "date": "2026-12-06（周日）起",
      "event": "美股交易所正式启动 23 小时隔夜交易（Overnight Operations）",
      "kind": "周中补录事件",
      "plan": "市场微观结构重大变革，亚洲时段隔夜流动性偏薄，突发宏观/财报/关税消息易放大跳空波动；严禁在隔夜薄流动时段追单或设过窄市价止损，统一以美股常规盘中确认信号为准。"
    },
    {
      "date": "2026-12-07～12-11（下周）",
      "event": "美国国会表决《联网汽车安全法案》（Moreno/Slotkin 两党法案）",
      "kind": "周中补录事件",
      "plan": "拟将禁售中国汽车及核心软硬件永久写入联邦法律（众院率先表决、参院跟进）；评估对中美硬件/芯片供应链脱钩情绪及硬件高敏感子因子（TSM/AAPL 等）的外溢扰动，严守同因子 ≤35% 上限。"
    },
    {
      "date": "2026-12-09（周三）",
      "event": "美联储 FOMC 议息落地",
      "kind": "重大宏观窗口",
      "plan": "基准/鸽派情景（10Y 回落至 <4.85%）：总股票水位由 0% 分批启动至 35%–50%，优先分批建仓 MSFT（合理区 $470–$520 / 高性价比 $430–$465）与 GOOG / TSM；鹰派砸盘情景：若砸入高性价比区且现卖压衰竭，分 2–3 批卖 SGOV 左侧分批吸纳。"
    },
    {
      "date": "2026-12-10（周四）",
      "event": "TSM 11 月营收公布",
      "kind": "企业基本面窗口",
      "plan": "若 AI/CoWoS 营收延续高增且 12-09 靴子已落地、价格面企稳，评估重新分批建仓 TSM（严守 ≤30% 单股上限与 ≤35% 硬件关税同因子上限）。"
    },
    {
      "date": "2026-12-11（周五）",
      "event": "美国联邦政府临时拨款法案（CR）到期（停摆最后期限）",
      "kind": "周中补录事件",
      "plan": "民主党正借预算谈判施压加入限制对伊朗军事行动的条款，两党拉锯加剧短期政策与财政不确定性；若按期通过临时拨款则维持 12-09 FOMC 后既定分批建仓节奏，若意外触发停摆砸出情绪黄金坑则优先观察双门禁美股是否现卖压衰竭、严守分批纪律不梭哈。"
    },
    {
      "date": "2026-12-14～12-15（下周一至周二）",
      "event": "迈阿密 G20 领导人峰会 & 中美“特习会”",
      "kind": "周中补录事件",
      "plan": "12 月 FOMC 之后核心地缘与关税/出口管制风向标（会前叠加金正恩访华与太空军事博弈筹码加压）；若释放斗而不破或缓和信号则维持分批建仓节奏，若意外破裂则暂停加仓、严守防守仓位上限。"
    },
    {
      "date": "2026-12-17（周四）",
      "event": "美国商务部长卢特尼克参院银行委公开宣誓听证（原闭门升级·已授权传票背书）",
      "kind": "周中补录事件",
      "plan": "参院银行委 12-03 压倒性投票授权传票，卢特尼克被迫由闭门面谈改走公开听证；重点观察出口管制执法追责是否外溢至台积电/先进封装的新一轮实体清单或硬件审查，建仓后严守硬件/关税敏感子因子 ≤35% 上限。"
    },
    {
      "date": "任意交易日（突发）",
      "event": "极端价格硬触线 / 财报落地",
      "kind": "价格触发窗口",
      "plan": "任一双门禁美股跌进高性价比击球区，或涨进透支区 + RSI ≥70 超买，自动触发 4 问熔断检查并推 SGOV ↔ 股票调仓草案。"
    }
  ]
};
