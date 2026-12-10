# Image de base : serveur web Nginx, version legere (Alpine Linux)
FROM nginx:alpine

# Copie la page HTML et la photo dans le dossier servi par Nginx
COPY index.html photo.jpg /usr/share/nginx/html/

# Nginx ecoute sur le port 80 dans le conteneur
EXPOSE 80

# Lance Nginx au premier plan (sinon le conteneur s'arrete)
CMD ["nginx", "-g", "daemon off;"]
