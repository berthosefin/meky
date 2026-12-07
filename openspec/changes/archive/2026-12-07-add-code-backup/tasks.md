## 1. Dépendances

- [x] 1.1 Ajouter `expo-sharing` et `expo-document-picker` aux dépendances et déclarer `expo-file-system` directement (déjà présent via `expo`)
- [x] 1.2 Vérifier que l'installation ne casse pas `npm ci` (lockfile synchronisé)

## 2. Format et logique pure

- [x] 2.1 Créer `src/lib/backup.ts` avec `serializeBackup(codes, appVersion)` produisant `{ format: 'meky.codes', version: 1, exportedAt, appVersion, codes }`
- [x] 2.2 Ajouter `parseBackup(raw)` : JSON valide, `format`, `version` connue, tableau `codes`, validation de chaque code, rejet complet sinon
- [x] 2.3 Ajouter `mergeCodes(existing, incoming)` : déduplication par `id`, `updatedAt` le plus récent gagne, compteurs `added`/`updated`/`ignored`, idempotence
- [x] 2.4 Vérifier que `pinned` et les variables sont conservés tels quels

## 3. Stockage en masse

- [x] 3.1 Ajouter `replaceAllCodes(codes)` dans `src/storage/storage.ts`
- [x] 3.2 Ajouter `mergeCodes(incoming)` dans le stockage en réutilisant la fonction pure et en écrivant le résultat

## 4. Écran Sauvegarde

- [x] 4.1 Créer `app/backup.tsx` avec le bouton « Exporter », l'avertissement de confidentialité et l'écriture du fichier dans le cache via `expo-file-system`
- [x] 4.2 Ouvrir la feuille de partage Android via `expo-sharing` avec le nom `meky-backup-AAAA-MM-JJ.json`
- [x] 4.3 Ajouter le bouton « Importer » avec `expo-document-picker` (`copyToCacheDirectory`) et lecture du fichier sélectionné
- [x] 4.4 Afficher l'aperçu (nombre de codes, date d'export) avant confirmation
- [x] 4.5 Proposer « Fusionner » / « Remplacer » / « Annuler » si le carnet n'est pas vide, import direct sinon
- [x] 4.6 Afficher le résumé `ajoutés / mis à jour / ignorés` après import
- [x] 4.7 Afficher des alertes explicites pour fichier invalide, version inconnue ou erreur de lecture, sans modifier les données
- [x] 4.8 Ajouter l'entrée « Sauvegarde » dans le `headerRight` de la Home

## 5. Tests

- [x] 5.1 Ajouter `src/lib/__tests__/backup.test.ts` : sérialisation, parsing valide, JSON invalide, format/version inconnus, code invalide, fusion (ajout/mise à jour/ignoré), idempotence
- [x] 5.2 Étendre les tests de stockage pour `replaceAllCodes` et `mergeCodes` (favoris préservés)

## 6. Validation

- [x] 6.1 `npm test` — tous les tests passent
- [x] 6.2 `npx tsc --noEmit` — types OK
- [x] 6.3 `openspec validate add-code-backup --strict` — delta valide
- [ ] 6.4 Nouveau build EAS (modules natifs ajoutés) et vérification manuelle sur appareil : export, import fusion, import remplacement, fichier invalide — **en attente** : build `a234083d-447f-4b0b-acce-004bdedb1d18` IN_QUEUE sur la file gratuite ; vérification manuelle N/A (aucun appareil ici)
