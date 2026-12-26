# B07 · 快速连点购买按钮触发 INSUFFICIENT 而非 DUPLICATE（预期：重复点击拦截）

- 类别：商店
- 版本：v1.3.0
- 关卡：3·商店
- 复现率：85%

## 复现步骤（≤8 步）
1. 启动 `python3 -m http.server` 于 `src/` 目录
2. 浏览器打开 http://127.0.0.1:8000/index.html
3. 余额 0，连点两次「购买 6 元礼包」
4. 观察界面 / 读 `window.__SHANHU__.state`

## 期望
第二次点击应直接 toast「处理中，请勿重复」

## 实际
快速连点购买按钮触发 INSUFFICIENT 而非 DUPLICATE（预期：重复点击拦截）（与 state.json 对应）
