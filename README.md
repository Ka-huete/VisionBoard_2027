# Vision Board 2027 - V1.1.0

## Installation GitHub Pages
Décompresser le ZIP, puis importer à la racine du dépôt GitHub : `index.html`, `style.css`, `app.js`, `assets/`, `README.md`. Utiliser Pages > Deploy from a branch > main > /(root).

## Mise à jour depuis V1.0.0
**Avant de remplacer les fichiers, ouvrir la V1.0.0 dans le navigateur habituel et exporter une sauvegarde JSON.** Ne pas supprimer les données du navigateur. La V1.1 utilise la même clé `localStorage` et le même format de données (version 1). Une sauvegarde JSON de V1.0.0 peut être réimportée depuis Paramètres.

## Données personnelles
Ne jamais publier de fichier JSON contenant les objectifs, revenus ou performances personnels dans le dépôt GitHub. Les données de chaque utilisateur restent locales à son navigateur. Aucune synchronisation entre appareils.

## Fonctions présentes
Accueil illustré, objectifs créables/modifiables/archivables, actions et calendrier mensuel, saisie de performances, opérations financières prévues/réalisées, bilans à cocher, export/import JSON avec confirmation.

## Limites restant à traiter avant version finale
Récurrences automatiques, sous-objectifs hiérarchiques, récompenses dédiées, graphiques historiques, bilan mensuel automatisé, suivi de soldes par enveloppe, tests E2E sur navigateur réel et PWA installable. Ne pas considérer cette version comme un registre financier certifié.

## Contrôles
`node --check app.js` : syntaxe JS. Vérification structurelle ZIP et liens des ressources. Tests sur navigateur réel non exécutés dans cet environnement.

## Illustrations
Visual in this file was generated with Microsoft Copilot.
