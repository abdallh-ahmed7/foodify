/* Foodify v2 — cart, drawer, product cards, modal */

/* ---------- cart ---------- */
function saveCart() { store.set('cart', cart); updateCartUI(); }

function updateCartUI() {
  fxSync();
  const n = cartCount();
  const badge = $('#cart-count');
  if (badge) badge.textContent = n;
  $('#cart-btn')?.classList.toggle('is-empty', n === 0);
  const bar = $('#mobile-cart-bar');
  if (bar) {
    if (n) {
      bar.innerHTML = `<button class="mcb-info" type="button" data-open-drawer>
          <span class="muted">${t('cart')} · ${n} ${n === 1 ? t('itemWord') : t('itemsWord')}</span>
          <b>${money(cartSubtotal())}</b></button>
        <a class="btn sm" href="checkout.html">${t('goCheckout')}</a>`;
      bar.querySelector('[data-open-drawer]').onclick = openDrawer;
      bar.classList.add('show');
      document.body.classList.add('has-cart-bar');
    } else {
      bar.innerHTML = '';
      bar.classList.remove('show');
      document.body.classList.remove('has-cart-bar');
    }
  }
}

function bumpCart() {
  const b = $('#cart-btn'); if (!b || REDUCED) return;
  b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}

function flyToCart(fromEl) {
  const target = $('#cart-btn');
  if (!fromEl || !target || REDUCED) return;
  const a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
  const dot = document.createElement('span');
  dot.className = 'fly-dot';
  dot.style.left = (a.left + a.width / 2 - 7) + 'px';
  dot.style.top = (a.top + a.height / 2 - 7) + 'px';
  document.body.appendChild(dot);
  requestAnimationFrame(() => {
    dot.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.35)`;
    dot.style.opacity = '0.25';
  });
  setTimeout(() => dot.remove(), 700);
}

function addToCart(id, opts = {}) {
  const p = byId(id); if (!p) return;
  const qty = Math.max(1, Number(opts.qty) || 1);
  cart[id] = (cart[id] || 0) + qty;
  saveCart(); renderCart(); bumpCart();
  if (opts.btn) flyToCart(opts.btn);
  toast(t('toastAdded', { name: pname(p) }), { icon:'add', action: t('viewCart'), onAction: openDrawer });
  if (document.body.dataset.page === 'checkout') refreshCheckout();
}

function setQty(id, q) {
  if (q <= 0) { delete cart[id]; } else { cart[id] = q; }
  saveCart(); renderCart();
  if (document.body.dataset.page === 'checkout') refreshCheckout();
}

function removeLine(id, rowEl) {
  const p = byId(id);
  const done = () => { delete cart[id]; saveCart(); renderCart(); if (document.body.dataset.page === 'checkout') refreshCheckout(); };
  if (rowEl && !REDUCED) { rowEl.classList.add('removing'); setTimeout(done, 200); } else done();
  if (p) toast(t('toastRemoved', { name: pname(p) }), { icon:'trash' });
}

function clearCartWithUndo() {
  const backup = { ...cart };
  cart = {}; saveCart(); renderCart();
  toast(t('toastCartCleared'), { icon:'trash', action: t('undo'), onAction: () => { cart = backup; saveCart(); renderCart(); }, duration: 4200 });
}

function cartLineHtml(id, q, compact = false) {
  const p = byId(id); if (!p) return '';
  return `<div class="cart-line" data-line="${id}">
    <img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
    <div>
      <div class="cl-name">${esc(pname(p))}</div>
      <div class="cl-price">${money(p.priceEGP)}</div>
      <div class="qty" style="margin-top:6px">
        <button type="button" data-dec="${id}" aria-label="-">${icon('minus')}</button>
        <span>${q}</span>
        <button type="button" data-inc="${id}" aria-label="+">${icon('plus')}</button>
      </div>
    </div>
    <div class="cl-right">
      <button class="cl-remove" type="button" data-remove="${id}" aria-label="${t('remove')}">${icon('close')}</button>
      <div class="cl-total">${money(p.priceEGP * q)}</div>
    </div>
  </div>`;
}

function bindCartLines(root) {
  $$('[data-inc]', root).forEach(b => b.onclick = () => setQty(b.dataset.inc, (cart[b.dataset.inc] || 0) + 1));
  $$('[data-dec]', root).forEach(b => b.onclick = () => setQty(b.dataset.dec, (cart[b.dataset.dec] || 0) - 1));
  $$('[data-remove]', root).forEach(b => b.onclick = () => removeLine(b.dataset.remove, b.closest('.cart-line')));
}

function freeBarHtml(subtotal) {
  const goal = D.freeDeliveryOverEGP;
  const pct = clamp((subtotal / goal) * 100, 0, 100);
  const done = subtotal > goal;
  const left = Math.max(0, goal + 1 - subtotal);
  return `<div class="free-bar ${done ? 'fb-done' : ''}">
    <div class="fb-text"><span>${done ? t('freeDone') : t('freeProgress', { amount: money(left) })}</span><span>${Math.round(pct)}%</span></div>
    <div class="fb-track"><div class="fb-fill" style="width:${pct}%"></div></div></div>`;
}

function renderCart() {
  const box = $('#cart-lines'); if (!box) return;
  const entries = Object.entries(cart).filter(([id]) => byId(id));
  if (!entries.length) {
    box.innerHTML = `<div class="cart-empty"><div class="ce-ico">${icon('bag')}</div>
      <h3>${t('cartEmpty')}</h3><p>${t('cartEmptySub')}</p>
      <a class="btn sm" href="menu.html" style="margin-top:12px">${t('seeMenu')}</a></div>`;
    $('#cart-upsell').innerHTML = '';
    $('#cart-foot').innerHTML = '';
    return;
  }
  box.innerHTML = entries.map(([id, q]) => cartLineHtml(id, q)).join('');
  bindCartLines(box);
  const sub = cartSubtotal();
  const promo = store.get('promo', 0) || 0;
  const afterPromo = sub - Math.round(sub * promo / 100);
  $('#cart-foot').innerHTML = `
    ${freeBarHtml(afterPromo)}
    <div class="cart-totals"><span>${t('subtotal')}</span><span>${money(sub)}</span></div>
    <p class="muted" style="margin-bottom:10px">${t('deliveryAtCheckout')}</p>
    <a class="btn block" href="checkout.html">${t('goCheckout')}</a>
    <button class="btn ghost sm block" id="clear-cart" type="button" style="margin-top:8px">${t('clearCart')}</button>`;
  $('#clear-cart').onclick = clearCartWithUndo;

  const picks = allProducts
    .filter(p => !cart[p.id] && p.priceEGP <= 180 && !p.badges?.includes('offer'))
    .sort(() => Math.random() - .5).slice(0, 2);
  $('#cart-upsell').innerHTML = picks.length ? `<div class="upsell"><h4>${t('upsell')}</h4>
    ${picks.map(p => `<div class="upsell-item"><img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
      <span class="ui-name">${esc(pname(p))}<br><span class="muted tiny">${money(p.priceEGP)}</span></span>
      <button class="ui-add" type="button" data-quick="${p.id}">+ ${t('addToCart')}</button></div>`).join('')}</div>` : '';
  $$('[data-quick]', $('#cart-upsell')).forEach(b => b.onclick = () => addToCart(b.dataset.quick));
}

function openDrawer() {
  renderCart();
  $$('.toast').forEach(el => el.remove());
  const d = $('#drawer'); if (!d) return;
  d.classList.add('open'); d.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
  setTimeout(() => $('.drawer-panel .icon-btn', d)?.focus(), 220);
}
function closeDrawer() {
  const d = $('#drawer'); if (!d) return;
  d.classList.remove('open'); d.setAttribute('aria-hidden', 'true');
  if (!$('#modal')?.classList.contains('open') && !$('#mobile-nav')?.classList.contains('open')) document.body.classList.remove('drawer-open');
}

/* ---------- favourites ---------- */
function toggleFav(id) {
  const on = !favorites.includes(id);
  favorites = on ? [...favorites, id] : favorites.filter(f => f !== id);
  store.set('favorites', favorites);
  $$(`[data-fav="${id}"]`).forEach(b => {
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    if (on && !REDUCED) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  });
  toast(on ? t('toastFav') : t('toastUnfav'), { icon:'heart' });
  if (document.body.dataset.page === 'menu') renderMenu?.();
}

/* ---------- cards ---------- */
const BADGE_KEYS = { 'best-seller':'badgeBest', spicy:'badgeSpicy', vegetarian:'badgeVeg', offer:'badgeOffer' };
const badgeHtml = p => (p.badges || []).length
  ? `<div class="badges">${p.badges.map(b => `<span class="badge ${esc(b)}">${t(BADGE_KEYS[b] || b)}</span>`).join('')}</div>` : '';
const initials = name => String(name).trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('');

function dishCard(p, opts = {}) {
  const fav = favorites.includes(p.id);
  const q = opts.q || '';
  const save = p.compareAtEGP ? p.compareAtEGP - p.priceEGP : 0;
  return `<article class="dish-card ${opts.enter ? 'enter' : 'reveal'}"${opts.enter ? ` style="animation-delay:${opts.delay || 0}ms"` : ''} data-card="${p.id}">
    <button class="thumb" type="button" data-view="${p.id}" aria-label="${esc(pname(p))}">
      <span class="initials">${esc(initials(pname(p)))}</span>
      <img src="${esc(p.image)}" alt="${esc(pname(p))}" loading="lazy" onerror="this.remove()">
      ${badgeHtml(p)}
    </button>
    <button class="fav-btn ${fav ? 'on' : ''}" type="button" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${t('favorite')}">${icon('heart')}</button>
    <div class="quick"><button type="button" data-view="${p.id}">${t('details')}</button></div>
    <div class="card-body">
      <div class="meta">${p.category ? `<span>${esc(catName(p.category))}</span>` : `<span>${t('badgeOffer')}</span>`}
        ${p.subcategory ? `<span class="sep"></span><span>${esc(L(p.subcategory))}</span>` : ''}</div>
      <h3>${highlight(pname(p), q)}</h3>
      <p class="desc">${highlight(pdesc(p), q)}</p>
      <div class="price-row">
        <div class="price">${money(p.priceEGP)}${p.compareAtEGP ? `<span class="was">${money(p.compareAtEGP)}</span>` : ''}
          ${save ? `<span class="save">${t('saveAmount', { amount: money(save) })}</span>` : ''}</div>
        <button class="add-btn" type="button" data-add="${p.id}" aria-label="${t('addToCart')}">${icon('plus')}</button>
      </div>
    </div>
  </article>`;
}

function bindCards(root = document) {
  $$('[data-add]', root).forEach(b => b.onclick = e => { e.stopPropagation(); addToCart(b.dataset.add, { btn: b }); });
  $$('[data-fav]', root).forEach(b => b.onclick = e => { e.stopPropagation(); toggleFav(b.dataset.fav); });
  $$('[data-view]', root).forEach(b => b.onclick = e => { e.stopPropagation(); openModal(b.dataset.view); });
}

/* ---------- product modal ---------- */
let modalQty = 1;
function openModal(id) {
  const p = byId(id); if (!p) return;
  modalQty = 1;
  const fav = favorites.includes(p.id);
  const related = allProducts.filter(x => x.id !== p.id && (x.category === p.category || x.badges?.includes('best-seller'))).slice(0, 3);
  $('#modal-box').innerHTML = `
    <button class="icon-btn modal-close" type="button" data-close-modal aria-label="${t('close')}">${icon('close')}</button>
    <div class="modal-media"><span class="initials" style="position:absolute;inset:0;display:grid;place-items:center;font-size:3rem;color:var(--muted)">${esc(initials(pname(p)))}</span>
      <img src="${esc(p.image)}" alt="${esc(pname(p))}" onerror="this.remove()"></div>
    <div class="modal-content">
      ${badgeHtml(p)}
      <h2>${esc(pname(p))}</h2>
      <p class="modal-desc">${esc(pdesc(p))}</p>
      <div class="meta muted tiny" style="margin-top:6px">${esc(catName(p.category || 'offers'))}${p.subcategory ? ' · ' + esc(L(p.subcategory)) : ''}</div>
      <div class="modal-price"><strong>${money(p.priceEGP)}</strong>${p.compareAtEGP ? `<span class="was" style="text-decoration:line-through;color:var(--muted)">${money(p.compareAtEGP)}</span>` : ''}</div>
      <div class="modal-actions">
        <div class="qty"><button type="button" id="mq-dec">${icon('minus')}</button><span id="mq-val">1</span><button type="button" id="mq-inc">${icon('plus')}</button></div>
        <button class="btn" type="button" id="mq-add">${t('addToCart')}</button>
        <button class="icon-btn ${fav ? 'on' : ''}" type="button" id="mq-fav" data-fav="${p.id}" aria-label="${t('favorite')}" style="border-radius:50%;color:${fav ? 'var(--accent)' : 'inherit'}">${icon('heart')}</button>
      </div>
      ${related.length ? `<div class="related"><h3>${t('related')}</h3><div class="related-grid">
        ${related.map(r => `<button class="related-item" type="button" data-view="${r.id}">
          <img src="${esc(r.image)}" alt="" loading="lazy" onerror="this.remove()"><span>${esc(pname(r))}<br><b>${money(r.priceEGP)}</b></span></button>`).join('')}
      </div></div>` : ''}
    </div>`;
  const m = $('#modal');
  m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const sync = () => { $('#mq-val').textContent = modalQty; $('#mq-add').textContent = modalQty > 1 ? t('addToCartQty', { n: modalQty }) : t('addToCart'); };
  $('#mq-inc').onclick = () => { modalQty = clamp(modalQty + 1, 1, 20); sync(); };
  $('#mq-dec').onclick = () => { modalQty = clamp(modalQty - 1, 1, 20); sync(); };
  $('#mq-add').onclick = () => { addToCart(p.id, { qty: modalQty, btn: $('#mq-add') }); closeModal(); };
  $('#mq-fav').onclick = () => {
    toggleFav(p.id);
    const on = favorites.includes(p.id);
    $('#mq-fav').style.color = on ? 'var(--accent)' : 'inherit';
    $('#mq-fav').classList.toggle('on', on);
  };
  $$('[data-view]', $('#modal-box')).forEach(b => b.onclick = () => openModal(b.dataset.view));
  $$('[data-close-modal]', $('#modal-box')).forEach(b => b.onclick = closeModal);
  sync();
}
function closeModal() {
  const m = $('#modal'); if (!m) return;
  m.classList.remove('open'); m.setAttribute('aria-hidden', 'true');
  if (!$('#drawer')?.classList.contains('open') && !$('#mobile-nav')?.classList.contains('open')) document.body.classList.remove('modal-open');
}
