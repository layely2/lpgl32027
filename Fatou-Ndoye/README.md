# Portfolio personnel

## Fichiers
- `index.html` : structure et contenu du site.
- `style.css` : apparence, couleurs, responsive design et animations visuelles.
- `script.js` : menu mobile et année automatique.
- `Dockerfile` : instructions pour construire l'image Docker avec Nginx.

## Lancer sans Docker
Ouvrir `index.html` dans un navigateur.

## Lancer avec Docker
Depuis le dossier du projet :

```bash
docker build -t mon-portfolio .
docker run -d -p 8888:80 --name portfolio-web mon-portfolio
```

Ouvrir ensuite http://localhost:8888

Pour arrêter le conteneur :
```bash
docker stop portfolio-web
```

Pour le supprimer :
```bash
docker rm portfolio-web
```

Pour le relancer après l'avoir arrêté :
```bash
docker start portfolio-web
```

## Personnalisation
Remplacer les exemples de projets par des réalisations réellement effectuées et remplacer `ton.email@example.com` par une adresse email à utiliser.
