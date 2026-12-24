/* Foodify v2 — place order, confirmation, booking */

function placeOrder() {
  if (!validateStep(1)) { coStep = 1; paintStep(); return; }
  if (!validateStep(2)) { coStep = 2; paintStep(); return; }
  if (!validateStep(3)) return;

  const t2 = coTotals();
  const name = $('#co-name').value.trim();
  const phone = $('#co-phone').value.trim();
  const address = $('#co-address').value.trim();
  const notes = $('#co-notes').value.trim();
  const zoneName = zoneLabel(t2.gov, t2.area);
  const order = {
    code: 'FD-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    at: Date.now(), name, phone, address, notes,
    gov: t2.gov.id, area: t2.area.id, zoneName,
    items: Object.entries(cart).map(([id, qty]) => ({ id, name: byId(id).name, priceEGP: byId(id).priceEGP, qty })),
    subtotal: t2.subtotal, discount: t2.discount, promoPct, fee: t2.fee, total: t2.total, freeDelivery: t2.freeDelivery
  };
  store.set('orders', [...store.get('orders', []), order]);
  profile = { ...profile, name, phone, address, gov: t2.gov.id, area: t2.area.id };
  store.set('profile', profile);
  if ($('#co-save-addr')?.checked) {
    const exists = addresses.some(a => a.address === address && a.area === t2.area.id);
    if (!exists) {
      addresses = [...addresses, { id: uid('A'), label: L(t2.area.name), name, phone, gov: t2.gov.id, area: t2.area.id, address }].slice(-4);
      store.set('addresses', addresses);
    }
  }
  cart = {}; promoPct = 0; store.del('promo'); store.del('promoCode');
  saveCart(); renderCart();
  $('#checkout-main')?.classList.add('hidden');
  $('#checkout-empty')?.classList.add('hidden');
  showConfirmation(order);
  renderHistory();
  scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
}

function timelineHtml(status) {
  const labels = ['tlReceived', 'tlPreparing', 'tlOnWay', 'tlDelivered'];
  return `<div class="timeline">${labels.map((k, i) => `<div class="tl-step ${i < status ? 'done' : i === status ? 'current' : ''}" data-tl="${i}">
    <div class="tl-dot">${icon('check')}</div><span>${t(k)}</span></div>`).join('')}</div>`;
}

function showConfirmation(order) {
  const box = $('#confirmation'); if (!box) return;
  const msg = orderWaMessage(order);
  box.innerHTML = `<div class="confirm-card">
    <div class="confirm-top"><div class="confirm-check">${icon('check')}</div>
      <div><h2 style="font-size:1.5rem;margin-bottom:2px">${t('confirmationTitle')}</h2>
        <div class="confirm-code">${t('orderNumber')}: ${esc(order.code)}</div></div></div>
    <p class="muted">${t('confirmationSub', { code: esc(order.code), phone: esc(order.phone) })}</p>
    <div id="confirm-timeline">${timelineHtml(orderStatus(order))}</div>
    <p class="tiny muted">${t('statusEstimated')}</p>
    <div class="review-block"><h4>${t('orderSummary')}</h4>
      ${order.items.map(i => `<div class="rb-line"><span>${i.qty} × ${esc(L(i.name))}</span><span>${money(i.priceEGP * i.qty)}</span></div>`).join('')}
      <div class="rb-line"><span>${t('deliveryLabel', { area: esc(order.zoneName) })}</span><span>${order.freeDelivery ? t('freeLabel') : money(order.fee)}</span></div>
      ${order.discount ? `<div class="rb-line" style="color:var(--ok)"><span>${t('discountLabel', { pct: order.promoPct })}</span><span>−${money(order.discount)}</span></div>` : ''}
      <div class="rb-line" style="font-weight:800"><span>${t('totalLabel')}</span><span>${money(order.total)}</span></div>
    </div>
    <div class="order-actions">
      <a class="btn" target="_blank" rel="noopener" href="https://wa.me/${D.whatsappNumber}?text=${encodeURIComponent(msg)}">${icon('whatsapp')}${t('confirmWa')}</a>
      <a class="btn ghost" href="menu.html">${t('seeMenu')}</a>
    </div>
    <p class="tiny muted" style="margin-top:12px">${t('cashNote')}</p>
  </div>`;
  const tick = () => {
    const tl = $('#confirm-timeline');
    if (!tl) return;
    const st = orderStatus(order);
    tl.innerHTML = timelineHtml(st);
    const chip = $(`[data-order="${order.code}"] .status-chip`);
    if (chip) { chip.textContent = t(STATUS_KEY[st]); chip.className = 'status-chip ' + (st === 3 ? 'delivered' : st === 2 ? 'on-way' : ''); }
  };
  every(tick, 15000);
}

/* ---------- booking ---------- */
const bookingState = { people: 2, date: null, time: null };

function bookingDays() {
  const days = [];
  const base = new Date(); base.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const d = new Date(base); d.setDate(base.getDate() + i);
    days.push(d);
  }
  return days;
}

function slotList() {
  const out = [];
  for (let h = 12; h <= 22; h++) {
    out.push(`${String(h).padStart(2, '0')}:00`);
    if (h < 22) out.push(`${String(h).padStart(2, '0')}:30`);
  }
  return out;
}

function slotBooked(dateISO, time) {
  const when = new Date(`${dateISO}T${time}:00`);
  if (when <= new Date()) return true;
  return store.get('bookings', []).some(b => b.date === dateISO && b.time === time);
}

