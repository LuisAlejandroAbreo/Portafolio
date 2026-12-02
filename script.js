(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Menú móvil ── */
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const setMenu = open => {
    navLinks.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  toggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ── Enlace activo según la sección visible ── */
  const links = [...navLinks.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + entry.target.id;
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ── Clase Java del hero: medir cada línea para la animación de escritura ── */
  document.querySelectorAll('#code-body .ln').forEach((ln, i) => {
    ln.style.setProperty('--i', i);
    ln.style.setProperty('--n', ln.textContent.length);
  });

  /* ── Fondo de código del hero (se pausa fuera de pantalla o con la pestaña oculta) ── */
  const canvas = document.getElementById('canvas-bg');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    const chars = '01<>/{}[]();=+*&'.split('');
    const fs = 15;
    let cols, drops, running = false, last = 0;

    const init = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width; canvas.height = r.height;
      cols = Math.floor(canvas.width / fs);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    };
    const draw = t => {
      if (!running) return;
      requestAnimationFrame(draw);
      if (t - last < 60) return;
      last = t;
      ctx.fillStyle = 'rgba(11, 22, 35, .07)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#19D3BC';
      ctx.font = fs + 'px "JetBrains Mono", monospace';
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, y * fs);
        if (y * fs > canvas.height && Math.random() > .975) drops[i] = 0;
        drops[i]++;
      });
    };
    const start = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
    const stop = () => { running = false; };

    init();
    window.addEventListener('resize', init);
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  }

  /* ── Filtro de proyectos ── */
  const filters = document.querySelectorAll('.filter');
  const rows = document.querySelectorAll('#index .row');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    rows.forEach(row => {
      const cats = row.dataset.cat.split(' ');
      row.hidden = !(f === 'todos' || cats.includes(f));
    });
  }));

  /* ── Estadísticas en vivo desde la API pública de GitHub ── */
  const stats = document.getElementById('gh-stats');
  fetch('https://api.github.com/users/LuisAlejandroAbreo')
    .then(r => (r.ok ? r.json() : Promise.reject()))
    .then(u => {
      document.getElementById('gh-repos').textContent = u.public_repos;
      document.getElementById('gh-followers').textContent = u.followers;
    })
    .catch(() => stats && stats.classList.add('is-off'));

  /* ── Formulario: abre el correo con el mensaje armado ── */
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  const TO = 'alejandro.abreo39@gmail.com';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    [form.name, form.email, form.message].forEach(el => el.parentElement.classList.remove('has-error'));
    const bad = [];
    if (!name) bad.push(form.name);
    if (!okEmail) bad.push(form.email);
    if (!message) bad.push(form.message);
    if (bad.length) {
      bad.forEach(el => el.parentElement.classList.add('has-error'));
      note.textContent = 'Completa tu nombre, un correo válido y el mensaje.';
      note.classList.add('is-error');
      bad[0].focus();
      return;
    }
    note.classList.remove('is-error');
    const subject = encodeURIComponent('Contacto desde tu portafolio: ' + name);
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
    window.location.href = `mailto:${TO}?subject=${subject}&body=${body}`;
    note.textContent = 'Se abrió tu aplicación de correo. Si no apareció, escríbeme a ' + TO + '.';
  });

  /* ── Año del pie ── */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
