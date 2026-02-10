document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('navbar');
  const fab = document.getElementById('fab');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    if (fab) fab.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  const toggle = document.getElementById('ham');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
    document.querySelectorAll('.menu a').forEach(l =>
      l.addEventListener('click', () => menu.classList.remove('open'))
    );
  }

  const animEls = document.querySelectorAll('.anim');
  if (animEls.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    animEls.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 0.06, 0.35)}s`;
      obs.observe(el);
    });
  }

  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<span>Sending...</span>';
      btn.disabled = true;
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.innerHTML = '<span>✓ Request Sent!</span>';
        btn.style.background = '#059669';
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.disabled = false;
          btn.style.opacity = '1';
          btn.style.background = '';
          form.reset();
        }, 2500);
      }, 1200);
    });
  }

  document.querySelectorAll('.gi').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const lb = document.createElement('div');
      lb.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.92);display:flex;align-items:center;justify-content:center;cursor:pointer;animation:fadeU 0.3s ease-out;';
      const clone = document.createElement('img');
      clone.src = img.src;
      clone.style.cssText = 'max-width:90vw;max-height:85vh;border-radius:6px;box-shadow:0 8px 60px rgba(0,0,0,0.6);';
      lb.appendChild(clone);
      lb.addEventListener('click', () => lb.remove());
      document.body.appendChild(lb);
    });
  });
});
