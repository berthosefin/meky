## Context

Voir `proposal.md - Why`. État actuel :

- `docs/index.html:313` cible `https://github.com/berthosefin/meky/releases/latest/download/meky.apk` : lien stable, résolu aujourd'hui vers la release `v1.3.0` (08/12), asset de 61 039 168 octets (sha256 `02a815fe…`).
- `app.json` porte `version: 1.3.0` et `android.versionCode: 5`. Dans `docs/index.html`, les traductions affichent `1.3.0` mais le texte statique de secours est resté à `1.0.0`.
- Procédure README : bump version + libellé, commit/push, build, publication d'un asset nommé exactement `meky.apk`, vérification du lien.
- Précédent (`app-size-optimization`) : les rebuilds remplaçaient l'asset sur la release existante sans bump. À conserver comme référence mais écarté ici.
- Le build EAS d'aujourd'hui (`c1e6e9ff-…`) est en profil `preview`, version `1.3.0`, distribution interne : il sert au test sur appareil, pas à la publication.

Contraintes : aucun changement applicatif ni de spec, aucune nouvelle dépendance, lien de téléchargement public inchangé, GitHub Pages sert `docs/`.

## Goals / Non-Goals

**Goals :**

- Faire servir par le site un APK contenant la correction des placeholders et du détail.
- Offrir un chemin de mise à jour aux installations `v1.3.0` existantes.
- Garder le lien de téléchargement stable et tracer la release par l'ID de build EAS.

**Non-Goals :**

- Modifier le comportement de l'app ou le contenu bilingue de la landing au-delà du numéro de version.
- Changer le lien du bouton de téléchargement, le profil EAS ou la configuration de build.
- Publier sur Google Play.
- Retoucher la change déjà archivée.

## Decisions

**1. Bump `v1.3.1` / `versionCode 6` plutôt que remplacer l'asset sur `v1.3.0`.**
Un asset remplacé sous la même version ne déclenche pas de mise à jour pour les installs existantes (versionCode identique). Alternative écartée : la convention des précédents rebuilds (remplacement sans bump), adaptée à un changement de configuration de build mais pas à un bugfix visible.

**2. Nouveau build EAS après le bump, sans réutiliser le build du jour.**
Le build `c1e6e9ff-…` embarque la version `1.3.0` : le publier sous `v1.3.1` créerait un décalage entre la version annoncée et la version dans l'app. Alternative écartée : renommer l'APK actuel.

**3. Notes de release traçables.**
Elles mentionnent l'ID du build EAS et la liste des correctifs (convention du repo), pour pouvoir relier l'APK publié au code source.

**4. Vérification sans téléchargement manuel complet.**
Contrôle HTTP 200 de `releases/latest/download/meky.apk` puis comparaison `content-length` / sha256 avec l'artefact local. Cela prouve que le lien résout vers le nouvel asset.

**5. `skip_specs: true`.**
Opération pure de build et de publication : aucun comportement observable ne change, aucune spec n'est modifiée.

## Risks / Trade-offs

- **[Risque]** Le build testé par l'utilisateur est `v1.3.0`, le build publié sera `v1.3.1`. → Mitigation : même contenu source à l'exception des champs de version ; le build final est vérifié par empreinte.
- **[Risque]** Libellé statique `1.0.0` oublié dans `docs/index.html`. → Mitigation : tâche explicite couvrant traductions FR/EN et texte de secours.
- **[Risque]** Délai de cache sur `releases/latest`. → Mitigation : vérification via `gh release view` + HTTP, et rafraîchissement forcé côté navigateur si besoin.
- **[Risque]** Nom d'asset erroné empêchant le lien de résoudre. → Mitigation : nom exact `meky.apk` imposé, vérifié après publication.
- **[Risque]** Publication GitHub externe et difficile à annuler. → Mitigation : validation explicite de l'utilisateur avant publication.

## Migration Plan

Déploiement : bump → push → build EAS → release `v1.3.1` → vérification du lien. Rollback : retirer la release fautive et restaurer l'asset de `v1.3.0`, ou annuler le bump ; la change archivée reste intacte.
