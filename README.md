# Awesome Components

Une application Angular démontrant des composants avancés avec Angular Material.

## Technologies utilisées

- Angular 19
- Angular Material
- RxJS
- JSON Server

## Démarrage

### Prérequis
- Node.js
- Angular CLI
- JSON Server

### Installation
```bash
npm install
```

### Lancer l'application
**Terminal 1 - Backend :**
```bash
json-server --watch db.json --port 3000
```

**Terminal 2 - Frontend :**
```bash
ng serve -o
```

Ouvrez `http://localhost:4200`

## Fonctionnalités

### 1. Social Media
![Social Media](screenshots/social-media.png)
- Affichage des posts avec images
- Système de commentaires avec animations
- Pipe personnalisés (timeAgo, shorten, username)

### 2. Complex Form
![Complex Form](screenshots/complex-form.png)
- Formulaire réactif complexe
- Validation croisée des champs
- Affichage conditionnel Email/Téléphone
- Validators personnalisés

### 3. Reactive State
![Reactive State](screenshots/reactive-state.png)
- State management réactif avec BehaviorSubjects
- Recherche en temps réel
- Stratégie OnPush
- CRUD optimiste/pessimiste
