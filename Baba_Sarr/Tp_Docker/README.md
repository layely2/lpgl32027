# TP Docker - Site de présentation (Baba Sarr)

## Lancement du conteneur avec l'image officielle Nginx et un Volume
```bash
docker run --name monsite-baba -p 7070:80 -v "/\$(pwd):/usr/share/nginx/html" -d nginx
```

Accès au site : `http://localhost:7070`
