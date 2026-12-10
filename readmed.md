# Commandes Docker vues en cours

## 1. Lister les conteneurs

- `docker ps` : affiche les conteneurs en cours d’exécution
- `docker ps -a` : affiche tous les conteneurs, même arrêtés

## 2. Lister les images

- `docker images` : affiche les images présentes sur la machine

## 3. Lancer un conteneur Nginx

- `docker run nginx` : télécharge l’image si besoin et lance le conteneur
- `docker run -d nginx` : lance le conteneur en arrière-plan
- `docker run -d --name mon_nginx nginx` : lance Nginx avec un nom

## 4. Publier un port

- `docker run -d --name mon_nginx -p 9090:80 nginx` :
  - `9090` = port de la machine
  - `80` = port du conteneur

## 5. Monter un volume

- `docker run -d --name mon_site -p 9090:80 -v C:\chemin\du\dossier:/usr/share/nginx/html nginx`
- Le dossier de la machine remplace le contenu web du conteneur

## 6. Arrêter et supprimer

- `docker stop mon_nginx` : arrête un conteneur
- `docker rm mon_nginx` : supprime un conteneur
- `docker rmi nginx` : supprime une image

