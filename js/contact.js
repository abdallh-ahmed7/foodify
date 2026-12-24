/* Foodify v2 — contact */

function copyText(text, btn) {
  const done = () => {
    toast(t('toastCopied'), { icon:'check' });
    if (btn) { const old = btn.textContent; btn.textContent = t('copied'); setTimeout(() => { btn.textContent = old; }, 1400); }
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallback());
  } else fallback();
  function fallback() {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch {}
    ta.remove();
  }
}

function renderContactInfo() {
  const box = $('#contact-cards'); if (!box) return;
  const phone = '+' + D.whatsappNumber;
  box.innerHTML = `
    <div class="contact-card"><div class="cc-ico">${icon('phone')}</div>
      <div><div class="cc-label">${t('callUs')}</div>
        <button class="cc-val" type="button" id="copy-phone" dir="ltr">${phone}<span class="copy-mini">${t('copy')}</span></button></div></div>
    <div class="contact-card"><div class="cc-ico">${icon('whatsapp')}</div>
      <div><div class="cc-label">${t('whatsapp')}</div>
        <a class="cc-val" href="https://wa.me/${D.whatsappNumber}" target="_blank" rel="noopener" dir="ltr">${phone}</a></div></div>
    <div class="contact-card"><div class="cc-ico">${icon('clock')}</div>
      <div><div class="cc-label">${t('hours')}</div><div class="cc-val">${t('footerHoursValue')}</div>
        <span class="open-status ${isOpenNow() ? '' : 'closed'}"><span class="dot"></span>${isOpenNow() ? t('openNow') : t('closedNow')}</span></div></div>
    <div class="contact-card"><div class="cc-ico">${icon('pin')}</div>
      <div><div class="cc-label">${t('addressCard')}</div><div class="cc-val">${t('addressValue')}</div></div></div>`;
  $('#copy-phone').onclick = e => copyText(phone, e.currentTarget);
}

function renderFaq() {
  const box = $('#faq-list'); if (!box) return;
  box.innerHTML = [1, 2, 3, 4, 5].map(n => `<div class="faq-item">
    <button class="faq-q" type="button" aria-expanded="false">${t('faq' + n + 'q')}${icon('plus')}</button>
    <div class="faq-a"><p>${t('faq' + n + 'a')}</p></div></div>`).join('');
  $$('.faq-item', box).forEach(item => {
    const q = $('.faq-q', item), a = $('.faq-a', item);
    q.onclick = () => {
      const open = item.classList.contains('open');
      $$('.faq-item', box).forEach(other => {
        other.classList.remove('open');
        $('.faq-q', other).setAttribute('aria-expanded', 'false');
        $('.faq-a', other).style.maxHeight = '';
      });
      if (!open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); a.style.maxHeight = a.scrollHeight + 'px'; }
    };
  });
}

function initContact() {
  renderContactInfo();
  renderFaq();

  const chips = $('#subject-chips');
  let subject = 'subjectGeneral';
  if (chips) {
    chips.innerHTML = ['subjectGeneral', 'subjectComplaint', 'subjectSuggestion', 'subjectCatering']
      .map((k, i) => `<button class="pill ${i === 0 ? 'active' : ''}" type="button" data-subject="${k}">${t(k)}</button>`).join('');
    $$('[data-subject]', chips).forEach(b => b.onclick = () => {
      subject = b.dataset.subject;
      $$('[data-subject]', chips).forEach(x => x.classList.toggle('active', x === b));
    });
  }

  const msg = $('#c-msg'), counter = $('#c-count');
  msg?.addEventListener('input', () => { if (counter) counter.textContent = `${msg.value.length} / 600`; });

  const form = $('#contact-form');
  if (form) {
    form.onsubmit = e => {
      e.preventDefault();
      const name = $('#c-name').value.trim();
      const email = $('#c-email').value.trim();
      const body = $('#c-msg').value.trim();
      const err = $('#contact-error');
      err.style.display = 'none';
      const fail = m => { err.textContent = m; err.style.display = 'block'; };
      if (name.length < 2) return fail(t('errName'));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(t('errEmail'));
      if (body.length < 5) return fail(t('errMessage'));
      const waText = `${t(subject)}\n${name} (${email})\n${body}`;
      $('#contact-done').innerHTML = `<div class="contact-done"><div class="confirm-top">
        <div class="confirm-check">${icon('whatsapp')}</div>
        <div><h2 style="margin-bottom:2px">${t('contactDoneTitle')}</h2>
        <div class="tiny muted">${t('responseTime')}</div></div></div>
        <p>${t('contactDoneText', { name: esc(name), email: esc(email) })}</p>
        <div class="order-actions"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${D.whatsappNumber}?text=${encodeURIComponent(waText)}">${icon('whatsapp')}${t('contactWa')}</a></div></div>`;
      form.reset(); if (counter) counter.textContent = '0 / 600';
      $('#contact-done').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
    };
  }
  observeReveals();
}
