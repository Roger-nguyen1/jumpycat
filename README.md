# 🐱 Cat Runner - Jeu Electron

Un jeu de type "runner" inspiré du jeu Chrome offline, créé avec Electron.js, mettant en vedette un adorable chat orange !

## 📋 Description

Contrôlez un chat mignon qui doit éviter des obstacles (cactus, rochers, oiseaux) en sautant. Le score augmente au fur et à mesure que vous survivez, et la difficulté devient progressivement plus élevée !

## 🎮 Fonctionnalités

- ✅ Chat orange animé avec détails (oreilles, moustaches, coussinets, rayures)
- ✅ Obstacles variés (cactus, rochers, oiseaux)
- ✅ Système de score avec meilleur score sauvegardé
- ✅ Difficulté progressive et équilibrée (vitesse et fréquence des obstacles)
- ✅ Graphismes colorés et mignons
- ✅ Décor animé avec nuages et sol
- ✅ Interface moderne et responsive
- ✅ Difficulté ajustée pour être accessible dès le début

## 🚀 Installation

1. Assurez-vous d'avoir Node.js installé sur votre système
2. Installez les dépendances :

```bash
npm install
```

## 🎯 Lancement du jeu

Pour lancer le jeu en mode normal :

```bash
npm start
```

Pour lancer en mode développement (avec DevTools) :

```bash
npm run dev
```

## 📦 Build de l'application (Windows)

Pour créer un exécutable Windows :

### Option 1 : Build complet avec installateur
```bash
npm run build
```

Cela créera :
- Un **installateur NSIS** (`.exe`) dans le dossier `dist/`
- Une **version portable** (`.exe`) qui ne nécessite pas d'installation

### Option 2 : Build rapide (sans compression)
```bash
npm run build:dir
```

Cela créera une version non compressée dans `dist/win-unpacked/` pour tester rapidement.

### Fichiers générés

Après le build, vous trouverez dans le dossier `dist/` :
- `Cat Runner Setup X.X.X.exe` - Installateur complet
- `Cat Runner X.X.X.exe` - Version portable (pas d'installation requise)
- `win-unpacked/` - Version décompressée pour tests

**Note :** Si vous n'avez pas d'icône personnalisée, l'application utilisera l'icône par défaut d'Electron. Pour ajouter une icône personnalisée, placez un fichier `icon.ico` (256x256px) à la racine du projet.

## 🎮 Contrôles

- **ESPACE** ou **↑** : Faire sauter le chat / Démarrer le jeu
- **R** : Recommencer après une défaite

## 📊 Système de difficulté

- Vitesse initiale réduite pour un démarrage en douceur
- La vitesse du jeu augmente tous les 80 points (au lieu de 50)
- La fréquence d'apparition des obstacles augmente progressivement
- Trois types d'obstacles avec des hauteurs différentes

## 🏆 Score

- Le score augmente automatiquement pendant que vous jouez
- Le meilleur score est sauvegardé localement
- Essayez de battre votre record !

## 🛠️ Technologies utilisées

- **Electron.js** : Framework pour application desktop
- **HTML5 Canvas** : Rendu graphique du jeu
- **JavaScript** : Logique du jeu
- **CSS3** : Interface utilisateur
- **electron-builder** : Création d'exécutables

## 📝 Structure du projet

```
cat-runner-electron/
├── main.js          # Point d'entrée Electron
├── preload.js       # Script de préchargement
├── index.html       # Interface HTML
├── game.js          # Logique du jeu
├── styles.css       # Styles CSS
├── package.json     # Configuration npm
└── dist/            # Dossier de build (généré)
```

## 🎨 Personnalisation

Vous pouvez facilement personnaliser le jeu en modifiant les variables dans `game.js` :
- `gameSpeed` : Vitesse initiale du jeu (défaut: 4)
- `obstacleSpawnRate` : Fréquence d'apparition des obstacles (défaut: 120)
- `cat.jumpPower` : Puissance du saut (défaut: -14)
- `cat.gravity` : Force de gravité (défaut: 0.7)

Amusez-vous bien ! 🎮
