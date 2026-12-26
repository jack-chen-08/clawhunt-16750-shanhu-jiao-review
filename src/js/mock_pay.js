// mock_pay.js — 本地假支付网关。
// 明确声明：不接真实支付通道、不接 SDK、不发起任何网络请求。
// 所有"扣费"都在内存对象上完成，刷新页面即丢失。
export const MockPay = {
  balance_cny: 0.00,          // 模拟账户余额（人民币），0 = 余额不足场景
  ledger: [],                 // 流水：{ts, sku, amount, result}
  requests_inflight: new Set(),

  async purchase(sku, amount_cny) {
    // 模拟网络延迟
    await new Promise(r => setTimeout(r, 120));

    if (this.requests_inflight.has(sku)) {
      // 复现 bug：重复点击导致双扣（B07）
      const rec = { ts: Date.now(), sku, amount: amount_cny, result: 'duplicate_charge' };
      this.ledger.push(rec);
      return { ok: false, code: 'DUPLICATE', rec };
    }
    this.requests_inflight.add(sku);

    if (this.balance_cny < amount_cny) {
      const rec = { ts: Date.now(), sku, amount: amount_cny, result: 'insufficient_balance' };
      this.ledger.push(rec);
      this.requests_inflight.delete(sku);
      return { ok: false, code: 'INSUFFICIENT', rec };
    }
    // 模拟断网分支：URL hash 含 #offline 时触发
    if (location.hash === '#offline') {
      const rec = { ts: Date.now(), sku, amount: amount_cny, result: 'network_lost' };
      this.ledger.push(rec);
      this.requests_inflight.delete(sku);
      return { ok: false, code: 'NETWORK_LOST', rec };
    }

    this.balance_cny -= amount_cny;
    const rec = { ts: Date.now(), sku, amount: amount_cny, result: 'success' };
    this.ledger.push(rec);
    this.requests_inflight.delete(sku);
    return { ok: true, code: 'OK', rec };
  },

  async watchAd() {
    // 模拟激励视频：3 秒播放
    await new Promise(r => setTimeout(r, 50));
    return { ok: true, reward: 100 };
  },
};
