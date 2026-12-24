/* Real-code tests for checkout money math.
   Loads the actual data.js + js/checkout.js in a vm with minimal stubs
   (store, cartSubtotal) and exercises computeTotals / promoPercentFor /
   coTotals as shipped — no logic is re-implemented here.
   Run: node tests/test_checkout_totals.js */
'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
let fakeSubtotal = 0;
const sandbox = {
  console,
  window: {},
  store: { get: (k, fb) => fb, set: () => true, del: () => {} },
  cartSubtotal: () => fakeSubtotal,
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8'), sandbox);
sandbox.D = sandbox.window.FOODIFY_DATA;
const api = vm.runInContext(
  fs.readFileSync(path.join(root, 'js/checkout.js'), 'utf8') +
  '\n;({ computeTotals, promoPercentFor, coTotals,' +
  '   setState: (gov, area, pct) => { coGov = gov; coArea = area; promoPct = pct; } });',
  sandbox
);
const D = sandbox.D;
const { computeTotals, promoPercentFor, coTotals, setState } = api;

let passed = 0;
function check(name, fn) { fn(); passed++; console.log('ok -', name); }

/* --- promo lookup --- */
check('known promo code returns its percent from data.js', () => {
  assert.strictEqual(promoPercentFor('FOODIFY10'), D.promoCodes.FOODIFY10);
});
check('unknown / inherited names return 0, never NaN', () => {
  for (const code of ['NOPE', 'constructor', 'toString', '__proto__', '']) {
    assert.strictEqual(promoPercentFor(code), 0, code);
  }
});

/* --- pure totals --- */
check('zone fee charged under the free-delivery threshold', () => {
  const t = computeTotals(200, 0, 45, D.freeDeliveryOverEGP);
  assert.deepStrictEqual(
    { discount: t.discount, fee: t.fee, total: t.total, free: t.freeDelivery },
    { discount: 0, fee: 45, total: 245, free: false });
});
check('promo percent is applied and rounded', () => {
  const t = computeTotals(255, 10, 30, D.freeDeliveryOverEGP);
  assert.strictEqual(t.discount, 26); /* 25.5 rounds up */
  assert.strictEqual(t.afterPromo, 229);
  assert.strictEqual(t.total, 259);
});
check('free delivery only strictly over the threshold, after promo', () => {
  const over = D.freeDeliveryOverEGP;
  assert.strictEqual(computeTotals(over, 0, 30, over).freeDelivery, false, 'exactly at threshold pays');
  assert.strictEqual(computeTotals(over + 1, 0, 30, over).fee, 0, 'one pound over is free');
  /* 920 with 10% off = 828 after promo -> still free */
  assert.strictEqual(computeTotals(920, 10, 30, over).fee, 0);
  /* 850 with 10% off = 765 after promo -> fee returns */
  const t = computeTotals(850, 10, 30, over);
  assert.strictEqual(t.afterPromo, 765);
  assert.strictEqual(t.fee, 30);
});
check('empty cart pays no delivery fee', () => {
  const t = computeTotals(0, 10, 65, D.freeDeliveryOverEGP);
  assert.deepStrictEqual({ fee: t.fee, total: t.total }, { fee: 0, total: 0 });
});

/* --- coTotals wired to real zone data --- */
check('coTotals uses the selected area fee from data.js zones', () => {
  for (const gov of D.zones) {
    for (const area of gov.areas) {
      fakeSubtotal = 200;
      setState(gov.id, area.id, 0);
      const t = coTotals();
      assert.strictEqual(t.area.id, area.id);
      assert.strictEqual(t.fee, area.feeEGP, `${gov.id}/${area.id}`);
      assert.strictEqual(t.total, 200 + area.feeEGP);
    }
  }
});
check('coTotals falls back to first gov/area on unknown selection', () => {
  fakeSubtotal = 200;
  setState('nowhere', 'nope', 0);
  const t = coTotals();
  assert.strictEqual(t.gov.id, D.zones[0].id);
  assert.strictEqual(t.fee, D.zones[0].areas[0].feeEGP);
});
check('coTotals applies stored promo percent end to end', () => {
  fakeSubtotal = 920;
  setState('cairo', 'cairo-central', promoPercentFor('FOODIFY10'));
  const t = coTotals();
  assert.strictEqual(t.discount, 92);
  assert.strictEqual(t.afterPromo, 828);
  assert.strictEqual(t.fee, 0);
  assert.strictEqual(t.total, 828);
});

console.log(`\n${passed} checks passed`);
