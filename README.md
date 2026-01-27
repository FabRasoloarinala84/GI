# 🌟 Genshin Impact HQ

Plateforme web complète pour les fans de Genshin Impact avec simulateur d'invocations, constructeur d'équipes, calculateur de dégâts et bien plus !

## 🎮 Fonctionnalités Principales

### 🎰 Simulateur d'Invocations
- **🎯 Bannières Officielles** : Personnage Limité, Arme Limitée, Standard, Intertemporelle, Débutant
- **📊 Statistiques 50/50** : Suivi complet des victoires/défaites avec personnages cibles
- **⚡ Soft Pity Réaliste** : Taux progressifs de 74+ pulls (personnages) et 63+ pulls (armes)
- **🎲 Pity System** : Compteurs de pity 5★ (90) et 4★ (10) avec barres de progression
- **💎 Personnages Cibles** : Sélectionnez vos personnages 5★ favoris pour chaque type de bannière
- **📈 Historique** : Visualisez vos 20 dernières invocations avec détails

### 👥 Constructeur d'Équipes
- **🎲 Team Aléatoire** : Générateur avec animation de tourniquet et boss aléatoire
- **🎯 Team Personnalisé** : Sélectionnez manuellement vos 4 personnages
- **💡 Recommandations Méta** : 30+ compositions d'équipe optimisées basées sur le meta actuel
- **🔍 Recherche Avancée** : Filtres par nom, élément, type d'arme
- **🎨 Interface Visuelle** : Cartes de personnages avec images et informations détaillées

### 🐉 Système de Boss
- **🌍 Boss Mondains** : 24 boss mondains (Hypostases, Regisvines, etc.)
- **⚔️ Boss Hebdomadaires** : 13 boss hebdomadaires (Stormterror, Raiden, etc.)
- **🎲 Tirage Aléatoire** : Choisissez le type de boss ou tirez parmi tous
- **📍 Informations Détaillées** : Région, élément, difficulté pour chaque boss

### 🧮 Calculateur de Dégâts
- **� Formules Officielles** : Calculs basés sur les vraies formules de Genshin Impact
- **⚡ Réactions Élémentaires** : Supporte toutes les réactions (Vapeur, Fonte, etc.)
- **🎯 Maîtrise Élémentaire** : Calculs précis des bonus de ME
- **🛡️ Résistances** : Prise en compte des résistances ennemies
- **📈 Statistiques Complètes** : Dégâts normaux, critiques, et moyens

## 🚀 Démarrage Rapide

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation requise (application 100% front-end)

### Lancement Local

#### Option 1: Serveur Python (Recommandé)
```bash
# Cloner ou télécharger le projet
cd c:\laragon\www\GI

# Lancer le serveur
python -m http.server 8000

# Accéder à l'application
# http://localhost:8000
```

#### Option 2: Serveur Node.js
```bash
# Installer http-server
npm install -g http-server

# Lancer le serveur
http-server -p 8000

# Accéder à l'application
# http://localhost:8000
```

#### Option 3: VS Code Live Server
1. Installer l'extension "Live Server"
2. Faire clic droit sur `index.html`
3. Choisir "Open with Live Server"

## � Déploiement en Ligne

### GitHub Pages (Gratuit)
```bash
# 1. Créer un repository sur GitHub
# 2. Uploader tous les fichiers
# 3. Activer GitHub Pages dans Settings > Pages
# 4. Votre site sera disponible à:
# https://votrenom.github.io/nom-du-repo
```

