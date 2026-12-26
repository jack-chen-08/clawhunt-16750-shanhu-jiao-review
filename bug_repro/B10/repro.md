# B10 · Canvas 鱼在窗口缩放后位置不重置、飞出画布边界

- 类别：性能
- 版本：v1.0.0
- 关卡：1·第一关
- 复现率：40%

## 复现步骤（≤8 步）
1. 启动 `python3 -m http.server` 于 `src/` 目录
2. 浏览器打开 http://127.0.0.1:8000/index.html
3. 把视口从 900x560 调到 600x400
4. 观察界面 / 读 `window.__SHANHU__.state`

## 期望
resize 事件应重新 clamp fish.x

## 实际
Canvas 鱼在窗口缩放后位置不重置、飞出画布边界（与 state.json 对应）
