/* Foodify v2 — checkout */

let coStep = 1;
let promoPct = (() => { const v = Number(store.get('promo', 0)); return Number.isFinite(v) && v > 0 && v < 100 ? v : 0; })();
let coGov = null;
let coArea = null;

function coSelected() {
  const gov = D.zones.find(z => z.id === coGov) || D.zones[0];
  const area = gov.areas.find(a => a.id === coArea) || gov.areas[0];
  return { gov, area };
}

/* Pure totals: promo discount first, free delivery judged on the
   after-promo amount (strictly over the threshold), zone fee otherwise. */
function computeTotals(subtotal, pct, areaFeeEGP, freeDeliveryOverEGP) {
  const discount = Math.round(subtotal * pct / 100);
  const afterPromo = subtotal - discount;
  const freeDelivery = afterPromo > freeDeliveryOverEGP;
  const fee = subtotal && !freeDelivery ? areaFeeEGP : 0;
  return { subtotal, discount, afterPromo, freeDelivery, fee, total: afterPromo + fee };
}

/* Percent for a promo code, 0 when unknown. hasOwnProperty guard so
   inherited names like "constructor" never resolve to a value. */
function promoPercentFor(code) {
  return Object.prototype.hasOwnProperty.call(D.promoCodes, code) ? D.promoCodes[code] : 0;
}

function coTotals() {
  const { gov, area } = coSelected();
  return { gov, area, ...computeTotals(cartSubtotal(), promoPct, area.feeEGP, D.freeDeliveryOverEGP) };
}

function zoneLabel(gov, area) { return `${L(gov.name)} — ${L(area.name)}`; }

function fieldHtml(id, label, inputHtml, hint) {
  return `<div class="field" data-field="${id}">
    <label for="${id}">${label}</label>${inputHtml}
    ${hint ? `<span class="hint">${hint}</span>` : ''}<span class="err"></span></div>`;
}

function setFieldError(id, msg) {
  const f = $(`[data-field="${id}"]`); if (!f) return;
  f.classList.toggle('invalid', !!msg);
  const e = f.querySelector('.err'); if (e) e.textContent = msg || '';
}

function validPhone(v) { return /^01[0-9]{9}$/.test(String(v).replace(/[\s-]/g, '')); }

function validateStep(step, silent = false) {
  if (step === 1) {
    const name = $('#co-name')?.value.trim() || '';
    const phone = $('#co-phone')?.value.trim() || '';
    let ok = true;
    if (name.length < 2) { if (!silent) setFieldError('co-name', t('errName')); ok = false; } else setFieldError('co-name', '');
    if (!validPhone(phone)) { if (!silent) setFieldError('co-phone', t('errPhone')); ok = false; } else setFieldError('co-phone', '');
    return ok;
  }
  if (step === 2) {
    const addr = $('#co-address')?.value.trim() || '';
    if (addr.length < 8) { if (!silent) setFieldError('co-address', t('errAddress')); return false; }
    setFieldError('co-address', '');
    return true;
  }
  const t2 = coTotals();
  if (!Object.keys(cart).length) { toast(t('errCartEmpty'), { icon:'info' }); return false; }
  if (t2.subtotal < D.minOrderEGP) {
    toast(t('errMin', { min: money(D.minOrderEGP), more: money(D.minOrderEGP - t2.subtotal) }), { icon:'info' });
    return false;
  }
  return true;
}

function goStep(n) {
  if (n > coStep && !validateStep(coStep)) return;
  coStep = clamp(n, 1, 3);
  paintStep();
}

function paintStep() {
  $$('.step-pane').forEach(p => p.classList.toggle('on', +p.dataset.pane === coStep));
  $$('.step').forEach(s => {
    const n = +s.dataset.step;
    s.classList.toggle('active', n === coStep);
    s.classList.toggle('done', n < coStep);
  });
  const actions = $('#pane-actions');
  if (!actions) return;
  const back = coStep > 1 ? `<button class="btn ghost" type="button" id="co-back">${t('backBtn')}</button>` : '';
  const next = coStep < 3
    ? `<button class="btn" type="button" id="co-next">${t('continueBtn')}</button>`
    : `<button class="btn" type="submit" form="checkout-form">${t('placeOrder')}</button>`;
  actions.innerHTML = back + next;
  $('#co-back')?.addEventListener('click', () => goStep(coStep - 1));
  $('#co-next')?.addEventListener('click', () => goStep(coStep + 1));
  if (coStep === 3) renderReview();
  if (paintStep._ready) {
    const panel = $('.checkout-grid');
    if (panel) panel.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  }
  paintStep._ready = true;
}