### Netlify (Gratuit)
1. Aller sur [netlify.com](https://netlify.com)
2. Créer un compte gratuit
3. Glisser-déposer le dossier du projet
4. Déploiement instantané avec URL automatique

### Vercel (Gratuit)
1. Aller sur [vercel.com](https://vercel.com)
2. Importer depuis GitHub
3. Déploiement automatique à chaque push

## 📁 Structure du Projet

```
GI/
├── 📄 index.html              # Page principale avec navigation par onglets
├── 👥 characters.js           # Base de données des personnages (90+ personnages)
├── 🎨 avatars.js              # Générateur d'avatars SVG fallback
├── ⚙️ app.js                  # Logique JavaScript principale
├── 🎯 style.css               # Styles personnalisés Bootstrap
├── 🖼️ assets/img/             # Images des personnages et armes
├── 📖 README.md               # Documentation du projet
└
```

## 🛠️ Technologies Utilisées

### Frontend
- **HTML5** : Structure sémantique moderne
- **CSS3** : Bootstrap 5 + styles personnalisés
- **JavaScript Vanilla** : ES6+ sans framework
- **Font Awesome 6** : Icônes professionnelles
- **SVG** : Avatars dynamiques et illustrations

### Fonctionnalités
- **LocalStorage** : Sauvegarde des statistiques d'invocations
- **Responsive Design** : Compatible mobile/desktop
- **Animations CSS** : Tourniquet et transitions fluides
- **Modularité** : Code organisé et maintenable

## 🎯 Caractéristiques Techniques

### 📊 Base de Données
- **90+ Personnages** : Avec stats, éléments, armes, images
- **50+ Armes** : Classification par type et rareté
- **37 Boss** : Mondains et hebdomadaires avec informations détaillées
- **30+ Teams Méta** : Compositions optimisées mises à jour

### 🎮 Gameplay
- **Système de Pity** : Identique à Genshin Impact
- **Taux Officiels** : 0.6% personnages, 0.7% armes
- **Soft Pity** : Progression réaliste des taux
- **50/50 System** : Avec personnages standards officiels

### 🎨 Interface
- **Design Moderne** : Thème sombre avec accents colorés
- **Navigation Intuitive** : Onglets organisés par fonctionnalité
- **Feedback Visuel** : Animations et transitions fluides
- **Accessibilité** : Support clavier et lecteur d'écran

## 📈 Statistiques et Métriques

### 🎰 Simulateur d'Invocations
- **Taux de Réussite 50/50** : Suivi en temps réel
- **Compteurs Pity** : Visualisation de la progression
- **Historique** : 20 dernières invocations avec détails
- **Statistiques par Bannière** : Données sauvegardées automatiquement

### 👥 Constructeur d'Équipes
- **Recommandations** : Basées sur le meta actuel
- **Synergies** : Teams optimisées par élément et rôle
- **Compatibilité** : Vérification des synergies d'équipe

## 🔄 Mises à Jour Futures

### 🎯 Court Terme
- [ ] Ajout des nouveaux personnages 6.3+
- [ ] Système de favoris pour les équipes
- [ ] Export/import des configurations
- [ ] Mode sombre/clair

### � Long Terme
- [ ] Base de données collaborative
- [ ] Système de classement d'équipes
- [ ] Intégration API Genshin Impact
- [ ] Application mobile PWA

## 🤝 Contribuer

### Comment Contribuer
1. **Fork** le projet
2. **Créer** une branche (`git checkout -b feature/nouvelle-fonction`)
3. **Commit** vos changements (`git commit -am 'Ajout nouvelle fonction'`)
4. **Push** sur la branche (`git push origin feature/nouvelle-fonction`)
5. **Ouvrir** une Pull Request

### Signalement de Bugs
- Utiliser les [Issues GitHub](https://github.com/FabRasoloarinala84)
- Décrire le bug avec étapes de reproduction
- Mentionner le navigateur et la version

## 📄 Licence

Ce projet est open-source et disponible sous licence MIT. 
N'hésitez pas à l'utiliser, le modifier et le distribuer.

## 🙏 Remerciements

- **miHoYo/HoYoverse** : Pour le jeu Genshin Impact
- **Community** : Pour les données et feedbacks
- **Contributors** : Pour l'amélioration continue du projet

---

**🌟 Version Actuelle : 2.0.0**
**📅 Dernière Mise à Jour : Janvier 2026**
**👨‍💻 Développeur : FabRasoloarinala84**

---

*Ce projet est une création de fan et n'est pas affilié à miHoYo/HoYoverse. Tous les personnages et contenus appartiennent à leurs créateurs respectifs.*
