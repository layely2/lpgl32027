/* ===== CONTENU : modifie uniquement cet objet pour personnaliser la page ===== */
const DATA = {
  pseudo: 'H2O',
  badge: 'LVL_03 // DEV_STUDENT',
  gauges: [
    { icon: 'HP', label: 'HP', value: 90, color: '#00ff88' },
    { icon: '⚗', label: 'MP', value: 75, color: '#38bdf8' },
    { icon: '♪', label: 'FOCUS', value: 65, color: '#ff4d94' }
  ],
  quotes: [
    'Learn // Build // Commit.',
    'Build first, understand deeply, repeat.',
    'It works... but why ?',
    'Commit are like Checkpoints.',
    'Debugging: being the detective in a crime movie where you are also the murderer.'
  ],
  prompt: 'h2o@class:~$ whoami',
  bio: '[OK] Name: Hashley Issa-Kongato\n[OK] CLASS: Software Engineering Student\n[OK] ORIGIN: Video games got me hooked on how systems are built under the hood\n[OK] QUEST: Turning curiosity into clean, well-crafted software\n[>>] SYSTEM READY — Inspect the build? _',  skills: [
    { name: 'Learning', value: 95 },
    { name: 'Conception', value: 86 },
    { name: 'Coding', value: 72 },
    { name: 'Sleeping', value: 24 }
  ],
  /* Ambiance : journal de boot (boucle) et jauges qui fluctuent autour de leur valeur */
  log: [
    '[OK] mounting /dev/brain',
    '[OK] loading curiosity.module',
    '[OK] docker daemon started',
    '[WARN] sleep_level below threshold',
    '[OK] chocolate_milk.service running',
    '[OK] git checkpoint saved',
    '[>>] waiting for next commit...'
  ],
  meters: [
    { label: 'CPU', value: 42 },
    { label: 'RAM', value: 63 },
    { label: 'VIT_C', value: 88 }
  ],
  contactText: 'Une idée de quête commune ? Envoie un signal.',
  links: [
    { label: 'GitHub', url: 'https://github.com/Chichimaru-san/' },
    { label: 'Discord', url: 'https://discord.com/users/_hash2o_' }
  ],
  email: 'player01@example.com',
  footer: 'H2O // dockerizing // build 1.0'
};

/* ===== Helpers ===== */
const $ = id => document.getElementById(id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Rendu statique ===== */
$('pseudo').textContent = DATA.pseudo + ' // PLAYER_01 ';
$('badge').textContent = DATA.badge;
$('prompt').textContent = DATA.prompt;
$('bio').textContent = DATA.bio;
$('contactText').textContent = DATA.contactText;
$('footText').textContent = DATA.footer;

DATA.gauges.forEach(g => {
  $('gauges').append(el('li', '', `<span class="ic" style="color:${g.color}">${g.icon}</span><div class="bar" title="${esc(g.label)}"><i data-w="${g.value}" style="background:${g.color};color:${g.color}"></i></div>`));
});
DATA.skills.forEach(s => {
  $('skills').append(el('li', '', `<div class="row"><span>${esc(s.name)}</span><span>${s.value}%</span></div><div class="bar"><i data-w="${s.value}"></i></div>`));
});
DATA.links.forEach(l => {
  const a = el('a', 'neon', esc(l.label)); a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; $('links').append(a);
});

/* Onde décorative (barres d'égaliseur) */
for (let i = 0; i < 24; i++) {
  const b = el('i'); b.style.setProperty('--d', (Math.random() * -1.1).toFixed(2) + 's'); $('wave').append(b);
}

/* ===== Barres : animation au chargement + jauges réactives ===== */
requestAnimationFrame(() => setTimeout(() => {
  document.querySelectorAll('.bar i[data-w]').forEach(i => { i.style.width = i.dataset.w + '%'; });
}, 150));
document.querySelectorAll('.gauges li').forEach(li => {
  const i = li.querySelector('i');
  li.addEventListener('mouseleave', () => { i.style.width = i.dataset.w + '%'; });
});

/* ===== Citations ===== */
let qi = 0;
const showQuote = () => { $('quoteText').textContent = DATA.quotes[qi]; };
$('nextQuote').onclick = () => { qi = (qi + 1) % DATA.quotes.length; showQuote(); };
showQuote();

/* ===== Moniteur : journal en boucle + jauges qui fluctuent ===== */
const logEl = $('log'), MAX_LINES = 6;
let li = 0;
const addLog = () => {
  const t = DATA.log[li++ % DATA.log.length];
  logEl.append(el('li', '', esc(t).replace(/^(\[[^\]]+\])/, '<b>$1</b>')));
  while (logEl.children.length > MAX_LINES) logEl.firstChild.remove();
};
if (reduced) DATA.log.slice(0, MAX_LINES).forEach(addLog);
else { addLog(); setInterval(addLog, 1400); }

const meterBars = DATA.meters.map(m => {
  const box = el('div', 'meter', `<div class="row"><span>${esc(m.label)}</span><span>${m.value}%</span></div><div class="bar"><i></i></div>`);
  $('meters').append(box);
  return { m, bar: box.querySelector('i'), txt: box.querySelector('.row span:last-child') };
});
const tickMeters = () => meterBars.forEach(({ m, bar, txt }) => {
  const v = Math.max(5, Math.min(100, Math.round(m.value + (reduced ? 0 : (Math.random() - .5) * 14))));
  bar.style.width = v + '%'; txt.textContent = v + '%';
});
setTimeout(tickMeters, 250);
if (!reduced) setInterval(tickMeters, 1800);

/* ===== Uptime (pied de fenêtre) ===== */
const t0 = Date.now(), pad = n => String(n).padStart(2, '0');
setInterval(() => {
  const s = Math.floor((Date.now() - t0) / 1000);
  $('uptime').textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
}, 1000);

/* ===== Contact : copie email + toast ===== */
let tt;
$('ping').onclick = async () => {
  try { await navigator.clipboard.writeText(DATA.email); } catch (_) {
    const t = document.createElement('textarea'); t.value = DATA.email; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
  }
  const toast = $('toast'); toast.textContent = '[TRANSMISSION COPIED]'; toast.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2000);
};

/* ===== Parallaxe bannière ===== */
const banner = $('banner'), bimg = $('bannerImg');
if (!reduced) {
  banner.addEventListener('mousemove', e => {
    const r = banner.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    bimg.style.transform = `translate(${-x * 24}px,${-y * 16}px)`;
  });
  banner.addEventListener('mouseleave', () => { bimg.style.transform = ''; });
}

/* ===== Toggle CRT + intensité néon ===== */
$('crtBtn').onclick = e => {
  const off = $('crt').classList.toggle('off');
  e.currentTarget.textContent = 'CRT: ' + (off ? 'OFF' : 'ON');
  e.currentTarget.setAttribute('aria-pressed', String(!off));
};
$('glow').oninput = e => document.documentElement.style.setProperty('--glow', e.target.value);
