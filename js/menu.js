/* Foodify v2 — menu page */

const menuState = { q:'', cat:'all', badge:'all', sort:'featured', favsOnly:false };

function highlight(text, q) {
  const safe = esc(text);
  if (!q) return safe;
  const needle = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  try { return safe.replace(new RegExp(needle, 'gi'), m => `<mark>${m}</mark>`); } catch { return safe; }
}

function menuMatches() {
  const q = menuState.q.trim().toLowerCase();
  return D.items.filter(p => {
    if (menuState.cat !== 'all' && p.category !== menuState.cat) return false;
    if (menuState.badge !== 'all' && !(p.badges || []).includes(menuState.badge)) return false;
    if (menuState.favsOnly && !favorites.includes(p.id)) return false;
    if (!q) return true;
    return [p.name.ar, p.name.en, p.description.ar, p.description.en, p.subcategory?.ar, p.subcategory?.en, catName(p.category)]
      .filter(Boolean).join(' ').toLowerCase().includes(q);
  });
}

function sortMenu(list) {
  const arr = [...list];
  if (menuState.sort === 'price-asc') arr.sort((a, b) => a.priceEGP - b.priceEGP);
  if (menuState.sort === 'price-desc') arr.sort((a, b) => b.priceEGP - a.priceEGP);
  if (menuState.sort === 'name') arr.sort((a, b) => pname(a).localeCompare(pname(b), lang === 'ar' ? 'ar' : 'en'));
  return arr;
}

function syncMenuUrl() {
  const params = new URLSearchParams();
  if (menuState.q) params.set('q', menuState.q);
  if (menuState.cat !== 'all') params.set('cat', menuState.cat);
  if (menuState.badge !== 'all') params.set('badge', menuState.badge);
  if (menuState.sort !== 'featured') params.set('sort', menuState.sort);
  if (menuState.favsOnly) params.set('favs', '1');
  const qs = params.toString();
  history.replaceState(null, '', 'menu.html' + (qs ? '?' + qs : ''));
}

function renderFilters() {
  const pills = $('#cat-pills');
  if (pills) {
    const items = [['all', t('all'), D.items.length], ...D.categories.map(c => [c.id, L(c.name), D.items.filter(p => p.category === c.id).length])];
    pills.innerHTML = items.map(([id, name, n]) =>
      `<button class="pill ${menuState.cat === id ? 'active' : ''}" type="button" data-cat="${id}">${esc(name)}<span class="count">${n}</span></button>`).join('');
    $$('[data-cat]', pills).forEach(b => b.onclick = () => {
      menuState.cat = b.dataset.cat; syncMenuUrl(); renderFilters(); renderMenu();
    });
  }
  const chips = $('#badge-chips');
  if (chips) {
    const badges = [['all', t('badgeAll')], ['best-seller', t('badgeBest')], ['spicy', t('badgeSpicy')], ['vegetarian', t('badgeVeg')]];
    chips.innerHTML = badges.map(([id, name]) =>
      `<button class="pill ${menuState.badge === id ? 'active' : ''}" type="button" data-badge="${id}">${esc(name)}</button>`).join('');
    $$('[data-badge]', chips).forEach(b => b.onclick = () => {
      menuState.badge = b.dataset.badge; syncMenuUrl(); renderFilters(); renderMenu();
    });
  }
  const active = $('#active-filters');
  if (active) {
    const parts = [];
    if (menuState.q) parts.push(`<span class="chip-filter">${t('searchResults', { q: esc(menuState.q) })}<button type="button" data-clear="q" aria-label="${t('remove')}">✕</button></span>`);
    if (menuState.cat !== 'all') parts.push(`<span class="chip-filter">${esc(catName(menuState.cat))}<button type="button" data-clear="cat" aria-label="${t('remove')}">✕</button></span>`);
    if (menuState.badge !== 'all') parts.push(`<span class="chip-filter">${esc(t(BADGE_KEYS[menuState.badge] || menuState.badge))}<button type="button" data-clear="badge" aria-label="${t('remove')}">✕</button></span>`);
    if (menuState.favsOnly) parts.push(`<span class="chip-filter">${t('favsOnly')}<button type="button" data-clear="favs" aria-label="${t('remove')}">✕</button></span>`);
    active.innerHTML = parts.length ? parts.join('') + `<button class="clear-all" type="button" data-clear="all">${t('clearAll')}</button>` : '';
    $$('[data-clear]', active).forEach(b => b.onclick = () => {
      const k = b.dataset.clear;
      if (k === 'q' || k === 'all') { menuState.q = ''; const s = $('#search'); if (s) s.value = ''; $('#search-clear')?.classList.remove('on'); }
      if (k === 'cat' || k === 'all') menuState.cat = 'all';
      if (k === 'badge' || k === 'all') menuState.badge = 'all';
      if (k === 'favs' || k === 'all') { menuState.favsOnly = false; $('#fav-toggle')?.classList.remove('on'); }
      syncMenuUrl(); renderFilters(); renderMenu();
    });
  }
}

