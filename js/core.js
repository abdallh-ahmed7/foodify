/* Foodify v2 — core: helpers, state, shell, motion */
const D = window.FOODIFY_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = n => `\u2066${Math.round(Number(n) || 0)} EGP\u2069`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const uid = p => p + Math.random().toString(36).slice(2, 8).toUpperCase();
const isoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const store = {
  get(k, fb) {
    try { const v = localStorage.getItem('foodify:' + k); return v === null ? fb : JSON.parse(v); }
    catch { return fb; }
  },
  set(k, v) { try { localStorage.setItem('foodify:' + k, JSON.stringify(v)); return true; } catch { if (typeof toast === 'function') toast(t('storageFull'), { icon:'info' }); return false; } },
  del(k) { try { localStorage.removeItem('foodify:' + k); } catch {} }
};

let lang = 'ar';
try { if (localStorage.getItem('foodify-lang') === 'en') lang = 'en'; } catch {}
const t = (key, vars = {}) => {
  const raw = (I18N[lang] && I18N[lang][key]) ?? I18N.ar[key] ?? key;
  return String(raw).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
};
const L = v => (v && typeof v === 'object') ? (v[lang] ?? v.ar ?? '') : (v ?? '');
const pname = p => L(p.name);
const pdesc = p => L(p.description);

const allProducts = [...D.items, ...D.offers];
const byId = id => allProducts.find(p => p.id === id);
const categories = D.categories;
const catName = id => L((categories.find(c => c.id === id) || {}).name) || id;
const areas = D.zones.flatMap(z => z.areas.map(a => ({ ...a, gov: z })));
const totalAreas = areas.length;

/* ---------- icons ---------- */
const ICONS = {
  cart:'<path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="19.5" r="1.4"/><circle cx="18" cy="19.5" r="1.4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  heart:'<path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.6 12 20 12 20z"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  check:'<path d="M4 12.5l5 5L20 6.5"/>',
  chevronL:'<path d="M15 5l-7 7 7 7"/>',
  chevronR:'<path d="M9 5l7 7-7 7"/>',
  arrowUp:'<path d="M12 19V5M5 12l7-7 7 7"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  whatsapp:'<path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6A8.4 8.4 0 1 1 20.5 11.6z"/><path d="M8.8 8.3c.3-.1.7 0 .9.3l.8 1.4c.1.3.1.6-.1.8l-.5.5c.5 1 1.4 1.9 2.4 2.4l.5-.5c.2-.2.5-.2.8-.1l1.4.8c.3.2.4.6.3.9-.3.9-1.2 1.4-2.1 1.3-3-.3-5.4-2.7-5.7-5.7-.1-.9.4-1.8 1.3-2.1z"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  pin:'<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  bag:'<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  thumb:'<path d="M7 20V9l4-5 1 1v4h5.5a2 2 0 0 1 2 2.3l-1 6.5a2 2 0 0 1-2 1.7H7z"/><path d="M7 9H4v11h3"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.4 6-5.4s6 2.1 6 5.4"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17 14.8c2.4.5 4 2.3 4 5.2"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  pin2:'<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
  receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>'
};
const icon = (name, cls = 'ico') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ---------- state ---------- */
let cart = store.get('cart', {});
if (!cart || typeof cart !== 'object' || Array.isArray(cart)) cart = {};
let favorites = store.get('favorites', []);
if (!Array.isArray(favorites)) favorites = [];
let profile = store.get('profile', {}) || {};
let addresses = store.get('addresses', []);
if (!Array.isArray(addresses)) addresses = [];

const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartSubtotal = () => Object.entries(cart).reduce((s, [id, q]) => s + (byId(id)?.priceEGP || 0) * q, 0);

/* ---------- cleanup registry ---------- */
let cleanups = [];
const onCleanup = fn => cleanups.push(fn);
function runCleanups() {
  cleanups.forEach(fn => { try { fn(); } catch {} });
  cleanups = [];
}
function every(fn, ms) { const id = setInterval(fn, ms); onCleanup(() => clearInterval(id)); return id; }
function after(fn, ms) { const id = setTimeout(fn, ms); onCleanup(() => clearTimeout(id)); return id; }

