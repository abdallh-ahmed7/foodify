/* Foodify v2 — boot */

function initPage() {
  const page = document.body.dataset.page;
  const fns = { home: initHome, menu: initMenu, checkout: initCheckout, booking: initBooking, reviews: initReviews, contact: initContact };
  fns[page]?.();
}

function restoreValues(saved) {
  Object.entries(saved).forEach(([id, v]) => {
    const el = document.getElementById(id);
    if (!el || el.type === 'file') return;
    if (el.type === 'checkbox') el.checked = !!v;
    else if (v !== '' && v != null) el.value = v;
    const ev = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
    el.dispatchEvent(new Event(ev, { bubbles: true }));
  });
}

function boot(opts = {}) {
  runCleanups();
  applyLang();
  shell();
  initPage();
  fxPage();
  observeReveals();
  if (opts.restore) restoreValues(opts.restore);
  if (opts.keepScroll) window.scrollTo(0, opts.keepScroll);
}

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('entering');
  setTimeout(() => document.body.classList.remove('entering'), 520);
  try { boot(); } catch (err) {
    console.error(err);
    const main = $('main');
    if (main) main.insertAdjacentHTML('afterbegin', `<p class="error">Something went wrong loading this page. Reload to try again.</p>`);
  }
});


