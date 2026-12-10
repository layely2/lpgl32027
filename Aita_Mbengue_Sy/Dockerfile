# 1. Récupérer une image officielle de Nginx
FROM nginx:alpine

# 2. Copier les fichiers du portfolio dans le dossier de Nginx
COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css

# Copier la configuration Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 3. Exposer le port 80
EXPOSE 80