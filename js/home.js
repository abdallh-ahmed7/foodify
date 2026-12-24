/* Foodify v2 — home page */

const SEED_REVIEWS = [
  { name:{ ar:'أحمد س.', en:'Ahmed S.' }, stars:5, days:2, text:{ ar:'الفراخ المشوية كانت طرية جدًا والتوصيل وصل قبل الميعاد. هطلب تاني أكيد.', en:'The grilled chicken was so tender and delivery beat the estimate. Ordering again for sure.' } },
  { name:{ ar:'سارة م.', en:'Sara M.' }, stars:4, days:4, text:{ ar:'السمك الصيادية تحفة والكميات كبيرة، بس التوصيل اتأخر شوية.', en:'The Sayadeya fish is excellent and portions are generous, though delivery ran a little late.' } },
  { name:{ ar:'عمر خ.', en:'Omar K.' }, stars:5, days:6, text:{ ar:'أحلى برجر لحم أكلته من زمان، والبطاطس سخنة وطرية.', en:'Best beef burger I have had in ages, and the fries arrived hot and crisp.' } },
  { name:{ ar:'نور ع.', en:'Nour A.' }, stars:4, days:9, text:{ ar:'كيكة الشوكولاتة لازم تتجرب، والكول سلو طازة.', en:'The chocolate cake is a must-try and the coleslaw was fresh.' } },
  { name:{ ar:'محمود ر.', en:'Mahmoud R.' }, stars:5, days:12, text:{ ar:'طلبت كومبو الفراخ لعيلتي وكلنا عجبنا، والسعر كويس.', en:'Ordered the chicken combo for the family and everyone loved it. Fair price too.' } },
  { name:{ ar:'هبة ف.', en:'Heba F.' }, stars:4, days:15, text:{ ar:'الأكل نضيف والتغليف محترم، والكشري طعمه بيتي.', en:'Clean food and proper packaging. The koshary tastes homemade.' } }
];

function isOpenNow() {
  const h = new Date().getHours();
  return h >= 10 || h < 2;
}

