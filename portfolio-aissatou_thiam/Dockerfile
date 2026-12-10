
# Image de base contenant le serveur Nginx
FROM nginx:alpine

# Copier les fichiers du portfolio dans le dossier public de Nginx
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Indiquer que le conteneur utilise le port 80
EXPOSE 80
COPY nginx.conf /etc/nginx/conf.d/default.conf