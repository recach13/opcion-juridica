/* ══════════════════════════════════════════════════════════
   OPCIÓN JURÍDICA — Motor narrativo
   GSAP + ScrollTrigger + Lenis (con respaldo nativo)
   ══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var HAS_GSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHATSAPP = '52TELEFONO'; // <-- número real, ej. '526271234567'

  if (HAS_GSAP) {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap-on'); // manda GSAP, fuera transiciones CSS
  }

  /* ─────────── 1. Partir texto en palabras ─────────── */
  function splitWords(el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="w"><i>' + w + '</i></span>'; }).join(' ');
    return el.querySelectorAll('.w i');
  }
  var splits = [];
  document.querySelectorAll('[data-anim="split"]').forEach(function (el) {
    splits.push({ el: el, words: splitWords(el) });
  });

  /* ─────────── 2. Scroll suave ───────────
     lerp (interpolación por frame) en vez de duration: se siente ligero
     y responde de inmediato a la rueda. duration + inercia larga = pesado. */
  var lenis = null;
  if (typeof window.Lenis !== 'undefined' && !REDUCED) {
    lenis = new Lenis({
      lerp: 0.085,          // más alto = más directo, más bajo = más deslizante
      wheelMultiplier: 1.1,
      smoothWheel: true,
      syncTouch: true,      // móvil con la misma suavidad y los mismos anclajes que PC
      syncTouchLerp: 0.09,
      touchMultiplier: 1.4,
      // IMPORTANTE: con syncTouch, Lenis captura el táctil de toda la página.
      // La barra y el menú quedan fuera para que sus toques sí registren.
      prevent: function (node) {
        return !!(node.closest && node.closest('.nav, .overlay, .wa'));
      }
    });
    if (HAS_GSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })();
    }
  }
  function goTo(sel) {
    if (lenis) lenis.scrollTo(sel, { duration: 1.1 });
    else document.querySelector(sel).scrollIntoView({ behavior: 'smooth' });
  }
  /* Los enlaces del menú se manejan aparte (hay que cerrarlo y reanudar
     Lenis ANTES de desplazar, o el scrollTo se pierde). */
  document.querySelectorAll('a[href^="#"]:not(.overlay a)').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); goTo(id); }
    });
  });

  /* ─────────── 3. Cortina de entrada ─────────── */
  var curtain = document.getElementById('curtain');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (curtain) curtain.classList.add('is-off');
      document.body.classList.add('is-loaded');
      if (HAS_GSAP) ScrollTrigger.refresh();
    }, REDUCED ? 0 : 1300);
  });

  /* ══════════════ 4. NARRATIVA CON GSAP ══════════════ */
  if (HAS_GSAP && !REDUCED) {

    /* Palabras que suben una a una */
    splits.forEach(function (s) {
      gsap.to(s.words, {
        yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.032,
        scrollTrigger: { trigger: s.el, start: 'top 82%' }
      });
    });

    /* Bloques fade / up */
    document.querySelectorAll('[data-anim="fade"],[data-anim="up"]').forEach(function (el) {
      gsap.set(el, { opacity: 0, y: el.dataset.anim === 'up' ? 34 : 0 });
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1.05, ease: 'expo.out',
        delay: parseFloat(el.dataset.d || 0),
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    /* Filas en cascada */
    document.querySelectorAll('.items, .quality__list').forEach(function (list) {
      var rows = list.children;
      gsap.set(rows, { opacity: 0, y: 26 });
      gsap.to(rows, {
        opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05,
        scrollTrigger: { trigger: list, start: 'top 82%' }
      });
    });

    /* Contadores */
    document.querySelectorAll('.num').forEach(function (el) {
      var o = { v: 0 }, to = parseInt(el.dataset.to, 10);
      gsap.to(o, {
        v: to, duration: 1.5, ease: 'power2.out',
        onUpdate: function () { el.textContent = Math.round(o.v); },
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    /* Parallax de la apertura */
    gsap.to('.hero__in', {
      yPercent: -16, opacity: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    /* ── LA IMAGEN SE APODERA DE LA PANTALLA ──
       Se anima transform:scale (la GPU lo compone solo). Antes se animaban
       width/height, lo que obligaba al navegador a recalcular el layout en
       cada frame: esa era la causa del scroll trabado. */
    document.querySelectorAll('.focus').forEach(function (sec) {
      var quote = sec.querySelector('.focus__quote');
      var words = quote ? splitWords(quote) : [];
      var narrow = window.innerWidth < 820;
      var from = narrow ? 0.55 : 0.4;   // en pantalla angosta arranca más grande
      var played = false;

      // La frase entra palabra por palabra cuando la imagen ya llenó la pantalla.
      // Misma coreografía en los dos momentos: Filosofía y Quién te representa.
      var tl = gsap.timeline({ paused: true }).to(words, {
        yPercent: 0, opacity: 1, duration: 1.05, ease: 'expo.out', stagger: 0.045
      });

      ScrollTrigger.create({
        trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: function (self) {
          var p = gsap.utils.clamp(0, 1, self.progress / 0.5);
          var t = gsap.utils.clamp(0, 1, (self.progress - 0.48) / 0.2);
          sec.style.setProperty('--s', (from + (1 - from) * p).toFixed(4));
          sec.style.setProperty('--t', t.toFixed(4));

          if (t > 0.04 && !played) { played = true; tl.play(); }
          if (t === 0 && played) { played = false; tl.reverse(); }
        }
      });
    });

    /* ── V · QUIÉN TE REPRESENTA ──
       El retrato se descubre con una cortina de abajo hacia arriba
       mientras la foto se desacerca; el nombre sube línea por línea. */
    var repImg = document.getElementById('repImg');
    if (repImg) {
      gsap.timeline({ scrollTrigger: { trigger: repImg, start: 'top 78%' } })
        .to(repImg, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out' })
        .to(repImg.querySelector('img'), { scale: 1, duration: 2, ease: 'expo.out' }, 0);

      /* Parallax suave del retrato mientras está anclado */
      if (window.innerWidth > 820) {
        gsap.to(repImg.querySelector('img'), {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: '.rep', start: 'top top', end: 'bottom bottom', scrub: true }
        });
      }
    }

    var repName = document.querySelector('.rep__name');
    if (repName) {
      gsap.to(repName.querySelectorAll('.ln2 i'), {
        yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: repName, start: 'top 85%' }
      });
    }

    /* ── SERVICIOS: panel fijo que cambia ── */
    var areaEl = document.getElementById('svcArea');
    var descEl = document.getElementById('svcDesc');
    var numEl = document.getElementById('svcNum');
    var dots = document.querySelectorAll('#svcDots li');
    var current = -1;

    function setArea(i, el) {
      if (i === current) return;
      current = i;
      areaEl.classList.add('is-swap'); descEl.classList.add('is-swap');
      setTimeout(function () {
        areaEl.textContent = el.dataset.area;
        descEl.textContent = el.dataset.desc;
        numEl.textContent = ('0' + (i + 1)).slice(-2);
        areaEl.classList.remove('is-swap'); descEl.classList.remove('is-swap');
      }, 220);
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    }
    document.querySelectorAll('.area').forEach(function (el) {
      var i = parseInt(el.dataset.i, 10);
      ScrollTrigger.create({
        trigger: el, start: 'top 42%', end: 'bottom 42%',
        onEnter: function () { setArea(i, el); },
        onEnterBack: function () { setArea(i, el); }
      });
    });

    /* ── IV · VALORES: recorrido horizontal ──
       La sección se ancla y las tarjetas se desplazan de lado
       mientras sigues bajando con la rueda. */
    var track = document.getElementById('valsTrack');
    var pin = document.getElementById('valsPin');
    var valsBar = document.getElementById('valsBar');

    /* Se ancla también en móvil (misma mecánica que en PC).
       Solo se desactiva si la pantalla es demasiado baja para anclar. */
    if (track && pin && window.innerHeight > 460) {
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      gsap.to(track, {
        x: function () { return -dist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: '.vals',
          start: 'top top',
          end: function () { return '+=' + dist(); },
          pin: pin,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            valsBar.style.width = (8 + self.progress * 92).toFixed(1) + '%';
          }
        }
      });
    } else if (track) {
      /* Pantalla muy baja: deslizamiento lateral con el dedo, sin anclar */
      track.style.overflowX = 'auto';
      track.style.scrollSnapType = 'x mandatory';
      Array.prototype.forEach.call(track.children, function (c) { c.style.scrollSnapAlign = 'start'; });
    }

    /* Al girar el teléfono cambian medidas y anclajes: hay que recalcular */
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { ScrollTrigger.refresh(); }, 220);
    });

    /* ── DOS CAMINOS: la línea se traza y las columnas entran opuestas ── */
    var duoLine = document.getElementById('duoLine');
    if (duoLine) {
      gsap.to(duoLine, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.duo__split', start: 'top 88%', end: 'bottom 62%', scrub: true }
      });
      var cols = document.querySelectorAll('.duo__cols article');
      cols.forEach(function (c, i) {
        gsap.from(c, {
          x: i === 0 ? -50 : 50, opacity: 0, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: '.duo__cols', start: 'top 78%' }
        });
      });
    }

    /* ── LA PROMESA: la línea se escribe conforme lees ── */
    var qList = document.querySelector('.quality__list');
    if (qList) {
      ScrollTrigger.create({
        trigger: qList, start: 'top 76%', end: 'bottom 72%', scrub: true,
        onUpdate: function (self) { qList.style.setProperty('--q', self.progress.toFixed(3)); }
      });
    }

    /* ── GUÍA DE CAPÍTULOS ── */
    var rail = document.getElementById('rail');
    var railLinks = rail ? rail.querySelectorAll('a') : [];
    if (rail) {
      /* Aparece al salir de la portada */
      ScrollTrigger.create({
        trigger: '.hero', start: 'bottom 60%',
        onEnter: function () { rail.classList.add('is-on'); },
        onLeaveBack: function () { rail.classList.remove('is-on'); }
      });
      /* Marca el capítulo en curso */
      railLinks.forEach(function (a) {
        var sec = document.getElementById(a.dataset.rail);
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec, start: 'top 55%', end: 'bottom 45%',
          onToggle: function (self) {
            if (!self.isActive) return;
            railLinks.forEach(function (x) { x.classList.toggle('is-here', x === a); });
          }
        });
      });
    }

    /* Barra de progreso general */
    var bar = document.getElementById('progress');
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: function (self) { bar.style.width = (self.progress * 100).toFixed(2) + '%'; }
    });

    /* Capítulo actual + color de la barra superior según el fondo */
    var chapEl = document.getElementById('chapter');
    var nav = document.getElementById('nav');
    document.querySelectorAll('[data-chapter]').forEach(function (sec) {
      ScrollTrigger.create({
        trigger: sec, start: 'top 60%', end: 'bottom 60%',
        onToggle: function (self) {
          if (!self.isActive) return;
          chapEl.textContent = sec.dataset.chapter;
          chapEl.classList.toggle('is-on', !!sec.dataset.chapter);
        }
      });
      ScrollTrigger.create({
        trigger: sec, start: 'top 70px', end: 'bottom 70px',
        onToggle: function (self) {
          if (!self.isActive) return;
          var dark = sec.dataset.nav === 'dark';
          nav.classList.toggle('nav--dark', dark);
          nav.classList.toggle('nav--light', !dark);
          if (rail) {
            rail.classList.toggle('rail--dark', dark);
            rail.classList.toggle('rail--light', !dark);
          }
        }
      });
    });

  } else {
    /* ══════════════ RESPALDO SIN GSAP ══════════════ */
    var all = document.querySelectorAll('[data-anim],.items li,.quality__list li,.rep__img,.rep__name');
    if ('IntersectionObserver' in window && !REDUCED) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e, i) {
          if (!e.isIntersecting) return;
          setTimeout(function () { e.target.classList.add('is-in'); }, i * 55);
          io.unobserve(e.target);
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
      all.forEach(function (el) { io.observe(el); });
    } else {
      all.forEach(function (el) { el.classList.add('is-in'); });
    }
    document.querySelectorAll('.num').forEach(function (el) { el.textContent = el.dataset.to; });
    document.querySelectorAll('.focus').forEach(function (s) {
      s.style.setProperty('--s', 1); s.style.setProperty('--t', 1);
    });
    var railFb = document.getElementById('rail');
    if (railFb) { railFb.classList.add('is-on', 'rail--light'); }

    var bar2 = document.getElementById('progress');
    var nav2 = document.getElementById('nav');
    var darkSecs = document.querySelectorAll('[data-nav="dark"]');
    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar2.style.width = (window.scrollY / h * 100) + '%';
      var dark = false;
      darkSecs.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.top <= 70 && r.bottom >= 70) dark = true;
      });
      nav2.classList.toggle('nav--dark', dark);
      nav2.classList.toggle('nav--light', !dark);
    }, { passive: true });
  }

  /* ─────────── 5. Ocultar la barra al bajar ─────────── */
  var navEl = document.getElementById('nav');
  var overlayEl = document.getElementById('overlay');
  var last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (!overlayEl.classList.contains('is-open')) {
      navEl.classList.toggle('is-hidden', y > last && y > 420);
    }
    last = y;
  }, { passive: true });

  /* ─────────── 6. Menú ─────────── */
  var burger = document.getElementById('burger');

  function setMenu(open) {
    overlayEl.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    navEl.classList.toggle('nav--dark', open);
    navEl.classList.remove('is-hidden');           // nunca esconder la barra con el menú abierto
    document.body.classList.toggle('menu-open', open); // bloquea el scroll de fondo en móvil
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (lenis) { open ? lenis.stop() : lenis.start(); }
  }

  burger.addEventListener('click', function (e) {
    e.preventDefault();
    setMenu(!overlayEl.classList.contains('is-open'));
  });

  overlayEl.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2 || !document.querySelector(id)) return;
      e.preventDefault();
      setMenu(false);                               // primero cerrar y reanudar Lenis...
      setTimeout(function () { goTo(id); }, 420);   // ...y ya después desplazar
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlayEl.classList.contains('is-open')) setMenu(false);
  });

  /* ─────────── 7. Formulario ─────────── */
  var form = document.getElementById('form');
  var msg = document.getElementById('formMsg');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var nombre = (d.get('nombre') || '').toString().trim();
      var tel = (d.get('telefono') || '').toString().trim();
      var caso = (d.get('mensaje') || '').toString().trim();

      if (!nombre || !tel || !caso) { msg.textContent = 'Faltan datos: nombre, teléfono y una breve descripción.'; return; }

      var cuerpo = 'Hola, me gustaría agendar una consulta.\n\n' +
        'Nombre: ' + nombre + '\nTeléfono: ' + tel +
        '\nCorreo: ' + (d.get('email') || '—') +
        '\nMateria: ' + (d.get('materia') || '—') +
        '\nCaso: ' + caso;

      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(cuerpo), '_blank');
      msg.textContent = 'Gracias, ' + nombre + '. Abrimos WhatsApp para enviar tu solicitud.';
      form.reset();
    });
  }

  /* ─────────── 8. Año ─────────── */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