function renderSavedAddresses() {
  const box = $('#saved-addrs'); if (!box) return;
  box.innerHTML = addresses.length
    ? `<span class="tiny muted" style="width:100%">${t('savedAddresses')}</span>` + addresses.map((a, i) =>
      `<button class="saved-addr" type="button" data-addr="${i}"><b>${esc(a.label || a.name || '—')}</b>${esc(a.address).slice(0, 42)}…</button>`).join('')
    : '';
  $$('[data-addr]', box).forEach(b => b.onclick = () => {
    const a = addresses[+b.dataset.addr]; if (!a) return;
    coGov = a.gov; coArea = a.area;
    const name = $('#co-name'), phone = $('#co-phone'), addr = $('#co-address');
    if (name && a.name) name.value = a.name;
    if (phone && a.phone) phone.value = a.phone;
    if (addr) addr.value = a.address || '';
    paintAreas(); renderSummary();
    toast(t('savedAddressToast'), { icon:'check' });
  });
}

function paintGov() {
  $$('[data-gov]').forEach(b => b.classList.toggle('on', b.dataset.gov === coGov));
  paintAreas();
}

function paintAreas() {
  const gov = D.zones.find(z => z.id === coGov) || D.zones[0];
  if (!gov.areas.some(a => a.id === coArea)) coArea = gov.areas[0].id;
  const box = $('#area-list'); if (!box) return;
  box.innerHTML = gov.areas.map(a => `<label class="area-opt ${a.id === coArea ? 'on' : ''}">
    <input type="radio" name="co-area" value="${a.id}" ${a.id === coArea ? 'checked' : ''}>
    <span class="ao-name">${esc(L(a.name))}</span>
    <span class="ao-meta"><b>${money(a.feeEGP)}</b>${esc(L(a.eta))}</span></label>`).join('');
  $$('input[name="co-area"]', box).forEach(r => r.onchange = () => {
    coArea = r.value; paintAreas(); renderSummary();
  });
}

function renderSummary() {
  const box = $('#order-summary'); if (!box) return;
  const t2 = coTotals();
  const entries = Object.entries(cart).filter(([id]) => byId(id));
  box.innerHTML = `<h2>${t('orderSummary')}</h2>
    <div>${entries.map(([id, q]) => {
      const p = byId(id);
      return `<div class="sum-line"><img src="${esc(p.image)}" alt="" onerror="this.style.visibility='hidden'">
        <div><div class="sl-name">${esc(pname(p))}</div><div class="sl-price">${money(p.priceEGP)}</div></div>
        <div class="qty"><button type="button" data-inc="${id}">${icon('plus')}</button><span>${q}</span><button type="button" data-dec="${id}">${icon('minus')}</button></div></div>`;
    }).join('') || `<p class="muted">${t('cartEmpty')}</p>`}</div>
    <div class="promo-row"><input id="promo" placeholder="${t('promoPh')}" value="${promoPct ? esc(store.get('promoCode', '')) : ''}" aria-label="${t('promoPh')}">
      <button class="btn sm" type="button" id="apply-promo">${t('apply')}</button></div>
    <p class="promo-msg ${promoPct ? 'ok' : ''}" id="promo-msg">${promoPct ? t('promoApplied', { pct: promoPct }) : ''}</p>
    <div class="totals">
      <div class="row"><span>${t('subtotalLabel')}</span><span>${money(t2.subtotal)}</span></div>
      ${t2.discount ? `<div class="row discount"><span>${t('discountLabel', { pct: promoPct })}</span><span>−${money(t2.discount)}</span></div>` : ''}
      <div class="row"><span>${t('deliveryLabel', { area: esc(L(t2.area.name)) })}</span><span>${t2.freeDelivery ? t('freeLabel') : money(t2.fee)}</span></div>
      <div class="row total"><span>${t('totalLabel')}</span><span>${money(t2.total)}</span></div>
    </div>
    <div class="tiny muted" style="margin-top:6px">${t('etaLabel', { eta: esc(L(t2.area.eta)) })}</div>
    ${freeBarHtml(t2.afterPromo)}
    ${t2.subtotal && t2.subtotal < D.minOrderEGP ? `<p class="promo-msg bad">${t('minOrderShort', { amount: money(D.minOrderEGP - t2.subtotal) })}</p>` : `<p class="tiny muted">${t('minOrderNote', { amount: money(D.minOrderEGP) })}</p>`}
    <div class="pay-note">${icon('card')}<span>${t('cashNote')}</span></div>`;

  $$('[data-inc]', box).forEach(b => b.onclick = () => setQty(b.dataset.inc, (cart[b.dataset.inc] || 0) + 1));
  $$('[data-dec]', box).forEach(b => b.onclick = () => setQty(b.dataset.dec, (cart[b.dataset.dec] || 0) - 1));
  $('#apply-promo').onclick = applyPromo;
  $('#promo')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });
}

