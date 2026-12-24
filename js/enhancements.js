/* ==========================================================================
   Interaction layer — palette search, in-card steppers, list/grid view,
   shortcuts, hearts, paper burst, earliest slot, live phone check
   ========================================================================== */
const STAR = on => `<svg class="star${on ? '' : ' off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.7 6.8 19.5l1-5.9L3.5 9.5l5.9-.8z"/></svg>`;
const starRow = n => [1, 2, 3, 4, 5].map(i => STAR(i <= n)).join('');
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };
const norm = s => String(s || '').toLowerCase().replace(/[\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');

Object.assign(I18N.ar, {
  fxSearch:'دوّر في المنيو كله', fxPh:'اكتب اسم أكلة أو مكوّن', fxNone:'مفيش نتيجة. جرّب كلمة تانية.', fxPopular:'الأكتر طلبًا', fxKeys:'Enter للتفاصيل، السهم للتنقل',
  fxGrid:'شبكة', fxList:'قايمة', fxView:'طريقة العرض', fxNext:'أقرب ميعاد متاح', fxPicked:'اخترنا لك {time}', fxNoSlot:'مفيش ميعاد فاضي في اليوم ده',
  fxMinus:'نقّص', fxPlus:'زوّد', fxShortcuts:'اختصارات: / بحث، C السلة، D الدارك، L اللغة'
});
Object.assign(I18N.en, {
  fxSearch:'Search the whole menu', fxPh:'Type a dish or ingredient', fxNone:'No match. Try another word.', fxPopular:'Most ordered', fxKeys:'Enter for details, arrows to move',
  fxGrid:'Grid', fxList:'List', fxView:'View', fxNext:'Earliest free slot', fxPicked:'Picked {time} for you', fxNoSlot:'No free slot on this day',
  fxMinus:'Less', fxPlus:'More', fxShortcuts:'Shortcuts: / search, C cart, D dark, L language'
});

/* -- in-card steppers, synced to the cart -- */
function fxSync() {
  try {
    $$('.dish-card[data-card]').forEach(card => {
      const id = card.dataset.card, q = cart[id] || 0, row = $('.price-row', card);
      if (!row) return;
      let box = $('.mini-step', card);
      if (!box) { box = document.createElement('div'); box.className = 'mini-step'; box.dataset.q = '0'; row.insertBefore(box, $('.add-btn', row)); }
      const prev = Number(box.dataset.q);
      if (prev !== q) {
        box.dataset.q = q;
        box.innerHTML = `<button type="button" data-ms="-1" aria-label="${t('fxMinus')}">−</button><b>${q}</b><button type="button" data-ms="1" aria-label="${t('fxPlus')}">+</button>`;
        if (q > prev && !REDUCED) { box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop'); }
      }
      card.classList.toggle('in-cart', q > 0);
    });
  } catch {}
}

/* -- palette search (/ or Ctrl+K) -- */
let palIdx = 0, palRows = [];
function palRender() {
  const q = norm($('#pal-q').value.trim());
  const pool = allProducts.filter(p => p.isAvailable !== false);
  let rows = q ? pool.filter(p => norm(L(p.name) + ' ' + p.name.ar + ' ' + p.name.en + ' ' + pdesc(p)).includes(q))
               : [...pool.filter(p => favorites.includes(p.id)), ...pool.filter(p => (p.badges || []).includes('best-seller') && !favorites.includes(p.id))];
  palRows = rows.slice(0, 8); palIdx = clamp(palIdx, 0, Math.max(0, palRows.length - 1));
  $('#pal-list').innerHTML = palRows.length ? palRows.map((p, i) => `<li role="option" class="pal-row ${i === palIdx ? 'on' : ''}" data-i="${i}">
      <span class="pal-img"><img src="${esc(p.image)}" alt="" onerror="this.remove()"></span>
      <span class="pal-txt"><b>${esc(pname(p))}</b><small>${esc(p.category ? catName(p.category) : t('badgeOffer'))}</small></span>
      <span class="pal-price">${money(p.priceEGP)}</span>
      <button type="button" class="add-btn" data-pal-add="${p.id}" aria-label="${t('addToCart')}">${icon('plus')}</button></li>`).join('')
    : `<li class="pal-empty">${t('fxNone')}</li>`;
  $('#pal-head').textContent = q ? '' : t('fxPopular');
}
function palOpen() { const p = $('#fx-pal'); if (!p) return; p.hidden = false; requestAnimationFrame(() => p.classList.add('open')); document.body.classList.add('modal-open'); $('#pal-q').value = ''; palIdx = 0; palRender(); $('#pal-q').focus(); }
function palClose() { const p = $('#fx-pal'); if (!p || p.hidden) return; p.classList.remove('open'); document.body.classList.remove('modal-open'); setTimeout(() => { p.hidden = true; }, REDUCED ? 0 : 180); }
function palPick(i) { const p = palRows[i]; if (!p) return; palClose(); setTimeout(() => openModal(p.id), 40); }

function fxBuildPalette() {
  $('#fx-pal')?.remove(); $('#pal-btn')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div class="pal" id="fx-pal" hidden><div class="pal-box" role="dialog" aria-modal="true" aria-label="${t('fxSearch')}">
    <div class="pal-in">${icon('search')}<input id="pal-q" type="search" autocomplete="off" placeholder="${t('fxPh')}" aria-label="${t('fxSearch')}"><kbd>Esc</kbd></div>
    <div class="pal-head tiny muted" id="pal-head"></div><ul class="pal-list" id="pal-list" role="listbox"></ul>
    <div class="pal-foot tiny muted">${t('fxKeys')}</div></div></div>`);
  $('.nav-actions')?.insertAdjacentHTML('afterbegin', `<button class="icon-btn" id="pal-btn" type="button" aria-label="${t('fxSearch')}">${icon('search')}</button>`);
  $('#pal-btn').onclick = palOpen;
  const pal = $('#fx-pal');
  pal.onclick = e => { if (e.target === pal) palClose(); };
  $('#pal-q').oninput = () => { palIdx = 0; palRender(); };
  $('#pal-q').onkeydown = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); palIdx = (palIdx + (e.key === 'ArrowDown' ? 1 : -1) + palRows.length) % Math.max(1, palRows.length); palRender(); $('.pal-row.on')?.scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); palPick(palIdx); }
  };
  $('#pal-list').onclick = e => {
    const add = e.target.closest('[data-pal-add]');
    if (add) { addToCart(add.dataset.palAdd, { btn: add }); return; }
    const row = e.target.closest('.pal-row'); if (row) palPick(Number(row.dataset.i));
  };
  $('#pal-list').onmousemove = e => { const r = e.target.closest('.pal-row'); if (r && Number(r.dataset.i) !== palIdx) { palIdx = Number(r.dataset.i); $$('.pal-row').forEach((x, i) => x.classList.toggle('on', i === palIdx)); } };
}

/* -- heart burst on favourite -- */
function fxHearts(btn) {
  if (REDUCED) return;
  const r = btn.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    const h = document.createElement('span'); h.className = 'fx-heart'; h.innerHTML = icon('heart');
    h.style.left = r.left + r.width / 2 + 'px'; h.style.top = r.top + r.height / 2 + 'px';
    document.body.appendChild(h);
    const a = (Math.PI * 2 * i) / 7 - Math.PI / 2, d = 34 + Math.random() * 22;
    h.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d - 14}px)) scale(1)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => h.remove();
  }
}

/* -- paper burst on order confirmation -- */
function fxPaper() {
  if (REDUCED) return;
  const cols = ['--accent', '--accent-deep', '--surface3', '--ink-soft'].map(v => getComputedStyle(document.documentElement).getPropertyValue(v).trim());
  for (let i = 0; i < 36; i++) {
    const p = document.createElement('span'); p.className = 'fx-paper';
    p.style.cssText = `left:${10 + Math.random() * 80}vw;background:${cols[i % cols.length]};width:${6 + Math.random() * 6}px;height:${10 + Math.random() * 8}px`;
    document.body.appendChild(p);
    p.animate([{ transform: 'translateY(-20px) rotate(0)', opacity: 1 }, { transform: `translate(${(Math.random() - .5) * 140}px,${innerHeight * (.55 + Math.random() * .4)}px) rotate(${Math.random() * 720 - 360}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 900, delay: Math.random() * 260, easing: 'cubic-bezier(.3,.6,.4,1)' }).onfinish = () => p.remove();
  }
}
const _showConfirmation = showConfirmation;
showConfirmation = function (order) { _showConfirmation(order); fxPaper(); buzz([18, 40, 18]); };

/* -- per-page enhancements, run after every boot -- */
function fxPage() {
  fxBuildPalette();
  const page = document.body.dataset.page;
  if (page === 'menu') {
    const row = $('.toolbar-row'), grid = $('#menu-grid');
    if (row && grid && !$('#view-seg')) {
      row.insertAdjacentHTML('beforeend', `<div class="view-seg" id="view-seg" role="group" aria-label="${t('fxView')}">
        <button type="button" data-view-mode="grid" aria-label="${t('fxGrid')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg></button>
        <button type="button" data-view-mode="list" aria-label="${t('fxList')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>`);
      const paint = m => { grid.classList.toggle('view-list', m === 'list'); $$('#view-seg button').forEach(b => { const on = b.dataset.viewMode === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); };
      $('#view-seg').onclick = e => { const b = e.target.closest('[data-view-mode]'); if (!b) return; store.set('view', b.dataset.viewMode); paint(b.dataset.viewMode); buzz(8); };
      paint(store.get('view', 'grid'));
    }
  }
  fxSync();
}

/* -- earliest free slot chip (booking) + live phone check -- */
let fxQueued = false;
new MutationObserver(muts => {
  const relevant = muts.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches?.('.dish-card, #slots') || n.querySelector?.('.dish-card, #slots'))));
  if (!relevant || fxQueued) return;
  fxQueued = true;
  requestAnimationFrame(() => {
    fxQueued = false;
    fxSync();
    const slots = $('#slots');
    if (slots && !$('#fx-next')) slots.insertAdjacentHTML('beforebegin', `<button class="fx-next" id="fx-next" type="button">${t('fxNext')}</button>`);
  });
}).observe(document.body, { childList: true, subtree: true });

