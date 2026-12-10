// On attend que le DOM (la page HTML) soit totalement chargé avant de lancer le script
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. On sélectionne toutes les sections qui ont un ID (home, about, projects, contact)
    const sections = document.querySelectorAll("header, section, footer");
    
    // 2. On sélectionne tous les liens du menu de navigation
    const navLinks = document.querySelectorAll("nav .menu li a");

    // 3. On ajoute un "écouteur d'événement" sur le scroll de la fenêtre
    window.onscroll = () => {
        let currentSection = "";

        // On boucle sur chaque section pour voir si elle est visible à l'écran
        sections.forEach((section) => {
            // Distance du haut de la section par rapport au haut de la page
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // Si on a scrollé jusqu'à cette section (avec une petite marge de 150px)
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute("id");
            }
        });

        // 4. On met à jour la classe "active" dans le menu
        navLinks.forEach((link) => {
            // On enlève "active" de tous les liens pour commencer propre
            link.classList.remove("active");
            
            // Si la classe du lien (ex: class="about") contient l'ID de la section actuelle (ex: id="about")
            if (link.classList.contains(currentSection)) {
                link.classList.add("active");
            }
        });
    };
});