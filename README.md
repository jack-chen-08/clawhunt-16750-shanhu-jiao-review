# 珊瑚礁 · 商业化上线项目 · 试玩评审素材包

> 本目录为「商业化上线项目·试玩评审」类交付物，三件套（可运行工程 / 游玩轨迹 / 试玩评审）按类别取用且互相引用。
> 版本：v1.3.0（commit `5c2d0b9`）。所有数据为虚拟，**不含真实商业项目素材、真实支付、真实个人信息**。

## 目录树

```
shanhu_jiao_review/
├── README.md                  本文件（结构/格式说明、可供量、来源授权）
├── review.md                  三段体验评分（引导/10分钟留存/付费）1–5 分 + 判据
├── issues.csv                 14 条问题：id,严重级,类别,复现率,版本,关卡,现象,期望,关联Bug
├── bug_repro/                 10 个目录：B01..B10，每个含 repro.md + before/after.png + state.json + log.txt
├── monetization_audit.md      5 个扣费分支走查 + 假网关声明
├── onboarding_funnel.md       三步引导漏斗：通过/流失点 + 秒数 + 截图引用
├── version_map.json           版本 ↔ commit ↔ 关卡 ↔ 截图 ↔ 问题号 四向映射
├── src/                       可运行游戏工程（HTML5 Canvas + ES Module）
│   ├── index.html
│   └── js/{main.js, mock_pay.js}
├── trajectory/
│   ├── record_trajectory.py   无头跑录脚本（python3 可复跑）
│   └── shots/                 跑录产物（events.json / final_state.json / 6 张 PNG）
├── evidence/                  逐条核对表 + sha256 清单 + 关键截图
│   ├── events.json
│   ├── final_state.json
│   ├── pay_ledger.json
│   └── 01_launch.png ... 06_after_ad.png
└── 05_license/                 许可证原文 + PROVENANCE.md + verify_log.txt
```

## 可核验方式（验收可照此逐项走）

1. 复跑无头录制：
   ```bash
   cd shanhu_jiao_review
   python3 trajectory/record_trajectory.py src trajectory/shots
   # 末行应为 RESULT: PASS — trajectory recorded, 9 events, 2 ledger entries
   ```
2. 本地打开 `src/index.html`：用任意静态服务器（`python3 -m http.server`）起在 `src/` 目录，浏览器访问 `http://127.0.0.1:8000/`。
3. 任取 bug 号（如 `B07`）：读 `bug_repro/B07/repro.md` ≤8 步复现；`state.json` 与 `version_map.json` 对得上。
4. `issues.csv` 共 14 行，商业化相关条目 ≥6 条（I06/I07/I11/I12/I08/I05）。

## 同类可供量

每 5 个工作日 4 件（商业化主题 2 件、通用评审 2 件），与标书承诺一致。

## 来源与授权

- 代码：全部自写（HTML5 + Canvas 2D + 原生 ES Module），无第三方运行时、无 CDN、无网络请求。
- 素材：美术由 Canvas 矢量绘制，无 PNG/字体文件外购；音效本版本未含。
- 授权：覆盖 AI 模型训练与评测，允许改写加工与再发布；著作权归我方，不额外主张署名。
- 合规：无真实生产数据、无有效凭证、无个人隐私；支付为本地假网关 `src/js/mock_pay.js`，**无真实通道、无 SDK、无真实账户**。
- 许可证原文：见 `05_license/` 目录。
