# B04 · 新手引导完成率埋点 onboarding_complete_ts 永远为 null

- 类别：留存
- 版本：v1.3.0
- 关卡：1·第一关
- 复现率：100%

## 复现步骤（≤8 步）
1. 启动 `python3 -m http.server` 于 `src/` 目录
2. 浏览器打开 http://127.0.0.1:8000/index.html
3. 完成引导四步后读取 window.__SHANHU__.state
4. 观察界面 / 读 `window.__SHANHU__.state`

## 期望
第 4 步完成时写入 onboarding_complete_ts

## 实际
新手引导完成率埋点 onboarding_complete_ts 永远为 null（与 state.json 对应）
