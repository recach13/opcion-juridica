/* ══════════════════════════════════════════════════════════
   OPCIÓN JURÍDICA — WhatsApp y formulario
   Sin librerías: el único movimiento de la página es el sello (CSS).
   ══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var WHATSAPP = '526271118692'; // (627) 111 8692 con lada de país

  function waUrl(texto) {
    return 'https://wa.me/' + WHATSAPP + (texto ? '?text=' + encodeURIComponent(texto) : '');
  }

  /* ─────────── 1. Enlaces de WhatsApp ───────────
     data-wa="mensaje" abre el chat con ese mensaje ya escrito */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var texto = a.getAttribute('data-wa');
    a.href = waUrl(texto ? 'Hola, ' + texto.charAt(0).toLowerCase() + texto.slice(1) + ' ¿Me pueden orientar?' : '');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ─────────── 2. Formulario ─────────── */
  var form = document.getElementById('form');
  var msg = document.getElementById('formMsg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var faltan = [];
      ['nombre', 'telefono', 'mensaje'].forEach(function (n) {
        var campo = form.elements[n];
        var vacio = !campo.value.trim();
        campo.setAttribute('aria-invalid', vacio ? 'true' : 'false');
        if (vacio) faltan.push(campo);
      });

      msg.classList.remove('is-error');
      if (faltan.length) {
        msg.textContent = 'Falta tu nombre, tu teléfono o la descripción del caso.';
        msg.classList.add('is-error');
        faltan[0].focus();
        return;
      }
      if (!form.elements.aviso.checked) {
        msg.textContent = 'Para enviar, acepta el Aviso de Privacidad.';
        msg.classList.add('is-error');
        form.elements.aviso.focus();
        return;
      }

      var d = new FormData(form);
      var cuerpo = 'Hola, me gustaría agendar una consulta.\n\n' +
        'Nombre: ' + d.get('nombre').toString().trim() +
        '\nTeléfono: ' + d.get('telefono').toString().trim() +
        '\nMateria: ' + (d.get('materia') || 'No estoy seguro') +
        '\nCaso: ' + d.get('mensaje').toString().trim();

      window.open(waUrl(cuerpo), '_blank', 'noopener');
      msg.textContent = 'Abrimos WhatsApp con tu mensaje. Solo falta que lo envíes desde ahí.';
    });
  }

  /* ─────────── Portada: las letras se separan; capítulos con parallax ─────────── */
  var sinMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.hero');
  if (hero && !sinMov) {
    var disp = [[-60,-90,-6],[40,-130,5],[-30,-160,-4],[70,-110,7],[-50,-140,-5],[30,-100,4],
                [-40,120,5],[60,160,-6],[-20,130,4],[50,180,-5],[-70,140,6],[30,170,-4],[-50,150,5],[60,120,-6]];
    hero.querySelectorAll('.g').forEach(function (g, i) {
      var d = disp[i % disp.length];
      g.style.setProperty('--dx', d[0] * 1.6);
      g.style.setProperty('--dy', d[1] * 1.6);
      g.style.setProperty('--r', d[2] * 2);
    });
  }
  var px = [].slice.call(document.querySelectorAll('[data-px]'));
  var sl = [].slice.call(document.querySelectorAll('[data-slide], .doc h2, .rep h2, .valores__titulo'));
  var queda = false;
  function marco() {
    queda = false;
    var vh = window.innerHeight;
    if (hero) {
      var p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)));
      hero.style.setProperty('--p', p.toFixed(4));
    }
    px.forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var v = (r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-px'));
      el.style.transform = 'translate3d(0,' + v.toFixed(1) + 'px,0)';
    });
    sl.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var t = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      var dir = 1;
      el.style.transform = 'translate3d(' + ((1 - t) * dir * 9).toFixed(2) + 'vw,0,0)';
      el.style.opacity = (0.15 + 0.85 * t).toFixed(3);
    });
  }
  if (!sinMov) {
    window.addEventListener('scroll', function () { if (!queda) { queda = true; requestAnimationFrame(marco); } }, { passive: true });
    window.addEventListener('resize', marco);
    marco();
  }

  /* ─────────── Aparición al hacer scroll ─────────── */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js');
    var objetivos = document.querySelectorAll('.intro, .casos li, .materia .servicios, .materia__cab p, .pasos li, .declaraciones > div, .valores > div, .petitorios li, .faq details, .rep__cuerpo > :not(h2), .caminos > div');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    objetivos.forEach(function (el, i) {
      el.classList.add('rev');
      el.style.transitionDelay = ((i % 4) * 70) + 'ms';
      io.observe(el);
    });
  }

  /* ─────────── Aviso de Privacidad: se abre al llegar con el enlace ─────────── */
  function abrirAviso() {
    var a = document.getElementById('aviso');
    if (a && location.hash === '#aviso') { a.open = true; a.scrollIntoView(); }
  }
  window.addEventListener('hashchange', abrirAviso);
  abrirAviso();

  /* ─────────── 3. Año ─────────── */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
