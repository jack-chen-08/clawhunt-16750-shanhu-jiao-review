# PROVENANCE · 来源与授权清单

逐件写明本交付包内每个文件的来源。

| 路径 | 来源 | 许可证 | 备注 |
|---|---|---|---|
| src/index.html | 自写 | MIT | 本目录 LICENSE.txt |
| src/js/main.js | 自写 | MIT | 评审样 bug 故意保留，便于复现 |
| src/js/mock_pay.js | 自写 | MIT | **本地假支付**，无真实通道 |
| trajectory/record_trajectory.py | 自写 | MIT | 依赖 Playwright（Apache-2.0） |
| evidence/*.png | 由 record_trajectory.py 无头跑录生成 | MIT | 程序渲染 |
| evidence/events.json / final_state.json / pay_ledger.json | 跑录产物 | MIT | 内存态虚拟数据 |
| bug_repro/B*/{repro.md,state.json,log.txt} | 评审撰写 | MIT | 逐条对应 issues.csv |
| bug_repro/B*/{before.png,after.png} | 复用 evidence/*.png | MIT | 占位截图 |
| review.md / issues.csv / monetization_audit.md / onboarding_funnel.md / version_map.json / README.md | 评审撰写 | MIT | — |

## 第三方依赖

- **Playwright for Python**（Apache-2.0）：仅用于无头跑录生成截图与日志，**不打进交付包 zip**，复跑时由使用方自行 `pip install playwright`。
- **Chromium**（BSD-style）：由 Playwright 驱动的本地无头浏览器，不进交付包。

## 合规声明

- 无真实客户/单位/人名；无真实商业项目素材；
- 无真实生产数据、无有效凭证、无个人隐私；
- 无真实支付通道、无真实广告 SDK、无登录系统；
- 所有"金币""礼包""余额"均为内存虚拟值，刷新即丢。
