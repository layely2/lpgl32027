Portfolio personnel – Projet Docker

Présentation

Création d’un site web personnel pour présenter un étudiant, ses compétences et ses réalisations.

Technologies

* HTML
* CSS
* JavaScript
* Docker
* Nginx

Lancement avec Docker

Construire l’image :

docker build -t mon-portfolio .

Démarrer le conteneur avec un volume :

docker run -d --name portfolio-web -p 8888:80 --mount "type=bind,source=$($PWD.Path),target=/usr/share/nginx/html" mon-portfolio

Accéder au site : http://localhost:8888

Modification du site

Les fichiers peuvent être modifiés directement dans VS Code.

Après avoir enregistré avec Ctrl + S, actualiser le navigateur pour voir les changements, sans reconstruire l’image Docker.

Gestion du conteneur

Arrêter : docker stop portfolio-web

Redémarrer : docker start portfolio-web

Supprimer : docker rm -f portfolio-web

Objectif

Découvrir Docker, créer une image, lancer un conteneur, utiliser les ports et monter un volume pour modifier le site directement depuis l’ordinateur.