function applyPromo() {
  const input = $('#promo'); if (!input) return;
  const code = input.value.trim().toUpperCase();
  const pct = promoPercentFor(code);
  if (pct) {
    promoPct = pct; store.set('promo', pct); store.set('promoCode', code);
    renderSummary(); renderReview();
    const m2 = $('#promo-msg'); if (m2) { m2.className = 'promo-msg ok'; m2.textContent = t('promoApplied', { pct }); }
    toast(t('promoApplied', { pct }), { icon:'check' });
  } else {
    promoPct = 0; store.del('promo'); store.del('promoCode');
    renderSummary();
    const m2 = $('#promo-msg'); if (m2) { m2.className = 'promo-msg bad'; m2.textContent = t('promoInvalid'); }
  }
}

function renderReview() {
  const box = $('#review-blocks'); if (!box) return;
  const t2 = coTotals();
  const name = $('#co-name')?.value.trim() || '';
  const phone = $('#co-phone')?.value.trim() || '';
  const addr = $('#co-address')?.value.trim() || '';
  const notes = $('#co-notes')?.value.trim() || '';
  const count = cartCount();
  box.innerHTML = `<div class="review-block"><h4>${t('deliveryDetails')}</h4>
      <div class="rb-line"><span>${t('name')}</span><span>${esc(name || '—')}</span></div>
      <div class="rb-line"><span>${t('mobile')}</span><span dir="ltr">${esc(phone || '—')}</span></div>
      <div class="rb-line"><span>${t('deliveryTo')}</span><span>${esc(zoneLabel(t2.gov, t2.area))}</span></div>
      <div class="rb-line"><span>${t('addressLabel')}</span><span>${esc(addr || '—')}</span></div>
      ${notes ? `<div class="rb-line"><span>${t('notes')}</span><span>${esc(notes)}</span></div>` : ''}
    </div>
    <div class="review-block"><h4>${t('orderSummary')}</h4>
      ${Object.entries(cart).filter(([id]) => byId(id)).map(([id, q]) => `<div class="rb-line"><span>${q} × ${esc(pname(byId(id)))}</span><span>${money(byId(id).priceEGP * q)}</span></div>`).join('')}
      <div class="rb-line"><span>${t('deliveryLabel', { area: esc(L(t2.area.name)) })}</span><span>${t2.freeDelivery ? t('freeLabel') : money(t2.fee)}</span></div>
      ${t2.discount ? `<div class="rb-line" style="color:var(--ok)"><span>${t('discountLabel', { pct: promoPct })}</span><span>−${money(t2.discount)}</span></div>` : ''}
      <div class="rb-line" style="font-weight:800;font-size:1rem;padding-top:6px"><span>${t('totalLabel')} (${count} ${count === 1 ? t('itemWord') : t('itemsWord')})</span><span>${money(t2.total)}</span></div>
    </div>`;
}

function initCheckout() {
  if (!D.zones.some(z => z.id === coGov)) coGov = profile.gov && D.zones.some(z => z.id === profile.gov) ? profile.gov : D.zones[0].id;
  if (!coArea) coArea = profile.area || coSelected().gov.areas[0].id;
  coStep = 1;

  const empty = Object.keys(cart).length === 0;
  $('#checkout-main')?.classList.toggle('hidden', empty);
  $('#checkout-empty')?.classList.toggle('hidden', !empty);
  if (empty) {
    $('#confirmation').innerHTML = '';
    renderHistory();
    return;
  }

  const form = $('#checkout-form');
  if (form) {
    form.innerHTML = `
      <div class="step-pane on" data-pane="1">
        <h2>${t('deliveryDetails')}</h2>
        ${fieldHtml('co-name', t('name'), `<input id="co-name" autocomplete="name" placeholder="${t('namePh')}" value="${esc(profile.name || '')}">`)}
        ${fieldHtml('co-phone', t('mobile'), `<input id="co-phone" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="${t('mobilePh')}" value="${esc(profile.phone || '')}">`)}
        ${fieldHtml('co-notes', t('notes'), `<textarea id="co-notes" rows="2" placeholder="${t('notesPh')}"></textarea>`)}
      </div>
      <div class="step-pane" data-pane="2">
        <h2>${t('stepAddress')}</h2>
        <div class="seg" id="gov-seg">${D.zones.map(z => `<button type="button" data-gov="${z.id}" class="${z.id === coGov ? 'on' : ''}">${esc(L(z.name))}</button>`).join('')}</div>
        <div class="saved-addrs" id="saved-addrs"></div>
        <div class="field"><label>${t('areaLabel')}</label><div class="area-list" id="area-list"></div></div>
        ${fieldHtml('co-address', t('addressLabel'), `<textarea id="co-address" rows="3" placeholder="${t('addressPh')}">${esc(profile.address || '')}</textarea>`)}
        <label class="fav-toggle" style="margin-top:4px"><input type="checkbox" id="co-save-addr" ${addresses.length ? '' : 'checked'} style="width:auto;accent-color:var(--accent)"> ${t('saveAddress')}</label>
      </div>
      <div class="step-pane" data-pane="3">
        <h2>${t('reviewOrder')}</h2>
        <div id="review-blocks"></div>
      </div>
      <div class="pane-actions" id="pane-actions"></div>`;

    $$('[data-gov]', form).forEach(b => b.onclick = () => { coGov = b.dataset.gov; coArea = null; paintGov(); renderSummary(); });
    ['co-name', 'co-phone', 'co-address'].forEach(id => {
      const el = $('#' + id);
      el?.addEventListener('blur', () => { if (id === 'co-name') validateStep(1, false); if (id === 'co-address') validateStep(2, false); });
      el?.addEventListener('input', () => { const f = el.closest('.field'); if (f?.classList.contains('invalid')) setFieldError(id, ''); });
    });
    $('#co-phone')?.addEventListener('input', e => {
      let v = e.target.value.replace(/[^\d]/g, '');
      if (v.startsWith('20') && v.length > 11) v = '0' + v.slice(2);
      if (v.startsWith('0020')) v = '0' + v.slice(4);
      e.target.value = v.slice(0, 11);
    });
    form.onsubmit = e => { e.preventDefault(); if (coStep < 3) { goStep(coStep + 1); return; } placeOrder(); };
  }
  paintGov();
  renderSavedAddresses();
  renderSummary();
  paintStep();
  renderHistory();
}

