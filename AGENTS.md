# Brassivo Research Public Site — Agent Entrypoint (`AGENTS.md`)

本仓库是 **Brassivo Research**（`https://brassivo.com/`）的**公开静态网站仓库**（GitHub Pages + Cloudflare）。接手任何修改前须遵守以下核心约束：

## 1. 公开脱敏红线（P0 阻断）
* **严禁提交任何隐私或私密数据**：不得包含个人真实资金金额、券商账户截图/股数、私人邮箱/电话、API 密钥、订阅 Token、邮件跟踪参数（`cmpid`、`utm_*`、`sref`）或本机私有文件路径。
* `portfolio/` 仅允许展示**纯百分比**配置与风控规则；`events/`、`media/`、`radar/` 严禁泄露私有凭证或未脱敏对话记录。

## 2. 核心内容与口径一致规范
* **BDM 0–100 统一极性铁律**：全站所有页面（`media/`、`events/`、`radar/`、`futures/`）统一遵循 `0 = 最鹰派 / 最利空`，`50 = 中性拉锯`，`100 = 最鸽派 / 最利多`，严禁反向定义刻度；权重统一采用 `1–25` 整数且按权重降序排列。
* **历史预测不可篡改**：事后复盘（如 `events/events-data.js` 的 `review` 字段）仅允许在原条目下方追加客观结果、Brier Score 与归因，**严禁事后修改原始情景概率或结论**。
* **移动端适配**：全站共用 `/mobile-adapt.css`，新增页面或卡片须保证竖屏（`375×812`）与横屏（`812×375`）零横向溢出。

## 3. 修改后必跑验收与发布流程
1. 每次改动静态 JS/CSS 后，必须同步刷新对应 `index.html` 中的 `?v=` 缓存版本号。
2. 推送前必须通过全套单元测试：
   ```bash
   node --test tests/*.test.mjs
   ```
3. 确认 `git status` 无意外追踪文件或隐私泄露后，再执行 `git push origin main`。

## 4. 权限边界
* 仅可按用户明确要求或已授权发布脚本更新对应静态页面与测试；不得在未经授权时删除现有历史研究页面或调整线上域名/Worker 生产配置。
