// Pizzería El Ángel — interacciones y efectos
// Efectos portados de Aceternity UI, Magic UI, ReactBits, Vanta y
// microinteractions.ui a vanilla JS (sin dependencias, sin build).

// Animaciones siempre activas (el sitio es promocional; no respetamos
// prefers-reduced-motion del sistema porque apagaba todos los efectos).
const reduceMotion = false;

/* ============ Nav: fondo al scrollear ============ */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ============ Menú mobile ============ */
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.classList.remove('open');
    document.body.style.overflow = '';
  })
);

/* ============ Reveal on scroll ============ */
const io = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }),
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ============ Barra de progreso de scroll ============ */
const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
}, { passive: true });

/* ============ Split text del título (ReactBits) ============ */
(function splitTitle() {
  if (reduceMotion) return;
  const title = document.getElementById('heroTitle');
  if (!title) return;
  let i = 0;
  const wrap = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const ch of child.textContent) {
          if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); continue; }
          const s = document.createElement('span');
          s.className = 'ch';
          s.textContent = ch;
          s.style.setProperty('--chd', (0.35 + i * 0.028) + 's');
          frag.appendChild(s);
          i++;
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
        wrap(child);
      }
    });
  };
  wrap(title);
})();

/* ============ Number ticker (Magic UI) ============ */
const fmtMiles = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const tickerIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    tickerIO.unobserve(e.target);
    const el = e.target;
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const miles = el.dataset.thousands === '1';
    if (reduceMotion) return; // deja el valor final ya escrito en el HTML
    const dur = 1500, t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const val = target * eased;
      el.textContent = miles ? fmtMiles(val) : val.toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.ticker').forEach(el => tickerIO.observe(el));

/* ============ Spotlight del hero (Aceternity) ============ */
const hero = document.getElementById('inicio');
const spotlight = document.getElementById('heroSpotlight');
if (hero && spotlight && !reduceMotion) {
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    spotlight.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100) + '%');
    spotlight.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100) + '%');
  }, { passive: true });
}

/* ============ Cursor glow (microinteraction) ============ */
(function cursorGlow() {
  if (reduceMotion) return;
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, raf = null;
  const loop = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    glow.style.transform = `translate(${x}px, ${y}px)`;
    raf = (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) ? requestAnimationFrame(loop) : null;
  };
  window.addEventListener('pointermove', e => {
    document.body.classList.add('has-mouse');
    tx = e.clientX; ty = e.clientY;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
})();

/* ============ Tilt 3D + glow follow en cards (Aceternity) ============ */
if (!reduceMotion && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.menu-card').forEach(card => {
    let raf = null;
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 9;
        card.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        raf = null;
      });
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* ============ Botones magnéticos (microinteraction) ============ */
if (!reduceMotion && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1)';
      btn.style.transform = '';
      setTimeout(() => { btn.style.transition = ''; }, 460);
    });
  });
}

/* ============ Parallax de la pizza ============ */
const pizza = document.querySelector('.hero-pizza');
if (pizza && !reduceMotion) {
  window.addEventListener('scroll', () => {
    if (scrollY < innerHeight * 1.2) {
      pizza.style.transform = `translateY(calc(-50% + ${scrollY * 0.18}px))`;
    }
  }, { passive: true });
}

/* ============ Partículas de brasas (Vanta-style, canvas) ============ */
(function embers() {
  if (reduceMotion) return;
  const canvas = document.getElementById('embers');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  // polvo de sol: dorados y blancos sobre el cielo claro
  const COLORS = ['#f2b134', '#ffd98a', '#ffffff', '#e8935a'];
  let W, H, parts = [], running = false;

  const resize = () => {
    const r = canvas.parentElement.getBoundingClientRect();
    W = canvas.width = r.width;
    H = canvas.height = r.height;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const COUNT = Math.min(70, Math.floor(W / 18));
  const make = (fromBottom) => ({
    x: Math.random() * W,
    y: fromBottom ? H + 10 : Math.random() * H,
    r: 0.8 + Math.random() * 2.4,
    vy: 0.25 + Math.random() * 0.85,
    sway: 0.4 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    life: 0.35 + Math.random() * 0.65,
    color: COLORS[(Math.random() * COLORS.length) | 0]
  });
  for (let i = 0; i < COUNT; i++) parts.push(make(false));

  let t = 0;
  const frame = () => {
    if (!running) return;
    t += 0.012;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.y -= p.vy;
      p.x += Math.sin(t * 2 + p.phase) * p.sway * 0.3;
      const fade = Math.min(1, p.y / (H * 0.35));
      if (p.y < -12) { parts[i] = make(true); continue; }
      ctx.globalAlpha = p.life * fade * 0.8;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(frame);
  };

  // solo animar mientras el hero esté visible (performance)
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      running = e.isIntersecting;
      if (running) requestAnimationFrame(frame);
    });
  }, { threshold: 0.05 }).observe(canvas);
})();

/* ============ Binding de config (plantilla) ============ */
// Lee el objeto SITE de js/config.js y rellena teléfono, dirección,
// redes, mapa, marca y tema. Editar config.js = web de otro cliente.
(function bindConfig() {
  if (typeof SITE === 'undefined') return;

  // Tema de color
  if (SITE.tema && SITE.tema !== 'fuego') {
    document.documentElement.dataset.theme = SITE.tema;
  }

  // SEO
  if (SITE.titulo) document.title = SITE.titulo;

  // Marca (logo en nav y footer)
  if (SITE.brandHtml) {
    document.querySelectorAll('.js-brand').forEach(el => { el.innerHTML = SITE.brandHtml; });
  }

  // Teléfono: links tel: + textos visibles
  document.querySelectorAll('a[href^="tel:"]').forEach(a => { a.href = 'tel:' + SITE.telefonoE164; });
  document.querySelectorAll('.js-tel-text').forEach(el => { el.textContent = SITE.telefonoDisplay; });

  // Dirección y localidad
  document.querySelectorAll('.js-direccion').forEach(el => { el.textContent = SITE.direccion; });
  document.querySelectorAll('.js-localidad').forEach(el => { el.textContent = SITE.localidad; });

  // Redes
  const ig = document.querySelector('.js-ig');
  const fb = document.querySelector('.js-fb');
  if (ig && SITE.instagram) ig.href = SITE.instagram;
  if (fb && SITE.facebook) fb.href = SITE.facebook;

  // WhatsApp flotante
  const wa = document.querySelector('.wa-float');
  if (wa && SITE.whatsapp) {
    wa.href = 'https://wa.me/' + SITE.whatsapp +
      '?text=' + encodeURIComponent(SITE.waMensaje || 'Hola!');
  }

  // Google Maps: link "Cómo llegar" + iframe
  if (SITE.mapsQuery) {
    const q = encodeURIComponent(SITE.mapsQuery);
    const link = document.querySelector('.js-map-link');
    if (link) link.href = 'https://www.google.com/maps/search/?api=1&query=' + q;
    const frame = document.getElementById('mapFrame');
    if (frame) frame.src = 'https://www.google.com/maps?q=' + q + '&output=embed';
  }
})();

/* ============ FAQ: acordeón (cierra los demás) ============ */
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-item[open]').forEach(other => {
      if (other !== item) other.open = false;
    });
  });
});

/* ============ Back to top ============ */
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', scrollY > innerHeight * 0.8);
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
