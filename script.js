const FORM_ENDPOINT = '/lead.php';
const API_FALLBACK_ENDPOINT = '/api/lead';

const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const header = document.querySelector('.header');
const modal = document.getElementById('modal');

burger?.addEventListener('click', () => nav?.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav?.classList.remove('open')));

function setHeader(){ header?.classList.toggle('fixed', window.scrollY > 30); }
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });

document.querySelectorAll('.open-modal').forEach(btn => btn.addEventListener('click', (e) => {
  e.preventDefault?.();
  modal?.classList.add('show');
}));
document.getElementById('close')?.addEventListener('click', () => modal?.classList.remove('show'));
modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal?.classList.remove('show'); });

function maskPhone(input){
  input.addEventListener('input', () => {
    let d = input.value.replace(/\D/g, '');
    if (d.startsWith('8')) d = '7' + d.slice(1);
    if (!d.startsWith('7')) d = '7' + d;
    d = d.slice(0, 11);
    let s = '+7';
    if (d.length > 1) s += ' (' + d.slice(1, 4);
    if (d.length >= 4) s += ')';
    if (d.length > 4) s += ' ' + d.slice(4, 7);
    if (d.length > 7) s += '-' + d.slice(7, 9);
    if (d.length > 9) s += '-' + d.slice(9, 11);
    input.value = s;
  });
}
document.querySelectorAll('input[type="tel"]').forEach(maskPhone);

function setMessage(form, type, text){
  const msg = form.querySelector('.form-message');
  if (!msg) return;
  msg.className = 'form-message ' + type;
  msg.textContent = text;
}

async function postJSON(url, payload){
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
}

async function sendLead(payload){
  try {
    const res = await postJSON(FORM_ENDPOINT, payload);
    if (res.ok) return res;
  } catch (_) {}
  return postJSON(API_FALLBACK_ENDPOINT, payload);
}

document.querySelectorAll('.lead-form').forEach(form => form.addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(form);
  const phone = (fd.get('phone') || '').toString().trim();
  const service = (fd.get('service') || 'Не указано').toString();
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 11) { setMessage(form, 'error', 'Введите корректный номер телефона.'); return; }

  const btn = form.querySelector('button[type="submit"]');
  const oldText = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Отправка...';
  try {
    const res = await sendLead({ phone, service, source: 'margo-site', page: location.href, createdAt: new Date().toISOString() });
    if (!res.ok) throw new Error('lead_error');
    setMessage(form, 'success', 'Спасибо! Заявка отправлена в Telegram. Мы скоро свяжемся с вами.');
    form.reset();
    setTimeout(() => modal?.classList.remove('show'), 1200);
  } catch (err) {
    setMessage(form, 'error', 'Не удалось отправить автоматически. Напишите в WhatsApp или позвоните: +7 (918) 555-55-55.');
  } finally {
    btn.disabled = false;
    btn.textContent = oldText;
  }
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.stats-panel,.offer-strip,.work-card,.review-card,.about,.trust,.materials,.steps,.contact-strip').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
