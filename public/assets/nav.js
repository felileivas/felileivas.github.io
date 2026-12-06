// Navbar: sombra al hacer scroll y resalte de la sección visible (scrollspy). Sin estilos inline.
const nav = document.querySelector('.navbar');
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 24);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

const links = new Map([...document.querySelectorAll('[data-spy]')].map((a) => [a.dataset.spy, a]));
const targets = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
if (targets.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.remove('is-active'));
        links.get(e.target.id)?.classList.add('is-active');
      } else {
        links.get(e.target.id)?.classList.remove('is-active');
      }
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  targets.forEach((t) => io.observe(t));
}

// Respaldo del menú móvil: Safari anterior a 17 no soporta el atributo popover.
const menu = document.getElementById('menu-principal');
const toggle = document.querySelector('.nav-toggle');
if (menu && toggle && !('popover' in HTMLElement.prototype)) {
  menu.removeAttribute('popover');
  toggle.removeAttribute('popovertarget');
  toggle.setAttribute('aria-controls', 'menu-principal');
  toggle.setAttribute('aria-expanded', 'false');
  const setOpen = (open) => { menu.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', String(open)); };
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}
