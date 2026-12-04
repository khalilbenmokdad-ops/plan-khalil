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
