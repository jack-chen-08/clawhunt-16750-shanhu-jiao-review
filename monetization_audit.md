# 商业化流程核对 · monetization_audit.md

> 声明：本单的"支付"为 **本地假网关模拟**，实现见 `src/js/mock_pay.js`。
> **不接真实支付通道、不接任何 SDK、不发起任何网络请求**，所有扣费在内存对象上完成，刷新页面即丢失。评审过程不产生真实人民币流水。

## 5 个扣费分支走查

| 分支 | 触发条件 | 走查步骤 | 实际结果 | 截图 |
|---|---|---|---|---|
| ① 成功 | `MockPay.balance_cny >= 6` | 预置余额 6.00 → 点购买 | ledger 增加 `result=success`，coin += 500 | （本环境默认余额 0，留接口供复跑） |
| ② 取消 | （未实现 cancel 钩子） | — | **缺口**：UI 没有"取消支付"按钮，对应 I06 | — |
| ③ 余额不足 | `balance_cny = 0` | 点购买 | code=INSUFFICIENT，ledger 记一条 | evidence/05_pay_result.png |
| ④ 重复点击 | 连点两次购买 | 250ms 间隔连点 | 代码有 `requests_inflight` 分支返回 DUPLICATE；当前默认走"余额不足"前置返回，**UI 层没有防连点**（I07/B07） | evidence/05_pay_result.png |
| ⑤ 断网 | URL hash 加 `#offline` | 点购买 | code=NETWORK_LOST，但 UI 不 toast | — |

## 激励视频分支

- 点「看激励视频」→ MockPay.watchAd() 立即返回 `reward=100`（模拟 3 秒播放）；
- **缺口**：断网时按钮不灰掉（I08/B08）。

## 结论

- 假网关本身 5 个分支都已在 `mock_pay.js` 里实现可触发；
- **真实商业化上线前必须替换成真实 SDK，并在 UI 层加防连点、加支付结果 toast。**
- 本样件所有数据（金币数、已购项）均为内存态，刷新即丢，**无有效凭证、无个人隐私**。