/* ---------- toast ---------- */
const TOAST_ICONS = { ok:'check', add:'cart', heart:'heart', info:'info', trash:'trash' };
function toast(msg, opts = {}) {
  const stack = $('#toast-stack'); if (!stack) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${icon(TOAST_ICONS[opts.icon] || 'check')}<span>${esc(msg)}</span>${opts.action ? `<button class="toast-action" type="button">${esc(opts.action)}</button>` : ''}`;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  let closed = false;
  const close = () => { if (closed) return; closed = true; el.classList.remove('show'); el.classList.add('out'); setTimeout(() => el.remove(), 320); };
  const timer = setTimeout(close, opts.duration || 2600);
  if (opts.action) el.querySelector('.toast-action').onclick = () => { clearTimeout(timer); opts.onAction?.(); close(); };
  onCleanup(close);
  return close;
}

/* ---------- theme ---------- */
function applyTheme(th) {
  document.documentElement.dataset.theme = th;
  store.set('theme', th);
  const btn = $('#theme-btn');
  if (btn) { btn.setAttribute('aria-label', t('themeAria')); btn.title = th === 'dark' ? t('themeToLight') : t('themeToDark'); }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', th === 'dark' ? '#000000' : '#F7F4EE');
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  document.documentElement.classList.add('theme-swap');
  after(() => document.documentElement.classList.remove('theme-swap'), 420);
}

/* ---------- header / footer / overlays ---------- */
const PAGES = [['index.html','navHome'],['menu.html','navMenu'],['checkout.html','navCheckout'],['booking.html','navBooking'],['reviews.html','navReviews'],['contact.html','navContact']];
const here = () => (location.pathname.split('/').pop() || 'index.html');

function shell() {
  const page = here();
  $('#site-header').innerHTML = `
    <div class="wrap nav">
      <a class="logo" href="index.html" aria-label="Foodify">Foodify<span class="dot"></span></a>
      <nav class="nav-links" aria-label="${t('footerPages')}">
        ${PAGES.map(([h, k]) => `<a href="${h}" class="${h === page ? 'active' : ''}">${t(k)}</a>`).join('')}
      </nav>
      <div class="nav-actions">
        <button class="icon-btn lang-btn" id="lang-btn" aria-label="${t('langAria')}">${t('langBtn')}</button>
        <button class="icon-btn theme-btn" id="theme-btn" aria-label="${t('themeAria')}">
          <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS.moon}</svg>
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS.sun}</svg>
        </button>
        <button class="icon-btn cart-btn" id="cart-btn" aria-label="${t('cartAria')}">
          ${icon('cart')}<span class="cart-count" id="cart-count">0</span>
        </button>
        <button class="icon-btn burger" id="burger" aria-label="${t('openMenu')}">${icon('menu')}</button>
      </div>
    </div>`;

  $('#site-footer').innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="logo" href="index.html">Foodify<span class="dot"></span></a>
          <p class="footer-tag">${t('footerTag')}</p>
        </div>
        <div><h4>${t('footerPages')}</h4>${PAGES.map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join('')}</div>
        <div><h4>${t('footerDelivery')}</h4><p class="footer-tag">${t('footerDeliveryText')}</p></div>
        <div><h4>${t('footerHours')}</h4><p class="footer-tag">${t('footerHoursValue')}</p>
          <a href="https://wa.me/${D.whatsappNumber}" target="_blank" rel="noopener">${t('whatsapp')}</a></div>
      </div>
      <div class="footer-bottom"><span>${t('footerRights', { year: new Date().getFullYear() })}</span><span>${t('footerDemo')}</span></div>
    </div>`;

  ['#mobile-nav', '#drawer', '#modal', '#toast-stack', '#wa-float', '#to-top', '#mobile-cart-bar', '#page-progress'].forEach(s => $(s)?.remove());

  document.body.insertAdjacentHTML('beforeend', `
    <div class="page-progress" id="page-progress"><span></span></div>
    <div class="mnav" id="mobile-nav" aria-hidden="true">
      <div class="scrim" data-close-nav></div>
      <div class="mnav-panel">
        <div class="mnav-head"><span class="logo">Foodify<span class="dot"></span></span>
          <button class="icon-btn" data-close-nav aria-label="${t('closeMenu')}">${icon('close')}</button></div>
        ${PAGES.map(([h, k], i) => `<a class="m-link" href="${h}" style="transition-delay:${60 + i * 40}ms">${t(k)}<span>0${i + 1}</span></a>`).join('')}
      </div>
    </div>
    <div class="drawer" id="drawer" aria-hidden="true">
      <div class="scrim" data-close-drawer></div>
      <aside class="drawer-panel" role="dialog" aria-label="${t('cartTitle')}">
        <div class="drawer-head"><h2>${icon('cart')}${t('cartTitle')}</h2>
          <button class="icon-btn" data-close-drawer aria-label="${t('close')}">${icon('close')}</button></div>
        <div class="drawer-body"><div id="cart-lines"></div><div id="cart-upsell"></div></div>
        <div class="drawer-foot" id="cart-foot"></div>
      </aside>
    </div>
    <div class="modal" id="modal" aria-hidden="true"><div class="scrim" data-close-modal></div><div class="modal-box" id="modal-box" role="dialog" aria-modal="true"></div></div>
    <div class="toast-stack" id="toast-stack"></div>
    <a class="wa-float" id="wa-float" target="_blank" rel="noopener" aria-label="${t('waAria')}" href="https://wa.me/${D.whatsappNumber}?text=${encodeURIComponent(t('waGreeting') || 'Hi Foodify')}">
      ${icon('whatsapp')}<span class="wa-tip">${t('waFloat')}</span></a>
    <button class="to-top" id="to-top" aria-label="${t('backTop')}">${icon('arrowUp')}</button>
    <div class="mobile-cart-bar" id="mobile-cart-bar"></div>`);

  applyTheme(document.documentElement.dataset.theme || store.get('theme', 'light'));
  $('#lang-btn').onclick = () => setLang(lang === 'ar' ? 'en' : 'ar');
  $('#theme-btn').onclick = toggleTheme;
  $('#cart-btn').onclick = () => openDrawer();
  $('#burger').onclick = () => openMobileNav();
  $$('[data-close-nav]').forEach(el => el.onclick = closeMobileNav);
  $$('[data-close-drawer]').forEach(el => el.onclick = closeDrawer);
  $$('[data-close-modal]').forEach(el => el.onclick = closeModal);
  $('#to-top').onclick = () => scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
  updateCartUI();
  renderCart();
  initMotion();
}