/* -- delegated events, bound once -- */
document.addEventListener('click', e => {
  const ms = e.target.closest('[data-ms]');
  if (ms) { e.stopPropagation(); const id = ms.closest('.dish-card').dataset.card; setQty(id, (cart[id] || 0) + Number(ms.dataset.ms)); buzz(10); return; }
  if (e.target.closest('#fx-next')) {
    const s = $('#slots [data-slot]:not([disabled])');
    if (s) { s.click(); toast(t('fxPicked', { time: bookingState.time }), { icon: 'ok' }); } else toast(t('fxNoSlot'), { icon: 'info' });
    return;
  }
  const fav = e.target.closest('[data-fav]');
  if (fav) { buzz(10); if (fav.classList.contains('on')) fxHearts(fav); return; }
  if (e.target.closest('[data-add]')) buzz(12);
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.matches && el.matches('input[type="tel"],input[inputmode="tel"]')) el.classList.toggle('fx-valid', validPhone(el.value));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { palClose(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palOpen(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if (['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable) return;
  const k = e.key.toLowerCase();
  if (k === '/') { e.preventDefault(); palOpen(); }
  else if (k === 'c') openDrawer();
  else if (k === 'd') toggleTheme();
  else if (k === 'l') $('#lang-btn')?.click();
  else if (k === '?') toast(t('fxShortcuts'), { icon: 'info', duration: 4200 });
});