function orderWaMessage(o) {
  const lines = o.items.map(i => `${i.qty} x ${L(i.name)} = ${money(i.priceEGP * i.qty)}`).join('\n');
  return `${t('waConfirmHead', { code: o.code })}\n${lines}\n${t('waDelivery', { zone: o.zoneName, fee: o.fee ? money(o.fee) : t('freeLabel') })}` +
    (o.discount ? `\n${t('waDiscount', { amount: money(o.discount) })}` : '') +
    `\n${t('waTotal', { total: money(o.total) })}\n${t('waName', { name: o.name })}\n${t('waPhone', { phone: o.phone })}\n${t('waAddress', { address: o.address })}` +
    (o.notes ? `\n${t('waNotes', { notes: o.notes })}` : '');
}

function orderStatus(o) {
  const mins = (Date.now() - o.at) / 60000;
  if (mins < 1) return 0;
  if (mins < 4) return 1;
  if (mins < 18) return 2;
  return 3;
}
const STATUS_KEY = ['statusReceived', 'statusPreparing', 'statusOnWay', 'statusDelivered'];

function renderHistory() {
  const box = $('#history'); if (!box) return;
  const orders = store.get('orders', []);
  if (!orders.length) { box.innerHTML = `<p class="history-empty">${t('noOrders')}</p>`; return; }
  box.innerHTML = `<div class="history-list">${orders.slice().reverse().map(o => {
    const st = orderStatus(o);
    return `<div class="history-item" data-order="${o.code}">
      <div class="hi-main"><div class="hi-code">${esc(o.code)} <span class="status-chip ${st === 3 ? 'delivered' : st === 2 ? 'on-way' : ''}">${t(STATUS_KEY[st])}</span></div>
        <div class="hi-sub">${new Date(o.at).toLocaleString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { dateStyle:'medium', timeStyle:'short' })} · ${esc(o.zoneName)} · ${t('orderItems', { n: (Array.isArray(o.items) ? o.items : []).reduce((a, i) => a + (i.qty || 0), 0) })}</div></div>
      <div class="hi-total">${money(o.total)}</div>
      <button class="pill" type="button" data-reorder="${o.code}">${t('reorder')}</button></div>`;
  }).join('')}</div>
  <p class="tiny muted" style="margin-top:10px">${t('statusEstimated')}</p>
  <button class="clear-all" type="button" id="clear-history" style="margin-top:12px">${t('clearHistory')}</button>`;
  $$('[data-reorder]', box).forEach(b => b.onclick = () => {
    const o = orders.find(x => x.code === b.dataset.reorder);
    if (!o) return;
    (Array.isArray(o.items) ? o.items : []).forEach(i => { if (byId(i.id)) cart[i.id] = (cart[i.id] || 0) + (i.qty || 1); });
    saveCart(); toast(t('reordered'), { icon:'cart', action: t('viewCart'), onAction: openDrawer });
    initCheckout();
  });
  $('#clear-history')?.addEventListener('click', () => {
    store.set('orders', []); renderHistory(); toast(t('historyCleared'), { icon:'trash' });
  });
}
