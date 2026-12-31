# Vision Board 2027 - Etat du projet

## Reference disponible
- Source recue : app.js, index.html, style.css, README.md, test_logic.js et illustration hero.png.
- Code de base : format de donnees V1 (`vision-board-2027-v1` dans localStorage).
- Version publiee annoncee par l'utilisateur : V1.2.1. Le README indique V1.2.0 avec correctif V1.2.1.
- Etat GitHub : aucune branche ou aucun commit verifies depuis cet environnement.

## V2.0 : cahier des charges valide
- Objectif > sous-objectif > action > sous-action.
- Vue unique des donnees entre Vision Board, Objectifs, Calendrier, Progres, Budget, Bilans.
- Cartes compactes, illustrations pour tous les objectifs, bilans guides.
- Stockage cible IndexedDB, migration sure depuis V1.2.1, export/import JSON.
- Aucune perte de donnees, aucun service payant, aucune publication sans validation.

## Travaux historiques a reconstituer ou verifier
- Prototypes de migration V1->V2, projections, bilans et controle d'integrite : testes dans un ancien environnement, NON inclus dans cette archive faute de sources accessibles.
- Tests Chromium d'activation IndexedDB : resultats annonces dans l'historique, scripts non recuperes. Ne pas considerer comme tests reproductibles de cette archive.

## Prochaines actions
1. Enregistrer ce socle dans une branche develop sans toucher main.
2. Recuperer ou recreer les composants V2 et leurs tests dans le depot.
3. Tester migration reelle, sauvegarde/restauration, interruptions et non-regressions en navigateur.
4. Livrer V2.0 uniquement apres validation complete.

## Confidentialite
Ne jamais ajouter de sauvegarde JSON personnelle au depot.

## Develop - Raccordement IndexedDB (checkpoint technique)
- `storage-bridge.js` : copie IndexedDB des donnees V1 avec journal local de recuperation.
- `app.js` : chaque modification conserve localStorage puis declenche une ecriture IndexedDB ordonnee.
- Au demarrage : priorite au journal de reprise, puis localStorage, puis IndexedDB; aucune suppression de la cle historique.
- Tests Chromium : creation d'objectif, persistence IndexedDB, rechargement, recuperation sans localStorage, reprise du journal en attente : PASS.
- Test des recurrents V1 : 10 assertions PASS.
- **Limite** : stockage IndexedDB conserve encore le schema V1. Il s'agit du pont de compatibilite, pas encore du modele V2 normalise.
- **A faire** : bascule transactionnelle du modele V2, controle des echecs de quota/transaction, synchronisation des sauvegardes et tests multi-onglets. Ne pas publier sur main.
