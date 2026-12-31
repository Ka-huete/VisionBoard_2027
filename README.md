# Vision Board 2027 — V1.2.0

## Mise à jour sans perte de données
1. Dans la V1.1 actuellement publiée, ouvrir **Paramètres > Exporter JSON** et conserver la sauvegarde ailleurs que sur GitHub.
2. Décompresser ce ZIP, puis remplacer à la racine du dépôt GitHub les fichiers `index.html`, `style.css`, `app.js`, `README.md` et le dossier `assets/`. Ne pas effacer le stockage du navigateur.
3. Vérifier que GitHub Pages publie la nouvelle version.
4. Dans le même navigateur, les données V1.1 sont relues avec la même clé `vision-board-2027-v1`. Si nécessaire, utiliser **Paramètres > Importer JSON** pour restaurer la sauvegarde.
5. Ne jamais publier les sauvegardes JSON personnelles sur GitHub.

## Fonctionnalités
- Vision Board illustré, objectifs personnalisables et archivables.
- Sous-objectifs à cocher, récompenses associées aux objectifs.
- Actions, calendrier mensuel, récurrences journalières/hebdomadaires/mensuelles/trimestrielles/semestrielles/annuelles et suivi de chaque occurrence.
- Historique des mesures et comparaison des temps sur 10 km.
- Dépenses, revenus, épargne, investissements, budgets par objectif, distinction prévu/réalisé.
- Bilans hebdomadaires et mensuels à checklist libre.
- Export/import JSON compatible V1.0 et V1.1, avec confirmation avant remplacement.

## Limites à connaître
- Stockage local au navigateur, sans synchronisation entre appareils ni compte.
- Les récurrences génèrent des occurrences virtuelles, sans notifications. Pour une récurrence mensuelle le 31, les mois sans 31 n'ont pas d'occurrence.
- Les graphiques restent simples ; pas de calcul de solde bancaire ni de rapprochement automatique.
- L'historique de modifications détaillé, les récurrences de versements financières et les tests E2E sur un vrai navigateur restent à compléter avant de qualifier l'application de pleinement fiable.
- Les opérations prévues ne sont jamais considérées comme réalisées automatiquement.

## Contrôles techniques
- `node --check app.js`.
- `node test_logic.js` : cas de récurrences.
- ZIP et ressources contrôlés.
- Les tests sur GitHub Pages et appareils réels restent à réaliser.

## Sources des illustrations
Visual in this file was generated with Microsoft Copilot.

## Correctif V1.2.1
- Les étapes sont désormais affichées sous leur objectif avec case à cocher.
- L'onglet actif est conservé lors d'un rechargement dans le même onglet du navigateur (`sessionStorage`).
- Même clé et même format `localStorage` : aucune migration de données nécessaire.
