# Portfolio d’Ibrahima Ba

Page en HTML et CSS, servie par Nginx dans un conteneur Docker.

## Lancer (depuis ce dossier)

    docker build -t portfolio-iba .
    docker run -d --name portfolio-iba -p 8080:80 portfolio-iba

Ouvrir http://localhost:8080

## Arrêter

    docker rm -f portfolio-iba
