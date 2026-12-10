(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Thème clair par défaut, bascule avec cercle qui s'étend */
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

  /* Machine à écrire */
  const words = ['étudiant en Génie Logiciel', 'futur développeur', 'curieux et rigoureux', 'en route vers le code propre'];
  const typed = $('#typed');
  let w = 0, c = 0, del = false;
  const type = () => {
    const s = words[w];
    typed.textContent = s.slice(0, c);
    if (!del && c === s.length) { del = true; return setTimeout(type, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(type, 350); }
    c += del ? -1 : 1;
    setTimeout(type, del ? 30 : 70);
  };
  reduce ? typed.textContent = words[0] : type();

  /* Carte d'étudiant : clic ou Entrée pour retourner */
  const card = $('#idcard');
  const flip = () => {
    card.classList.toggle('flipped');
    card.setAttribute('aria-pressed', card.classList.contains('flipped'));
  };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  });

  /* Progression du défilement dans le rail */
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--p', max > 0 ? Math.min(scrollY / max, 1) : 0);
  };
  const fill = $('#fill');
  const upd = () => { onScroll(); fill.parentElement.style.setProperty('--p', root.style.getPropertyValue('--p')); };
  addEventListener('scroll', upd, { passive: true });
  upd();

  /* Apparition + jauges (plafonnées à 37 %) */
  const animatePct = skill => {
    const el = $('em', skill), end = Math.min(+skill.dataset.v, 37);
    skill.style.setProperty('--v', end);
    const t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / 1300, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + '%';
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.classList.contains('skill')) animatePct(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: .2 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 80 + 'ms';
    io.observe(el);
  });

  /* Section active dans le rail */
  const links = $$('#menu a');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => spy.observe(s));

  /* Filtres de projets */
  $$('.chip').forEach(chip => chip.addEventListener('click', () => {
    $$('.chip').forEach(x => x.classList.remove('on'));
    chip.classList.add('on');
    const f = chip.dataset.f;
    $$('.proj').forEach(p => {
      const show = f === 'all' || p.dataset.c === f;
      p.classList.toggle('hide', !show);
      p.classList.remove('pop');
      if (show) { void p.offsetWidth; p.classList.add('pop'); }
    });
  }));

  /* Formulaire */
  const toast = $('#toast');
  const notify = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  };
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    [$('#fn'), $('#fm')].forEach(f => {
      const bad = !f.value.trim();
      f.classList.toggle('bad', bad);
      if (bad) ok = false;
    });
    if (!ok) return notify('Remplis les deux champs');
    e.target.reset();
    notify('Message envoyé, merci !');
  });

  $('#year').textContent = new Date().getFullYear();
  $('#top').addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
})();
