# 引导漏斗 · onboarding_funnel.md

> 数据来源：无头跑录 `evidence/events.json` 与 `evidence/final_state.json`。
> 三段必过步骤：①按开始 → ②点新手引导 → ③进商店。

## 各步骤耗时与卡点

| 步骤 | 通过时刻（s） | 该步耗时（s） | 是否通过 | 截图 | 被什么挡住 |
|---|---|---|---|---|---|
| ① 按开始 | 2.942 | 0.364（相对 page_goto 2.578） | ✅ | evidence/02_after_start.png | 无 |
| ② 点新手引导 | 3.488 | 0.546 | ⚠️ 连点两次后卡住 | evidence/03_hint_stuck.png | 按钮无反馈、`onboarding_step` 停在 2（B01/B02） |
| ③ 进商店 | 4.170 | 0.682 | ✅（用户绕开引导自己点的） | evidence/04_shop.png | 没有自动跳转，靠手动点 |
| ④ 完成引导 | — | — | ❌ 未到达 | — | `onboarding_complete_ts = null`（B04） |

## 流失点结论

- **第 ② 步流失率最高**：连点两次仍无反馈，新手会以为游戏卡死，流失；
- **第 ④ 步根本没埋点**：无法统计真实完成率，运营侧盲飞；
- 建议：把"下一步"按钮做成高亮脉动，并在完成第 ③ 步时立即写 `onboarding_complete_ts`。
