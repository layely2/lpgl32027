// Modifie uniquement cet objet pour mettre a jour la page
const PROFIL = {
  prenom: "Gevy",
  nom: "",                       // ajoute ton nom de famille ici
  ecole: "ISI Dakar",
  niveau: "L2 Génie Logiciel",
  github: "Gessy05",
  email: "ton.email@exemple.com"
};

const nomComplet = (PROFIL.prenom + " " + PROFIL.nom).trim();
const lienGithub = "https://github.com/" + PROFIL.github;
const parId = id => document.getElementById(id);

if (parId("nom-complet")) parId("nom-complet").textContent = nomComplet;
if (parId("logo")) parId("logo").textContent = PROFIL.prenom.toLowerCase();
if (parId("logo-footer")) parId("logo-footer").textContent = PROFIL.prenom.toLowerCase();
["lien-github", "lien-github-3"].forEach(id => {
  if (parId(id)) parId(id).href = lienGithub;
});
["lien-mail", "lien-mail-2"].forEach(id => {
  if (parId(id)) parId(id).href = "mailto:" + PROFIL.email;
});
if (parId("annee")) parId("annee").textContent = new Date().getFullYear();
document.title = nomComplet + " | Étudiant " + PROFIL.niveau + ", " + PROFIL.ecole;

// Thème clair / sombre via Bootstrap, mémorisé dans le navigateur
const racine = document.documentElement;
const sauve = localStorage.getItem("theme");
if (sauve) racine.setAttribute("data-bs-theme", sauve);
parId("theme")?.addEventListener("click", () => {
  const suivant = racine.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  racine.setAttribute("data-bs-theme", suivant);
  localStorage.setItem("theme", suivant);
});

// Mini-jeu Snake (mode démo en boucle + prise de contrôle utilisateur)
(() => {
  const canvas = parId("snake-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const scoreEl = parId("snake-score");
  const modeEl = parId("snake-mode");
  const overlayEl = parId("snake-overlay");
  const restartBtn = parId("snake-restart");

  const TAILLE = 20;
  const COLS = Math.floor(canvas.width / TAILLE);
  const ROWS = Math.floor(canvas.height / TAILLE);

  const DIRS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 }
  };

  let serpent, dir, prochaineDir, pomme, score, modeAuto, gameOver;

  function init(enAuto = true) {
    const cx = Math.floor(COLS / 2);
    const cy = Math.floor(ROWS / 2);
    serpent = [
      { x: cx, y: cy },
      { x: cx - 1, y: cy },
      { x: cx - 2, y: cy }
    ];
    dir = DIRS.RIGHT;
    prochaineDir = DIRS.RIGHT;
    score = 0;
    modeAuto = enAuto;
    gameOver = false;
    scoreEl.textContent = "0";
    majBadge();
    overlayEl.classList.add("d-none");
    placerPomme();
  }

  function majBadge() {
    modeEl.textContent = modeAuto ? "AUTO" : "JOUEUR";
    modeEl.classList.toggle("is-player", !modeAuto);
  }

  function placerPomme() {
    let pos;
    do {
      pos = {
        x: Math.floor(Math.random() * COLS),
        y: Math.floor(Math.random() * ROWS)
      };
    } while (serpent.some(s => s.x === pos.x && s.y === pos.y));
    pomme = pos;
  }

  function estValide(nx, ny) {
    if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) return false;
    return !serpent.slice(0, -1).some(s => s.x === nx && s.y === ny);
  }

  // Pilote automatique simple qui vise la pomme en évitant les collisions
  function choisirDirectionAuto() {
    const tete = serpent[0];
    const candidates = Object.values(DIRS).filter(d => {
      if (d.x === -dir.x && d.y === -dir.y) return false;
      return estValide(tete.x + d.x, tete.y + d.y);
    });
    if (candidates.length === 0) return dir;

    candidates.sort((a, b) => {
      const da = Math.abs(tete.x + a.x - pomme.x) + Math.abs(tete.y + a.y - pomme.y);
      const db = Math.abs(tete.x + b.x - pomme.x) + Math.abs(tete.y + b.y - pomme.y);
      return da - db;
    });
    return candidates[0];
  }

  function changerDirection(nouvelle) {
    if (!nouvelle) return;
    if (modeAuto) {
      modeAuto = false;
      majBadge();
    }
    if (gameOver) {
      init(false);
    }
    if (nouvelle.x === -dir.x && nouvelle.y === -dir.y) return;
    prochaineDir = nouvelle;
  }

  function etape() {
    if (gameOver) return;

    if (modeAuto) {
      dir = choisirDirectionAuto();
    } else {
      dir = prochaineDir;
    }

    const tete = { x: serpent[0].x + dir.x, y: serpent[0].y + dir.y };

    if (!estValide(tete.x, tete.y)) {
      if (modeAuto) {
        // En mode démo, le serpent recommence automatiquement en boucle
        init(true);
      } else {
        gameOver = true;
        overlayEl.classList.remove("d-none");
      }
      return;
    }

    serpent.unshift(tete);

    if (tete.x === pomme.x && tete.y === pomme.y) {
      score += 10;
      scoreEl.textContent = String(score);
      placerPomme();
    } else {
      serpent.pop();
    }
  }

  function dessiner() {
    // Fond sombre de la console
    ctx.fillStyle = "#031c20";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grille discrète
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += TAILLE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += TAILLE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Pomme (ambre)
    ctx.fillStyle = "#ffc247";
    ctx.beginPath();
    ctx.arc(
      pomme.x * TAILLE + TAILLE / 2,
      pomme.y * TAILLE + TAILLE / 2,
      TAILLE * 0.36,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Serpent (vert menthe / turquoise clair)
    serpent.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? "#8ee6cf" : "rgba(142, 230, 207, 0.72)";
      const marge = idx === 0 ? 1.5 : 2.5;
      ctx.beginPath();
      ctx.roundRect(
        seg.x * TAILLE + marge,
        seg.y * TAILLE + marge,
        TAILLE - marge * 2,
        TAILLE - marge * 2,
        5
      );
      ctx.fill();
    });
  }

  // Contrôles clavier (Flèches + ZQSD / WASD)
  window.addEventListener("keydown", e => {
    const map = {
      ArrowUp: DIRS.UP,
      KeyW: DIRS.UP,
      ArrowDown: DIRS.DOWN,
      KeyS: DIRS.DOWN,
      ArrowLeft: DIRS.LEFT,
      KeyA: DIRS.LEFT,
      ArrowRight: DIRS.RIGHT,
      KeyD: DIRS.RIGHT
    };
    const d = map[e.code];
    if (d) {
      e.preventDefault();
      changerDirection(d);
    }
  });

  // Contrôles boutons tactiles / souris
  document.querySelectorAll(".d-pad button").forEach(btn => {
    btn.addEventListener("click", () => {
      changerDirection(DIRS[btn.dataset.dir]);
    });
  });

  restartBtn?.addEventListener("click", () => init(false));

  init(true);
  dessiner();
  setInterval(() => {
    etape();
    dessiner();
  }, 130);
})();