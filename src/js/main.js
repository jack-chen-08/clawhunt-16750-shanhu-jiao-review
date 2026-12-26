// main.js — 珊瑚礁 试玩评审样件主入口
// 注意：本文件为评审样件，故意保留若干可复现的问题用于评审记录。
import { MockPay } from './mock_pay.js';

const VER = '1.3.0';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  version: VER,
  level: 0,             // 0=首启 1=引导 2=第一关 3=商店
  coin: 0,
  owned: [],            // 已购 sku
  onboarding_step: 0,   // 0未开始 1按开始 2点引导 3进商店 4完成
  onboarding_start_ts: null,
  onboarding_complete_ts: null,
  fish: [],
  log_lines: [],
};

function log(line) {
  const t = ((performance.now() / 1000).toFixed(2)).padStart(8, ' ');
  state.log_lines.push(`[${t}] ${line}`);
  const el = document.getElementById('log');
  el.textContent = state.log_lines.slice(-80).join('\n');
  el.scrollTop = el.scrollHeight;
}

function refreshPanel() {
  document.getElementById('ver').textContent = 'v' + state.version;
  document.getElementById('lvl').textContent = state.level;
  document.getElementById('coin').textContent = state.coin;
  document.getElementById('owned').textContent = state.owned.length ? state.owned.join(',') : '无';
  const steps = ['未开始', '①按开始', '②点引导', '③进商店', '④完成'];
  document.getElementById('onb').textContent = steps[state.onboarding_step] || steps[4];
}

function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
  g.addColorStop(0, '#0a3a58');
  g.addColorStop(1, '#062a3f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // 珊瑚装饰
  ctx.fillStyle = '#e06c9e';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(60 + i * 140, 430 + (i % 2) * 10, 22, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFish() {
  ctx.fillStyle = '#ffd166';
  for (const f of state.fish) {
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // 尾鳍
    ctx.beginPath();
    ctx.moveTo(f.x - 12, f.y);
    ctx.lineTo(f.x - 20, f.y - 6);
    ctx.lineTo(f.x - 20, f.y + 6);
    ctx.closePath();
    ctx.fill();
  }
}

function drawHints() {
  ctx.fillStyle = '#fff';
  ctx.font = '16px system-ui';
  if (state.level === 0) {
    ctx.fillText('欢迎来到《珊瑚礁》。点击下方「开始游戏」。', 40, 60);
  } else if (state.level === 1) {
    ctx.fillText('第 1 步：喂 3 条鱼。金币 +20。', 40, 60);
  } else if (state.level === 3) {
    ctx.fillText('商店：6 元礼包 = 500 金币。', 40, 60);
  }
}

function tick() {
  drawBackground();
  drawFish();
  drawHints();
  for (const f of state.fish) {
    f.x += f.vx;
    if (f.x < 20 || f.x > canvas.width - 20) f.vx = -f.vx;
  }
  requestAnimationFrame(tick);
}

document.getElementById('btn_start').addEventListener('click', () => {
  if (state.level !== 0) return;
  log('点击「开始游戏」');
  state.level = 1;
  state.onboarding_step = 1;
  state.onboarding_start_ts = Date.now();
  state.fish.push({ x: 200, y: 200, vx: 1.2 });
  state.fish.push({ x: 400, y: 250, vx: -0.8 });
  state.fish.push({ x: 600, y: 180, vx: 1.0 });
  state.coin += 20;
  refreshPanel();
});

document.getElementById('btn_hint').addEventListener('click', () => {
  if (state.onboarding_step < 1) {
    log('BUG B01：引导未开始时点「新手引导」无任何反馈');
    refreshPanel();
    return;
  }
  log('点击「新手引导」');
  state.onboarding_step = Math.max(state.onboarding_step, 2);
  // 故意 bug：连续点会把 step 卡在 2，不自动进商店（B02）
  refreshPanel();
});

document.getElementById('btn_shop').addEventListener('click', () => {
  log('点击「商店」');
  state.level = 3;
  state.onboarding_step = Math.max(state.onboarding_step, 3);
  refreshPanel();
});

document.getElementById('btn_buy_pkg').addEventListener('click', async () => {
  log('点击「购买 6 元礼包」');
  // 预设余额为 0，触发"余额不足"分支（便于走查）
  MockPay.balance_cny = 0.00;
  const r = await MockPay.purchase('pkg_6yuan', 6.00);
  log(`MockPay.purchase → code=${r.code}`);
  if (r.ok) {
    state.coin += 500;
    state.owned.push('pkg_6yuan');
  }
  refreshPanel();
});

document.getElementById('btn_watch_ad').addEventListener('click', async () => {
  log('点击「看激励视频」');
  const r = await MockPay.watchAd();
  if (r.ok) {
    state.coin += r.reward;
    log(`看片完成，+${r.reward} 金币`);
  }
  refreshPanel();
});

document.getElementById('btn_reset').addEventListener('click', () => {
  log('重置存档');
  state.level = 0; state.coin = 0; state.owned = [];
  state.onboarding_step = 0; state.fish = [];
  refreshPanel();
});

// 首启
log('应用启动 v' + VER);
refreshPanel();
tick();

// 暴露给无头脚本/Puppeteer 走查
window.__SHANHU__ = { state, MockPay, log };
