
const etudiants = [
    {
        nom: "Aliou Sow",
        matricule: "ETU001",
        specialite: "Développement Web"
    },
    {
        nom: "Moussa Diop",
        matricule: "ETU002",
        specialite: "Génie Logiciel"
    },
    {
        nom: "Fatou Ndiaye",
        matricule: "ETU003",
        specialite: "Cybersécurité"
    },
    {
        nom: "Amadou Fall",
        matricule: "ETU004",
        specialite: "Réseaux"
    },
    {
        nom: "Mariama Ba",
        matricule: "ETU005",
        specialite: "Développement Mobile"
    },
    {
        nom: "Ibrahima Diallo",
        matricule: "ETU006",
        specialite: "DevOps"
    }
];

const contenu = document.getElementById("etudiants");
const recherche = document.getElementById("recherche");

document.getElementById("total").textContent = etudiants.length;

function afficherEtudiants(liste) {
    contenu.innerHTML = "";

    if (liste.length === 0) {
        contenu.innerHTML = "<p>Aucun étudiant trouvé.</p>";
        return;
    }

    liste.forEach(etudiant => {
        const initiales = etudiant.nom
            .split(" ")
            .map(mot => mot[0])
            .join("")
            .slice(0, 2);

        contenu.innerHTML += `
            <div class="student-card">
                <div class="avatar">${initiales}</div>
                <h3>${etudiant.nom}</h3>
                <p>${etudiant.matricule}</p>
                <p>Licence 3 - Génie Logiciel</p>
                <span class="specialite">
                    ${etudiant.specialite}
                </span>
            </div>
        `;
    });
}

recherche.addEventListener("input", () => {
    const terme = recherche.value.toLowerCase();

    const resultats = etudiants.filter(etudiant =>
        etudiant.nom.toLowerCase().includes(terme) ||
        etudiant.matricule.toLowerCase().includes(terme) ||
        etudiant.specialite.toLowerCase().includes(terme)
    );

    afficherEtudiants(resultats);
});

afficherEtudiants(etudiants);
