# Genshin Impact Team Builder & Damage Calculator

Une plateforme web pour créer des équipes et calculer les dégâts dans Genshin Impact.

## 🚀 Comment lancer le projet

### Option 1: Serveur Python (Recommandé)
```bash
# Ouvrir un terminal dans le dossier du projet
cd c:\laragon\www\GI

# Lancer un serveur Python
python -m http.server 8000

# Accéder à l'application
# http://localhost:8000
```

### Option 2: Serveur Node.js
```bash
# Installer http-server
npm install -g http-server

# Lancer le serveur
http-server -p 8000

# Accéder à l'application
# http://localhost:8000
```

### Option 3: Extension Live Server (VS Code)
1. Installer l'extension "Live Server" dans VS Code
2. Faire clic droit sur `index.html`
3. Choisir "Open with Live Server"

## 🌐 Hébergement en ligne

### Option 1: GitHub Pages (Gratuit)
1. Créer un repository sur GitHub
2. Uploader tous les fichiers
3. Activer GitHub Pages dans les settings
4. Votre site sera disponible à: `https://votrenom.github.io/nom-du-repo`

### Option 2: Netlify (Gratuit)
1. Aller sur [netlify.com](https://netlify.com)
2. Créer un compte gratuit
3. Glisser-déposer le dossier du projet
4. Votre site sera instantanément en ligne

### Option 3: Vercel (Gratuit)
1. Aller sur [vercel.com](https://vercel.com)
2. Importer votre projet depuis GitHub
3. Déploiement automatique

### Option 4: Firebase Hosting (Gratuit)
1. Installer Firebase CLI: `npm install -g firebase-tools`
2. Initialiser: `firebase init hosting`
3. Déployer: `firebase deploy`

## 📁 Structure du projet
```
GI/
├── index.html          # Page principale
├── characters.js       # Base de données des personnages
├── avatars.js          # Générateur d'avatars SVG
├── app.js             # Logique JavaScript
├── style.css          # Styles personnalisés
└── README.md          # Ce fichier
```

## 🎮 Fonctionnalités
- 🎲 Générateur de team aléatoire avec tourniquet
- 👥 Création de team personnalisé (90 personnages)
- ⚔️ Filtres par élément
- 🧮 Calculateur de dégâts détaillé
- 🎨 Avatars personnalisés pour chaque personnage
- 📱 Design responsive

## 🛠️ Technologies utilisées
- HTML5
- CSS3 avec Bootstrap 5
- JavaScript Vanilla
- SVG pour les avatars
- Font Awesome pour les icônes

## 📝 Notes
- Le projet utilise uniquement des technologies front-end
- Pas besoin de base de données
- Compatible avec tous les navigateurs modernes
- Hébergement statique recommandé