function openMobileNav() {
  const n = $('#mobile-nav'); if (!n) return;
  n.classList.add('open'); n.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
}
function closeMobileNav() {
  const n = $('#mobile-nav'); if (!n) return;
  n.classList.remove('open'); n.setAttribute('aria-hidden', 'true');
  if (!$('#drawer')?.classList.contains('open') && !$('#modal')?.classList.contains('open')) document.body.classList.remove('drawer-open');
}

/* ---------- language ---------- */
function setLang(next) {
  const saved = {};
  $$('input[id],textarea[id],select[id]').forEach(el => { saved[el.id] = el.type === 'checkbox' ? el.checked : el.value; });
  const scroll = window.scrollY;
  lang = next;
  try { localStorage.setItem('foodify-lang', lang); } catch {}
  boot({ keepScroll: scroll, restore: saved });
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const map = { home:'titleHome', menu:'titleMenu', checkout:'titleCheckout', booking:'titleBooking', reviews:'titleReviews', contact:'titleContact' };
  document.title = t(map[document.body.dataset.page] || 'titleHome');
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
}

/* ---------- motion / global effects ---------- */
let motionBound = false;
function initMotion() {
  if (motionBound) return; motionBound = true;

  // scroll progress, header state, back to top
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? clamp(scrollY / h, 0, 1) : 0;
    const bar = $('#page-progress span'); if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
    $('#site-header')?.classList.toggle('scrolled', scrollY > 8);
    $('#to-top')?.classList.toggle('on', scrollY > 500);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ripple on pressable elements
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('.btn, .pill, .add-btn, .icon-btn, .slot, .day-chip');
    if (!el || REDUCED) return;
    const r = el.getBoundingClientRect();
    const d = Math.max(r.width, r.height);
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.width = s.style.height = d + 'px';
    s.style.left = (e.clientX - r.left - d / 2) + 'px';
    s.style.top = (e.clientY - r.top - d / 2) + 'px';
    el.appendChild(s);
    setTimeout(() => s.remove(), 620);
  }, { passive: true });

  // magnetic primary buttons (desktop pointer only)
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !REDUCED) {
    document.addEventListener('pointermove', e => {
      const el = e.target.closest('.btn.lg, .add-btn');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
    });
    document.addEventListener('pointerout', e => {
      const el = e.target.closest('.btn.lg, .add-btn');
      if (el) el.style.transform = '';
    });
  }

  // page transition on internal links
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href$=".html"]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.pathname === location.pathname && url.search === location.search) { e.preventDefault(); return; }
    if (REDUCED) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = a.href; }, 150);
  });

  // keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeDrawer(); closeMobileNav(); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      const s = $('#search'); if (s) { e.preventDefault(); s.focus(); }
    }
  });
}

const revealIO = REDUCED ? null : new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    revealIO.unobserve(en.target);
    en.target.querySelectorAll?.('[data-count]').forEach(countUp);
  });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

function countUp(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = '1';
  const target = parseFloat(el.dataset.count) || 0;
  const suffix = el.dataset.suffix || '';
  const decimals = String(target).includes('.') ? 1 : 0;
  const dur = 1100;
  const t0 = performance.now();
  const step = ts => {
    const p = clamp((ts - t0) / dur, 0, 1);
    const v = target * (1 - Math.pow(1 - p, 3));
    el.textContent = (decimals ? v.toFixed(1) : Math.round(v)) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function observeReveals(root = document) {
  $$('.reveal:not(.in), .reveal-stagger:not(.in)', root).forEach(el => {
    if (revealIO) revealIO.observe(el);
    else { el.classList.add('in'); el.querySelectorAll?.('[data-count]').forEach(c => { c.textContent = c.dataset.count + (c.dataset.suffix || ''); }); }
  });
}

function staggerChildren(el) {
  const kids = Array.from(el.children);
  kids.forEach((k, i) => { k.style.transitionDelay = Math.min(i, 8) * 55 + 'ms'; });
  el.classList.add('in');
}
