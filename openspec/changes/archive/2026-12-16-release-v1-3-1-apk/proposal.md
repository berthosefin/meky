## Why

Le site public sert encore l'APK de la release `v1.3.0` (08/12) : la correction des placeholders et du rafraîchissement du détail, archivée aujourd'hui, n'est pas dans le `meky.apk` téléchargé. Le build EAS du jour n'existe que sur EAS en distribution interne. Il faut publier une version corrigée avec un bump de version pour que le lien stable du site serve le correctif et que les installations `v1.3.0` puissent se mettre à jour.

## What Changes

- Bump `expo.version` de `1.3.0` vers `1.3.1` et `expo.android.versionCode` de `5` vers `6` dans `app.json`.
- Mettre à jour les libellés de version dans `docs/index.html` (traductions FR/EN et texte statique de secours resté à `1.0.0`).
- Rebuild EAS avec le profil `preview` et récupérer l'APK de la `v1.3.1`.
- Créer la release GitHub `v1.3.1` avec un asset nommé exactement `meky.apk`, et des notes incluant l'ID du build EAS et la liste des correctifs.
- Vérifier que `releases/latest/download/meky.apk` résout vers le nouvel asset (HTTP 200, taille et empreinte cohérentes).
- Commiter et pousser sur `main` pour que GitHub Pages republie `docs/`.

## Capabilities

### New Capabilities

*(aucune)*

### Modified Capabilities

*(aucune — `skip_specs: true` : opération de release et de build, aucun comportement de l'app ni du site ne change ; seule la version distribuée évolue.)*

## Impact

- `app.json` : version et versionCode.
- `docs/index.html` : libellés de version FR/EN et texte de secours.
- EAS Build : nouveau build `preview` ; release GitHub `v1.3.1` et son asset `meky.apk`.
- Aucun changement de code applicatif, aucune spec modifiée, lien de téléchargement du site inchangé.
