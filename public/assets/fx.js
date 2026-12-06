// Efectos de la portada: spotlight que sigue al cursor y contadores animados.
// Solo escribe variables CSS (compatible con el CSP) y respeta prefers-reduced-motion.
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (motionOK && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.services-grid .glass-card, .tech-grid .glass-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
  const hero = document.querySelector('.hero');
  hero?.addEventListener('pointermove', (e) => {
    hero.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
  });
}

// Años de experiencia: se recalculan con la fecha actual del visitante.
const now = new Date().getFullYear();
document.querySelectorAll('[data-years]').forEach((el) => {
  const y = now - Number(el.dataset.years);
  if ('count' in el.dataset) el.dataset.count = y; else el.textContent = y;
});

const counters = document.querySelectorAll('[data-count]');
if (motionOK && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      io.unobserve(en.target);
      const el = en.target;
      const end = Number(el.dataset.count);
      const pre = el.dataset.prefix || '';
      const suf = el.dataset.suffix || '';
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min((t - t0) / 1200, 1);
        el.textContent = pre + Math.round(end * (1 - Math.pow(1 - k, 3))) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  counters.forEach((el) => io.observe(el));
}