function renderMenu() {
  const grid = $('#menu-grid'); if (!grid) return;
  const list = sortMenu(menuMatches());
  const before = new Map();
  $$('[data-card]', grid).forEach(el => before.set(el.dataset.card, el.getBoundingClientRect()));

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><h3>${t('noMatch')}</h3><p>${t('noMatchSub')}</p>
      <button class="btn" type="button" id="reset-filters">${t('resetFilters')}</button></div>`;
    $('#reset-filters').onclick = () => {
      menuState.q = ''; menuState.cat = 'all'; menuState.badge = 'all'; menuState.favsOnly = false; menuState.sort = 'featured';
      const s = $('#search'); if (s) s.value = '';
      $('#fav-toggle')?.classList.remove('on');
      const sort = $('#sort'); if (sort) sort.value = 'featured';
      syncMenuUrl(); renderFilters(); renderMenu();
    };
  } else {
    grid.innerHTML = list.map((p, i) => dishCard(p, { q: menuState.q, enter: true, delay: Math.min(i, 10) * 28 })).join('');
    bindCards(grid);
  }

  // FLIP for cards that stayed on screen
  if (!REDUCED && before.size) {
    $$('[data-card]', grid).forEach(el => {
      const prev = before.get(el.dataset.card); if (!prev) return;
      const now = el.getBoundingClientRect();
      const dx = prev.left - now.left, dy = prev.top - now.top;
      if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.22,.61,.36,1)' });
    });
  }

  const count = $('#menu-count');
  if (count) count.innerHTML = `<b>${t('showing', { n: list.length, total: D.items.length })}</b>`;
}

function initMenu() {
  const sub = $('#menu-sub');
  if (sub) sub.textContent = t('menuSub', { count: D.items.length, offers: D.offers.length });
  const params = new URLSearchParams(location.search);
  menuState.q = params.get('q') || '';
  const cat = params.get('cat'); if (cat && D.categories.some(c => c.id === cat)) menuState.cat = cat;
  const badge = params.get('badge'); if (badge) menuState.badge = badge;
  const sort = params.get('sort'); if (sort) menuState.sort = sort;
  menuState.favsOnly = params.get('favs') === '1';

  const search = $('#search');
  if (search) {
    search.value = menuState.q;
    $('#search-clear')?.classList.toggle('on', !!menuState.q);
    let timer;
    search.oninput = () => {
      clearTimeout(timer);
      $('#search-clear')?.classList.toggle('on', !!search.value);
      timer = setTimeout(() => { menuState.q = search.value.trim(); syncMenuUrl(); renderFilters(); renderMenu(); }, 140);
    };
    search.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); menuState.q = search.value.trim(); syncMenuUrl(); renderFilters(); renderMenu(); } };
    onCleanup(() => clearTimeout(timer));
  }
  const clearBtn = $('#search-clear');
  if (clearBtn) clearBtn.onclick = () => {
    const s = $('#search'); if (s) { s.value = ''; s.focus(); }
    menuState.q = ''; clearBtn.classList.remove('on'); syncMenuUrl(); renderFilters(); renderMenu();
  };

  const sortEl = $('#sort');
  if (sortEl) { sortEl.value = menuState.sort; sortEl.onchange = () => { menuState.sort = sortEl.value; syncMenuUrl(); renderMenu(); }; }

  const favT = $('#fav-toggle');
  if (favT) {
    favT.classList.toggle('on', menuState.favsOnly);
    favT.setAttribute('aria-pressed', String(menuState.favsOnly));
    favT.onclick = () => {
      menuState.favsOnly = !menuState.favsOnly;
      favT.classList.toggle('on', menuState.favsOnly);
      favT.setAttribute('aria-pressed', String(menuState.favsOnly));
      syncMenuUrl(); renderFilters(); renderMenu();
    };
  }

  renderFilters();
  renderMenu();
  observeReveals();

  const toolbar = $('.menu-toolbar');
  if (toolbar) {
    const onScroll = () => toolbar.classList.toggle('stuck', toolbar.getBoundingClientRect().top <= parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) + 1);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
function refreshCheckout() { renderSummary(); if (coStep === 3) renderReview(); }

