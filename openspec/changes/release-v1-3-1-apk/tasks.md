## 1. Version et landing

- [x] 1.1 Bump `app.json` : `expo.version` `1.3.0` → `1.3.1` et `expo.android.versionCode` `5` → `6`
- [x] 1.2 Mettre à jour `version.label` en FR et EN dans `docs/index.html` ainsi que le texte statique de secours resté à `1.0.0`
- [ ] 1.3 Commiter et pousser sur `main` pour que GitHub Pages republie `docs/`

## 2. Build EAS de la v1.3.1

- [ ] 2.1 Lancer `eas build -p android --profile preview --non-interactive` après le bump et noter l'ID du build
- [ ] 2.2 Télécharger l'artefact, noter sa taille et son sha256, et confirmer qu'il porte la version `1.3.1`

## 3. Release et vérification

- [ ] 3.1 Créer la release GitHub `v1.3.1` avec un asset nommé exactement `meky.apk`, des notes contenant l'ID du build EAS et les correctifs (placeholders par nom de variable, rafraîchissement du détail après édition)
- [ ] 3.2 Vérifier que `releases/latest/download/meky.apk` résout vers la `v1.3.1` (HTTP 200, `content-length` et sha256 cohérents avec l'artefact local)
- [ ] 3.3 Faire confirmer par l'utilisateur le téléchargement depuis le site, puis archiver la change
