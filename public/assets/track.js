// Eventos personalizados de Microsoft Clarity. Sin datos personales: solo nombres de evento y etiquetas.
// Nunca se envía lo que el visitante escribe en el formulario de brief.
(function () {
  var script = document.currentScript;
  var pageType = (script && script.dataset.pageType) || 'other';

  function clarity() {
    if (typeof window.clarity === 'function') window.clarity.apply(window, arguments);
  }
  function track(name, tags) {
    clarity('event', name);
    if (tags) for (var k in tags) clarity('set', k, tags[k]);
  }

  clarity('set', 'page_type', pageType);

  // Zona de la página donde ocurre el clic.
  var zones = ['hero', 'services', 'cases', 'stats', 'method', 'philosophy', 'testimonials', 'tech-stack', 'brief-section', 'cta', 'navbar', 'footer', 'about-content'];
  function locationOf(el) {
    for (var i = 0; i < zones.length; i++) {
      if (el.closest('.' + zones[i] + ', ' + zones[i])) return zones[i];
    }
    return 'other';
  }

  function eventFor(a) {
    var href = a.getAttribute('href') || '';
    if (a.hasAttribute('data-mail')) return 'brief_send_email_click';
    if (href === '#brief') return 'brief_cta_click';
    if (href.indexOf('mailto:') === 0) return 'contact_email_click';
    if (href.indexOf('github.com') !== -1) return 'github_click';
    if (href.indexOf('linkedin.com') !== -1) return 'linkedin_click';
    if (href.indexOf('#servicios') !== -1) return 'explore_services_click';
    if (href === '/blog' || href === '/blog/') return 'blog_nav_click';
    if (href.indexOf('/blog/') === 0) return 'blog_post_click';
    if (href === '/about' || href === '/about/') return 'about_nav_click';
    return null;
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    var a = t.closest('a[href]');
    if (a) {
      var name = eventFor(a);
      if (name) track(name, { click_location: locationOf(a) });
    }
    if (t.closest('[data-copy]')) track('brief_copy_click');
    if (t.closest('[data-next]')) track('brief_next_step');
  });

  // Formulario de brief: inicio y brief generado.
  var form = document.querySelector('[data-intake]');
  if (form) {
    var started = false;
    form.addEventListener('focusin', function () {
      if (started) return;
      started = true;
      track('brief_started');
    });
    var brief = document.querySelector('.intake-box .brief');
    if (brief && 'MutationObserver' in window) {
      var mo = new MutationObserver(function () {
        if (brief.hidden) return;
        track('brief_generated');
        // Solo los tipos de necesidad marcados (opciones fijas), no texto libre.
        var needs = Array.prototype.map.call(form.querySelectorAll('input[name="need"]:checked'), function (i) { return i.value; });
        if (needs.length) clarity('set', 'brief_needs', needs);
      });
      mo.observe(brief, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  // Profundidad de scroll: 25, 50, 75 y 100 %.
  var marks = [25, 50, 75, 100];
  var fired = {};
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    var pct = ((window.scrollY || doc.scrollTop) / max) * 100;
    marks.forEach(function (m) {
      if (pct >= m - 1 && !fired[m]) {
        fired[m] = true;
        track('scroll_' + m, { scroll_page: pageType });
      }
    });
    if (fired[100]) window.removeEventListener('scroll', onScroll);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Secciones vistas (solo si existen en la página).
  if ('IntersectionObserver' in window) {
    var sections = {
      services: 'view_services',
      cases: 'view_cases',
      stats: 'view_stats',
      method: 'view_method',
      'tech-stack': 'view_tech_stack',
      'brief-section': 'view_brief_form',
      cta: 'view_final_cta',
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        track(sections[entry.target.getAttribute('data-track-section')]);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    Object.keys(sections).forEach(function (cls) {
      var el = document.querySelector('section.' + cls);
      if (el) {
        el.setAttribute('data-track-section', cls);
        io.observe(el);
      }
    });
  }

  // Lectura de un artículo: 30 s en la página con la pestaña visible.
  if (pageType === 'blog_post') {
    var seconds = 0;
    var timer = setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      seconds += 1;
      if (seconds === 30) {
        track('blog_read_30s');
        clearInterval(timer);
      }
    }, 1000);
  }
})();
