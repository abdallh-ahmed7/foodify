/* Foodify v2 — reviews */

let reviewFilter = 0;
let reviewSort = 'newest';
let reviewStars = 5;

function allReviews() {
  const seeded = SEED_REVIEWS.map((r, i) => ({ id: 'seed-' + i, ...r, at: Date.now() - r.days * 86400000 }));
  const mine = store.get('reviews', []).map((r, i) => ({ id: 'mine-' + i, ...r, at: r.at || Date.now() }));
  return [...mine, ...seeded];
}

function reviewDate(at) {
  const diff = Math.floor((Date.now() - at) / 86400000);
  if (diff <= 0) return t('todayLabel');
  if (diff === 1) return t('yesterdayLabel');
  return new Date(at).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day:'numeric', month:'short', year:'numeric' });
}

function renderRatingPanel() {
  const box = $('#rating-panel'); if (!box) return;
  const list = allReviews();
  const avg = list.length ? list.reduce((a, r) => a + r.stars, 0) / list.length : 0;
  const dist = [5, 4, 3, 2, 1].map(s => ({ s, n: list.filter(r => r.stars === s).length }));
  box.innerHTML = `<div class="rating-big"><strong>${avg.toFixed(1)}</strong><span>${t('basedOn', { n: list.length })}</span></div>
    <div class="rating-stars">${starRow(Math.round(avg))}</div>
    <div class="dist">${dist.map(d => `<div class="dist-row"><span class="dr-label">${d.s} ${STAR(1)}</span>
      <span class="dr-track"><span class="dr-fill" style="width:${list.length ? (d.n / list.length) * 100 : 0}%"></span></span>
      <span class="dr-count">${d.n}</span></div>`).join('')}</div>
    <button class="btn" type="button" id="jump-review">${t('writeReview')}</button>`;
  $('#jump-review').onclick = () => {
    $('#review-form')?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
    $('#r-text')?.focus({ preventScroll: true });
  };
}

function renderReviewList() {
  const box = $('#reviews-list'); if (!box) return;
  let list = allReviews();
  if (reviewFilter) list = list.filter(r => r.stars === reviewFilter);
  if (reviewSort === 'newest') list.sort((a, b) => b.at - a.at);
  if (reviewSort === 'highest') list.sort((a, b) => b.stars - a.stars || b.at - a.at);
  if (reviewSort === 'lowest') list.sort((a, b) => a.stars - b.stars || b.at - a.at);

  const helpful = store.get('helpful', {});
  box.innerHTML = list.length ? list.map((r, i) => `<article class="review-card" style="animation-delay:${Math.min(i, 8) * 40}ms">
      <div class="review-head"><div class="review-avatar">${esc(initials(L(r.name)))}</div>
        <div><div class="review-name">${esc(L(r.name))}${String(r.id).startsWith('seed-') ? ` <span class="tiny muted">· ${t('demoReview')}</span>` : ''}</div><div class="review-date">${reviewDate(r.at)}</div></div>
        <div class="review-stars">${starRow(r.stars)}</div></div>
      <p class="review-text">${esc(L(r.text))}</p>
      <div class="review-foot"><button class="helpful-btn ${helpful[r.id] ? 'on' : ''}" type="button" data-helpful="${r.id}">
        ${icon('thumb')} ${t('helpful')} <b>${helpful[r.id] ? 1 : 0}</b></button></div>
    </article>`).join('')
    : `<p class="reviews-empty">${t('noReviews')}</p>`;

  $$('[data-helpful]', box).forEach(b => b.onclick = () => {
    const map = store.get('helpful', {});
    const id = b.dataset.helpful;
    if (map[id]) { delete map[id]; b.classList.remove('on'); } else { map[id] = 1; b.classList.add('on'); toast(t('helpfulThanks'), { icon:'check' }); }
    store.set('helpful', map);
    b.querySelector('b').textContent = map[id] ? 1 : 0;
  });
}

function paintStarsInput(hover) {
  const val = hover || reviewStars;
  $$('#star-input button').forEach((b, i) => b.classList.toggle('on', i < val));
  const lab = $('#star-label');
  if (lab) lab.textContent = t('rate' + val);
}

function initReviews() {
  renderRatingPanel();
  renderReviewList();

  const filters = $('#review-filters');
  if (filters) {
    const opts = [[0, t('filterAll')], [5, `5 ${STAR(1)}`], [4, `4 ${STAR(1)}`], [3, `3 ${STAR(1)}`], [2, `2 ${STAR(1)}`], [1, `1 ${STAR(1)}`]];
    filters.innerHTML = opts.map(([v, label]) => `<button class="pill ${reviewFilter === v ? 'active' : ''}" type="button" data-rf="${v}">${label}</button>`).join('');
    $$('[data-rf]', filters).forEach(b => b.onclick = () => { reviewFilter = +b.dataset.rf; initReviews(); });
  }
  const sort = $('#review-sort');
  if (sort) {
    sort.value = reviewSort;
    sort.onchange = () => { reviewSort = sort.value; renderReviewList(); };
  }

  const stars = $('#star-input');
  if (stars) {
    stars.innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" class="${n <= reviewStars ? 'on' : ''}" aria-label="${t('starAria', { n }) || n}">${STAR(0)}</button>`).join('');
    $$('[data-star]', stars).forEach((b, i) => {
      b.onmouseenter = () => paintStarsInput(i + 1);
      b.onmouseleave = () => paintStarsInput();
      b.onclick = () => { reviewStars = i + 1; paintStarsInput(); };
    });
    paintStarsInput();
  }

  const text = $('#r-text'), counter = $('#char-count');
  text?.addEventListener('input', () => { if (counter) counter.textContent = `${text.value.length} / 400`; });

  const form = $('#review-form');
  if (form) {
    form.onsubmit = e => {
      e.preventDefault();
      const name = $('#r-name').value.trim(), body = $('#r-text').value.trim();
      const err = $('#review-error');
      if (name.length < 2 || body.length < 4) { err.textContent = t('errReview'); err.style.display = 'block'; return; }
      err.style.display = 'none';
      store.set('reviews', [...store.get('reviews', []), { name, text: body, stars: reviewStars, at: Date.now() }]);
      form.reset(); reviewStars = 5; paintStarsInput();
      if (counter) counter.textContent = '0 / 400';
      renderRatingPanel(); renderReviewList();
      toast(t('reviewAdded'), { icon:'check' });
      $('#reviews-list')?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    };
  }
  observeReveals();
}
