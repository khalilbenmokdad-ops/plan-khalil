# Plan Khalil

Application web installable (PWA) de coaching street workout, développée pour mon programme de transformation physique.

## Fonctionnalités

- **Aujourd'hui** : séance du jour et checklist quotidienne (eau, repas protéinés, zéro sucre, posture).
- **Mode coach** : un exercice à la fois, illustrations animées en SVG, minuteur de repos automatique, saisie des répétitions et comparaison avec la séance précédente.
- **Nutrition** : cibles caloriques et protéines, journée type, liste de courses.
- **Suivi** : courbe de poids, records, grille de régularité, export / import des données en JSON.
- Fonctionne **hors connexion** (service worker) et s'installe sur l'écran d'accueil.

## Technique

- HTML, CSS et JavaScript sans framework, dans un seul fichier.
- Illustrations des exercices générées en SVG par cinématique (angles et cinématique inverse à deux segments).
- Données stockées localement (`localStorage`), export JSON via l'API Web Share.
- Hébergement : GitHub Pages.

## Crédits

Illustrations des exercices : [Everkinetic](https://github.com/everkinetic/data), sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Les fichiers du dossier `ex/` sont redistribués sans modification sous la même licence. Les photos `ex/ph-*` viennent de [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) (domaine public, Unlicense). Décors et personnage de l'aventure (`ex/w1-3.jpg`, `ex/walk.png`, `ex/cheer.png`) : [Kenney](https://kenney.nl), licence CC0. Images des aliments et icônes (`ex/food/`, `ex/ui/`) : [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) de Microsoft, licence MIT (Copyright (c) Microsoft Corporation).
