## 1. Dépendances

- [ ] 1.1 Ajouter `expo-sharing` et `expo-document-picker` aux dépendances et déclarer `expo-file-system` directement (déjà présent via `expo`)
- [ ] 1.2 Vérifier que l'installation ne casse pas `npm ci` (lockfile synchronisé)

## 2. Format et logique pure

- [ ] 2.1 Créer `src/lib/backup.ts` avec `serializeBackup(codes, appVersion)` produisant `{ format: 'meky.codes', version: 1, exportedAt, appVersion, codes }`
- [ ] 2.2 Ajouter `parseBackup(raw)` : JSON valide, `format`, `version` connue, tableau `codes`, validation de chaque code, rejet complet sinon
- [ ] 2.3 Ajouter `mergeCodes(existing, incoming)` : déduplication par `id`, `updatedAt` le plus récent gagne, compteurs `added`/`updated`/`ignored`, idempotence
- [ ] 2.4 Vérifier que `pinned` et les variables sont conservés tels quels

## 3. Stockage en masse

- [ ] 3.1 Ajouter `replaceAllCodes(codes)` dans `src/storage/storage.ts`
- [ ] 3.2 Ajouter `mergeCodes(incoming)` dans le stockage en réutilisant la fonction pure et en écrivant le résultat

## 4. Écran Sauvegarde

- [ ] 4.1 Créer `app/backup.tsx` avec le bouton « Exporter », l'avertissement de confidentialité et l'écriture du fichier dans le cache via `expo-file-system`
- [ ] 4.2 Ouvrir la feuille de partage Android via `expo-sharing` avec le nom `meky-backup-AAAA-MM-JJ.json`
- [ ] 4.3 Ajouter le bouton « Importer » avec `expo-document-picker` (`copyToCacheDirectory`) et lecture du fichier sélectionné
- [ ] 4.4 Afficher l'aperçu (nombre de codes, date d'export) avant confirmation
- [ ] 4.5 Proposer « Fusionner » / « Remplacer » / « Annuler » si le carnet n'est pas vide, import direct sinon
- [ ] 4.6 Afficher le résumé `ajoutés / mis à jour / ignorés` après import
- [ ] 4.7 Afficher des alertes explicites pour fichier invalide, version inconnue ou erreur de lecture, sans modifier les données
- [ ] 4.8 Ajouter l'entrée « Sauvegarde » dans le `headerRight` de la Home

## 5. Tests

- [ ] 5.1 Ajouter `src/lib/__tests__/backup.test.ts` : sérialisation, parsing valide, JSON invalide, format/version inconnus, code invalide, fusion (ajout/mise à jour/ignoré), idempotence
- [ ] 5.2 Étendre les tests de stockage pour `replaceAllCodes` et `mergeCodes` (favoris préservés)

## 6. Validation

- [ ] 6.1 `npm test` — tous les tests passent
- [ ] 6.2 `npx tsc --noEmit` — types OK
- [ ] 6.3 `openspec validate add-code-backup --strict` — delta valide
- [ ] 6.4 Nouveau build EAS (modules natifs ajoutés) et vérification manuelle sur appareil : export, import fusion, import remplacement, fichier invalide