function initRail(rail, prev, next, dots) {
  if (!rail) return;
  const rtl = getComputedStyle(rail).direction === 'rtl';
  const dir = rtl ? -1 : 1;
  const step = () => Math.max(220, rail.clientWidth * .8);
  const go = f => rail.scrollBy({ left: dir * step() * f, behavior: REDUCED ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  const paintDots = () => {
    if (!dots) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const p = max > 0 ? Math.abs(rail.scrollLeft) / max : 0;
    const n = dots.children.length;
    const idx = clamp(Math.round(p * (n - 1)), 0, n - 1);
    Array.from(dots.children).forEach((d, i) => d.classList.toggle('on', i === idx));
  };
  rail.addEventListener('scroll', () => requestAnimationFrame(paintDots), { passive: true });
  paintDots();

  // drag to scroll on pointer devices
  let down = false, sx = 0, sl = 0;
  rail.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') return;
    down = true; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add('dragging');
  });
  rail.addEventListener('pointermove', e => {
    if (!down) return; rail.scrollLeft = sl - (e.clientX - sx);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => rail.addEventListener(ev, () => { down = false; rail.classList.remove('dragging'); }));
}

function initHome() {
  const titleEl = $('#hero-title');
  if (titleEl) {
    titleEl.innerHTML = t('heroTitle').split(' ').map((w, i) =>
      `<span class="w" style="animation-delay:${60 + i * 55}ms">${esc(w)}</span>`).join(' ');
  }
  const catsSub = $('#cats-sub');
  if (catsSub) catsSub.textContent = t('catsSub', { count: D.items.length });
  const prevBtn = $('#best-prev'), nextBtn = $('#best-next');
  if (prevBtn) prevBtn.innerHTML = icon('chevronL');
  if (nextBtn) nextBtn.innerHTML = icon('chevronR');
  const best = D.items.filter(p => (p.badges || []).includes('best-seller'));
  const heroPicks = (best.length ? best : D.items).slice(0, 4);

  // hero slides
  const slides = $('#hero-slides');
  if (slides) {
    slides.innerHTML = heroPicks.map((p, i) => `<div class="hero-slide ${i === 0 ? 'on' : ''}"><img src="${esc(p.image)}" alt="${esc(pname(p))}" ${i ? 'loading="lazy"' : ''}></div>`).join('');
    let cur = 0;
    if (!REDUCED && heroPicks.length > 1) {
      every(() => {
        const els = $$('.hero-slide', slides);
        els[cur].classList.remove('on');
        cur = (cur + 1) % els.length;
        els[cur].classList.add('on');
        paintHeroFloat(heroPicks[cur]);
      }, 4200);
    }
  }
  const paintHeroFloat = p => {
    const box = $('#hero-float');
    if (!box) return;
    box.style.opacity = '0';
    setTimeout(() => {
      box.innerHTML = `<img src="${esc(p.image)}" alt="" onerror="this.style.visibility='hidden'">
        <div><div class="hf-name">${esc(pname(p))}</div><div class="hf-price">${money(p.priceEGP)}</div></div>`;
      box.style.opacity = '1';
    }, 180);
  };
  paintHeroFloat(heroPicks[0]);

  const eyebrow = $('#hero-eyebrow');
  if (eyebrow) eyebrow.innerHTML = `<span class="live"></span>${t('heroEyebrow')} · <b>${isOpenNow() ? t('openNow') : t('closedNow')}</b>`;

  const stats = $('#hero-stats');
  if (stats) {
    stats.innerHTML = `<div><strong data-count="${D.items.length}">0</strong><span>${t('statItems')}</span></div>
      <div><strong data-count="${totalAreas}">0</strong><span>${t('statAreas')}</span></div>
      <div><strong data-count="${D.freeDeliveryOverEGP}">0</strong><span>${t('statFree', { amount: money(D.freeDeliveryOverEGP) })}</span></div>`;
    $$('[data-count]', stats).forEach(countUp);
  }

  // hero search jumps to the menu with the query
  const hs = $('#hero-search');
  if (hs) {
    hs.onsubmit = e => {
      e.preventDefault();
      const q = hs.querySelector('input').value.trim();
      location.href = 'menu.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    };
  }

  // marquee
  const track = $('#marquee-track');
  if (track) {
    const parts = D.offers.map(o => `${esc(pname(o))} <b>${money(o.priceEGP)}</b>`).join(' <i class="sep"></i> ');
    const html = `<span>${parts} <i class="sep"></i> ${t('marqueeFree', { amount: money(D.freeDeliveryOverEGP) })}</span>`;
    track.innerHTML = html + html.replace('<span>', '<span aria-hidden="true">');
  }

  // offers
  const offers = $('#offers');
  if (offers) {
    offers.innerHTML = D.offers.map(o => `<article class="offer-card reveal">
      <img src="${esc(o.image)}" alt="${esc(pname(o))}" loading="lazy" onerror="this.style.display='none'">
      <span class="offer-save">${t('saveAmount', { amount: money(o.compareAtEGP - o.priceEGP) })}</span>
      <div class="offer-body"><h3>${esc(pname(o))}</h3><p>${esc(pdesc(o))}</p>
        <div class="offer-price"><strong>${money(o.priceEGP)}</strong><s>${money(o.compareAtEGP)}</s></div>
        <div class="offer-actions"><button class="btn sm" type="button" data-add="${o.id}">${t('addOffer')}</button>
          <button class="btn sm ghost" type="button" data-view="${o.id}">${t('details')}</button></div></div>
    </article>`).join('');
    bindCards(offers);
  }

  // best sellers rail
  const rail = $('#best-rail');
  if (rail) {
    rail.innerHTML = best.map(p => dishCard(p)).join('');
    bindCards(rail);
    const dots = $('#best-dots');
    if (dots) dots.innerHTML = best.map((_, i) => `<button type="button" aria-label="${i + 1}" class="${i === 0 ? 'on' : ''}"></button>`).join('');
    initRail(rail, $('#best-prev'), $('#best-next'), dots);
    $$('button', dots || document.createElement('div')).forEach((d, i) => d.onclick = () => {
      const card = rail.children[i];
      card?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
    });
  }

  // categories
  const cats = $('#cats');
  if (cats) {
    cats.innerHTML = D.categories.map(c => {
      const first = D.items.find(p => p.category === c.id);
      const count = D.items.filter(p => p.category === c.id).length;
      return `<a class="cat-tile reveal" href="menu.html?cat=${c.id}">
        <img src="${esc(first?.image || '')}" alt="" loading="lazy" onerror="this.style.display='none'">
        <div class="ct-label"><strong>${esc(L(c.name))}</strong><span>${count} ${t('itemWord')}</span></div></a>`;
    }).join('');
  }

  // surprise picker
  const sp = $('#surprise-card');
  if (sp) {
    let pick = null;
    const paint = () => {
      pick = D.items[Math.floor(Math.random() * D.items.length)];
      sp.innerHTML = `<div class="sp-card"><img src="${esc(pick.image)}" alt="" onerror="this.remove()">
        <div class="sp-body"><h3>${esc(pname(pick))}</h3><p>${esc(pdesc(pick))}</p>
        <div class="price">${money(pick.priceEGP)}</div></div></div>
        <div class="sp-actions"><button class="btn" type="button" id="sp-add">${t('addToCart')}</button>
        <button class="btn ghost" type="button" id="sp-again">${t('surpriseBtn')}</button></div>`;
      $('#sp-add').onclick = e => addToCart(pick.id, { btn: e.currentTarget });
      $('#sp-again').onclick = spin;
    };
    const spin = () => {
      if (REDUCED) { paint(); return; }
      sp.classList.add('spin');
      let n = 0;
      const iv = setInterval(() => {
        const p = D.items[Math.floor(Math.random() * D.items.length)];
        const img = $('.sp-card img', sp); const h = $('.sp-card h3', sp);
        if (img) img.src = p.image; if (h) h.textContent = pname(p);
        if (++n > 6) { clearInterval(iv); sp.classList.remove('spin'); paint(); }
      }, 80);
    };
    paint();
    $('#surprise-btn')?.addEventListener('click', spin);
  }

  // counters
  const counters = $('#counters');
  if (counters) {
    const avg = (SEED_REVIEWS.reduce((a, r) => a + r.stars, 0) / SEED_REVIEWS.length).toFixed(1);
    counters.innerHTML = `<div class="counter reveal"><strong data-count="${D.items.length}">0</strong><span>${t('counterItems')}</span></div>
      <div class="counter reveal"><strong data-count="${totalAreas}">0</strong><span>${t('counterAreas')}</span></div>
      <div class="counter reveal"><strong data-count="${D.freeDeliveryOverEGP}">0</strong><span>${t('counterFree')}</span></div>
      <div class="counter reveal"><strong data-count="${avg}" data-suffix="">0</strong><span>${t('counterRating')}</span></div>`;
  }

  // testimonial carousel
  const tBox = $('#testimonial');
  if (tBox) {
    let ti = 0;
    const paint = () => {
      const r = SEED_REVIEWS[ti];
      tBox.innerHTML = `<div class="t-stars">${starRow(r.stars)}</div>
        <p class="testimonial-quote">«${esc(L(r.text))}»</p>
        <div class="t-person"><div class="t-avatar">${esc(initials(L(r.name)))}</div>
          <div><strong>${esc(L(r.name))}</strong><div class="tiny muted">${t('demoReview')}</div></div>
          <div class="t-nav"><div class="t-dots">${SEED_REVIEWS.map((_, i) => `<button type="button" data-t="${i}" class="${i === ti ? 'on' : ''}" aria-label="${i + 1}"></button>`).join('')}</div></div></div>`;
      $$('[data-t]', tBox).forEach(b => b.onclick = () => { ti = +b.dataset.t; paint(); });
    };
    paint();
    if (!REDUCED) every(() => { ti = (ti + 1) % SEED_REVIEWS.length; paint(); }, 5200);
  }

  // order again
  const oa = $('#order-again');
  const orders = store.get('orders', []);
  if (oa) {
    const last = orders.filter(o => o && Array.isArray(o.items) && o.items.length).pop();
    if (last) {
      oa.classList.remove('hidden');
      oa.innerHTML = `<div class="panel" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:200px"><div class="tiny muted">${t('orderAgainSub')}</div>
          <h3 style="font-family:var(--serif);font-size:1.3rem;margin:4px 0">${esc(last.code)} · ${money(last.total)}</h3>
          <div class="tiny muted">${t('orderItems', { n: last.items.reduce((a, i) => a + (i.qty || 0), 0) })}</div></div>
        <button class="btn" type="button" id="oa-btn">${t('reorder')}</button></div>`;
      $('#oa-btn').onclick = () => {
        last.items.forEach(i => { if (byId(i.id)) cart[i.id] = (cart[i.id] || 0) + (i.qty || 1); });
        saveCart(); renderCart(); toast(t('reordered'), { icon:'cart', action: t('viewCart'), onAction: openDrawer });
      };
    } else oa.classList.add('hidden');
  }

  observeReveals();
}
