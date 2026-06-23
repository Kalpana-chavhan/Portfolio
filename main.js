
(function ()
 {
  const saved = localStorage.getItem('kp-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();

function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const lbl = document.getElementById('theme-label');
  if (!btn) return;
  const update = () => {
    const d = document.documentElement.getAttribute('data-theme') === 'dark';
    icon.textContent = d ? '' : '';
    lbl.textContent = d ? 'Light' : 'Dark';
  };
  update();
  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('kp-theme', next);
    update();
  });
}

function initHamburger() {
  const hb = document.getElementById('hamburger');
  const mob = document.getElementById('mob-nav');
  if (!hb || !mob) return;
  hb.addEventListener('click', () => mob.classList.toggle('open'));
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));
}

function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mob-nav a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === page) a.classList.add('active');
  });
}

function initReveal() {
  const els = document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

function initBackTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

function staggerChildren(selector, delayStep = 80) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.transitionDelay = (i * delayStep) + 'ms';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHamburger();
  setActiveNav();
  initReveal();
  initBackTop();
  initCursorGlow();
});