function bookingDateLabel(d) {
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday:'long', day:'numeric', month:'long' });
}

function renderBookingDays() {
  const strip = $('#day-strip'); if (!strip) return;
  const days = bookingDays();
  if (!bookingState.date) bookingState.date = isoDate(days[0]);
  strip.innerHTML = days.map((d, i) => {
    const iso = isoDate(d);
    const dow = i === 0 ? t('todayLabel') : i === 1 ? t('tomorrowLabel') : d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday:'short' });
    return `<button class="day-chip ${iso === bookingState.date ? 'on' : ''}" type="button" data-day="${iso}">
      <span class="dc-dow">${esc(dow)}</span><span class="dc-day">${d.getDate()}</span>
      <span class="dc-mon">${d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { month:'short' })}</span></button>`;
  }).join('');
  $$('[data-day]', strip).forEach(b => b.onclick = () => {
    bookingState.date = b.dataset.day; bookingState.time = null;
    renderBookingDays(); renderSlots(); paintBookingSummary();
  });
}

function renderSlots() {
  const box = $('#slots'); if (!box) return;
  const all = slotList();
  const open = all.filter(s => !slotBooked(bookingState.date, s));
  if (!open.length) { box.innerHTML = `<p class="muted tiny" style="grid-column:1/-1">${t('slotsFull')}</p>`; return; }
  box.innerHTML = all.map(s => {
    const taken = slotBooked(bookingState.date, s);
    return `<button class="slot ${bookingState.time === s ? 'on' : ''}" type="button" data-slot="${s}" ${taken ? 'disabled' : ''}
      aria-label="${s}${taken ? ' — ' + t('slotTaken') : ''}">${s}</button>`;
  }).join('');
  $$('[data-slot]', box).forEach(b => b.onclick = () => { bookingState.time = b.dataset.slot; renderSlots(); paintBookingSummary(); });
}

function paintBookingSummary() {
  const box = $('#booking-summary'); if (!box) return;
  const name = $('#b-name')?.value.trim() || '';
  if (!bookingState.date || !bookingState.time) { box.textContent = t('bookingSummaryEmpty'); return; }
  const d = new Date(bookingState.date + 'T12:00:00');
  box.innerHTML = t('bookingSummary', {
    name: esc(name || '—'), people: bookingState.people,
    date: esc(bookingDateLabel(d)), time: bookingState.time
  });
}

function initBooking() {
  bookingState.people = clamp(bookingState.people || 2, 1, 30);
  bookingState.time = null;
  const val = $('#party-val'); if (val) val.textContent = bookingState.people;
  renderBookingDays(); renderSlots(); paintBookingSummary();

  const inc = $('#party-inc'), dec = $('#party-dec');
  if (inc) inc.onclick = () => { bookingState.people = clamp(bookingState.people + 1, 1, 30); $('#party-val').textContent = bookingState.people; paintBookingSummary(); };
  if (dec) dec.onclick = () => { bookingState.people = clamp(bookingState.people - 1, 1, 30); $('#party-val').textContent = bookingState.people; paintBookingSummary(); };
  $('#b-name')?.addEventListener('input', paintBookingSummary);

  const info = $('#booking-info-list');
  if (info) info.innerHTML = ['bookingInfo1', 'bookingInfo2', 'bookingInfo3', 'bookingInfo4']
    .map(k => `<li>${icon('check')}<span>${t(k)}</span></li>`).join('');

  const form = $('#booking-form');
  if (form) {
    form.onsubmit = e => {
      e.preventDefault();
      const err = $('#booking-error');
      const name = $('#b-name').value.trim(), phone = $('#b-phone').value.trim();
      const setErr = m => { err.textContent = m; err.style.display = 'block'; };
      err.style.display = 'none';
      if (name.length < 2) return setErr(t('errName'));
      if (!validPhone(phone)) return setErr(t('errPhone'));
      if (!bookingState.date || new Date(bookingState.date + 'T23:59:59') < new Date()) return setErr(t('errDate'));
      if (!bookingState.time) return setErr(t('errTime'));
      const booking = { code: 'BK-' + Math.random().toString(36).slice(2, 6).toUpperCase(), name, phone,
        people: bookingState.people, date: bookingState.date, time: bookingState.time,
        notes: $('#b-notes').value.trim(), at: Date.now() };
      store.set('bookings', [...store.get('bookings', []), booking]);
      const d = new Date(booking.date + 'T12:00:00');
      $('#booking-done').innerHTML = `<div class="booking-done"><div class="confirm-top">
          <div class="confirm-check">${icon('check')}</div>
          <div><h2 style="margin-bottom:2px">${t('bookingDoneTitle')}</h2>
            <div class="booking-code">${t('bookingCode', { code: booking.code })}</div></div></div>
          <p>${t('bookingDoneText', { name: esc(name), people: booking.people, date: esc(bookingDateLabel(d)), time: booking.time, phone: esc(phone) })}</p>
          <div class="order-actions"><a class="btn" target="_blank" rel="noopener"
            href="https://wa.me/${D.whatsappNumber}?text=${encodeURIComponent(t('bookingWaMsg', { code: booking.code, name, people: booking.people, date: bookingDateLabel(d), time: booking.time }))}">${icon('whatsapp')}${t('bookingWa')}</a>
            <a class="btn ghost" href="menu.html">${t('seeMenu')}</a></div></div>`;
      $('#booking-done').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
      form.reset();
      bookingState.time = null; renderSlots(); paintBookingSummary();
    };
  }
}
