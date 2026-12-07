## Context

Voir `proposal.md` — Why. État actuel utile au design :

- Le carnet vit dans une seule clé MMKV `ussd.codes` sous forme d'un tableau JSON (`src/storage/storage.ts`). `UssdCode` contient `id`, `name`, `code`, `variables`, `createdAt`, `updatedAt`, `pinned?`.
- Aucune API de fichiers n'est utilisée aujourd'hui. `expo-file-system` est déjà présent en dépendance transitive d'`expo`; `expo-sharing` et `expo-document-picker` sont absents.
- L'app est hors-ligne et sans backend : le fichier est la seule frontière avec l'extérieur.
- La Home recharge la liste via `useFocusEffect`, ce qui suffit à refléter un import au retour sur l'écran.

## Goals / Non-Goals

**Goals:**
- Exporter tout le carnet dans un JSON versionné et lisible.
- Importer avec validation stricte, aperçu, choix Fusionner/Remplacer et résumé.
- Garantir l'atomicité et l'idempotence de la fusion.
- Conserver les favoris et les dates.

**Non-Goals:**
- Chiffrement du fichier ou gestion de mot de passe.
- Synchronisation cloud, compte utilisateur ou sauvegarde automatique.
- Export/import d'un seul code (partage unitaire).
- Import de formats externes (CSV, autres apps).

## Decisions

### D1 — Format de sauvegarde versionné
Schéma v1 :

```json
{
  "format": "meky.codes",
  "version": 1,
  "exportedAt": "2026-12-06T12:00:00.000Z",
  "appVersion": "1.1.0",
  "codes": [ /* UssdCode[] */ ]
}
```

- `format` et `version` permettent d'évoluer (ajout futur de `lastValues`, d'historique) sans casser les anciens fichiers.
- `appVersion` est informatif ; il ne conditionne pas l'import.
- Alternative rejetée : exporter le tableau brut — impossible à versionner ou à distinguer d'un JSON quelconque.

### D2 — Validation stricte, tout ou rien
- `parseBackup(raw: string)` (logique pure dans `src/lib/backup.ts`) vérifie : JSON valide, `format === "meky.codes"`, `version` connue (`1`), `codes` tableau.
- Chaque code est validé (id/nom/formule chaînes non vides, variables tableau, timestamps numériques, `pinned` booléen optionnel).
- Un seul élément invalide ⇒ rejet complet du fichier. Pas d'import partiel, pas d'écriture avant validation intégrale.
- Alternative rejetée : importer les codes valides et ignorer les autres — plus permissif mais imprévisible et plus difficile à expliquer.

### D3 — Fusion par identifiant, la version la plus récente gagne
- Fusion : indexer l'existant par `id`; un code importé absent est ajouté ; un code présent est remplacé seulement si `incoming.updatedAt > existing.updatedAt`, sinon ignoré.
- Compteurs retournés : `added`, `updated`, `ignored`.
- Importer deux fois le même fichier ⇒ `added = 0`, `updated = 0` au second passage.
- Remplacement : écrire directement le tableau importé (après validation).
- Alternative rejetée : déduplication par nom/formule — trop fragile (renommages légitimes, mêmes formules).

### D4 — Fichiers via expo-file-system, partage et sélection via les modules Expo
- Export : écrire le JSON dans le répertoire cache de l'app (`meky-backup-YYYY-MM-DD.json`), puis `Sharing.shareAsync(uri, { mimeType: 'application/json', dialogTitle: '...' })`.
- Import : `DocumentPicker.getDocumentAsync({ type: 'application/json', copyToCacheDirectory: true })`, puis lecture du contenu et passage à `parseBackup`.
- `expo-file-system` est ajouté en dépendance directe (déjà présent transitivement), `expo-sharing` et `expo-document-picker` sont ajoutés.
- Alternative rejetée : écrire directement dans le stockage public — nécessiterait des permissions de stockage et sortirait du modèle SAF d'Android.

### D5 — Écran Sauvegarde et parcours d'import
- Nouvel écran `app/backup.tsx`, accessible depuis une icône `archive-outline` dans le `headerRight` de la Home (à côté du calculateur).
- Export : bouton unique + avertissement de confidentialité.
- Import : sélection → parse/validation → `Alert` d'aperçu (N codes, date) → si carnet non vide, `Alert` à trois choix (Fusionner / Remplacer / Annuler) → écriture → résumé.
- Les erreurs sont des `Alert` explicites ; aucun état partiel n'est laissé.
- Alternative rejetée : intégrer l'import dans la Home — charge visuelle et risque de confusion avec la recherche.

### D6 — Opérations de stockage en masse
- Ajouter `replaceAllCodes(codes)` et `mergeCodes(codes)` dans `src/storage/storage.ts`, en réutilisant `writeAll`.
- `mergeCodes` applique la règle D3 et retourne les compteurs.
- La logique de comparaison pure peut vivre dans `src/lib/backup.ts` pour être testée sans MMKV.

### D7 — Tests
- `src/lib/__tests__/backup.test.ts` : sérialisation, parsing valide, JSON invalide, format inconnu, version inconnue, code invalide, fusion (ajout/mise à jour/ignoré), idempotence.
- Tests de stockage : `replaceAllCodes`, `mergeCodes`, préservation de `pinned`.

## Risks / Trade-offs

- [Risk] Fichier JSON en clair contenant des numéros/montants → avertissement explicite à l'export ; pas de chiffrement en v1, assumé.
- [Risk] Collision d'`id` entre appareils → ids générés avec timestamp + aléatoire ; en cas de collision, la règle `updatedAt` tranche et le risque reste négligeable.
- [Risk] Fichier volumineux ou JSON malformé bloquant l'UI → parse synchrone acceptable pour un carnet personnel ; validation avant écriture limite l'impact.
- [Risk] URI `content://` du document picker non lisible directement → `copyToCacheDirectory: true` garantit un fichier local lisible.
- [Trade-off] Pas d'export unitaire : le fichier complet est plus simple et couvre le vrai besoin (sauvegarde/migration).

## Migration Plan

- Aucune migration de données.
- Ajout de dépendances Expo ⇒ nouveau build natif (EAS) nécessaire, pas de mise à jour OTA seule.
- Rollback : retirer l'écran et les modules ; les fichiers exportés restent lisibles par une version ultérieure.
