# Develop : pont de stockage IndexedDB
Ce lot est un checkpoint technique pour la branche `develop`, pas une version publique.
- Ouvrir l'application via un serveur local ou GitHub Pages (origine HTTPS), pas en `file://`.
- Les donnees utilisateur restent locales au navigateur.
- `localStorage` est conserve pour compatibilite et journal de reprise.
- `IndexedDB` conserve un instantane controle par relecture.
- Les scripts de tests sont dans `tests/`.
- Ne jamais ajouter de sauvegarde JSON personnelle au depot.
