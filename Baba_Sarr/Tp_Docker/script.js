(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Thème (clair par défaut) avec transition circulaire */
  const btn = $('#themeBtn');
  const setTheme = t => {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'clair' ? 'sombre' : 'clair';
    if (!document.startViewTransition || reduce) return setTheme(next);
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => setTheme(next)).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      );
    });
  });

  /* Commandes Docker tapées automatiquement */
  const cmds = [
    'docker run hello-world',
    'docker build -t mon-app .',
    'docker compose up -d',
    'docker ps',
    'docker pull nginx:alpine'
  ];
  const typed = $('#typed');
  let i = 0, c = 0, del = false;
  const type = () => {
    const s = cmds[i];
    typed.textContent = s.slice(0, c);
    if (!del && c === s.length) { del = true; return setTimeout(type, 1700); }
    if (del && c === 0) { del = false; i = (i + 1) % cmds.length; return setTimeout(type, 350); }
    c += del ? -1 : 1;
    setTimeout(type, del ? 28 : 65);
  };
  reduce ? typed.textContent = cmds[0] : type();

  /* Conteneurs interactifs liés à la baleine */
  const log = $('#log');
  const sync = row => {
    const on = row.classList.contains('on');
    row.setAttribute('aria-pressed', on);
    $$('.whale .c.' + row.dataset.n).forEach((r, k) => {
      r.classList.toggle('run', on);
      r.classList.remove('pulse');
      setTimeout(() => r.classList.add('pulse'), k * 70);
    });
  };
  $$('.ct').forEach(row => {
    sync(row);
    row.addEventListener('click', () => {
      row.classList.toggle('on');
      sync(row);
      const on = row.classList.contains('on');
      log.innerHTML = on
        ? `$ docker start <b>${row.dataset.n}</b><br>Conteneur « ${row.dataset.n} » lancé depuis l'image ${row.dataset.img}.`
        : `$ docker stop <b>${row.dataset.n}</b><br>Conteneur « ${row.dataset.n} » arrêté.`;
    });
  });

  /* Lueur qui suit la souris + inclinaison douce de la scène */
  const glow = $('#glow'), tilt = $('#tilt');
  addEventListener('pointermove', e => {
    glow.style.setProperty('--mx', e.clientX + 'px');
    glow.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });
  if (!reduce && matchMedia('(hover:hover)').matches) {
    tilt.addEventListener('pointermove', e => {
      const b = tilt.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width - .5;
      const py = (e.clientY - b.top) / b.height - .5;
      tilt.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`;
    });
    tilt.addEventListener('pointerleave', () => tilt.style.transform = '');
  }

  $('#year').textContent = new Date().getFullYear();
})();
