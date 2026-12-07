## Why

Les codes USSD sont stockés uniquement dans le MMKV de l'appareil. Une désinstallation, un changement de téléphone ou une réinitialisation efface définitivement le carnet, sans aucun moyen de le sauvegarder ni de le transférer. Le risque augmente à mesure que le carnet grossit (recherche, favoris, calculateur).

## What Changes

- Ajouter un **écran « Sauvegarde »** accessible depuis la Home, avec deux actions : **Exporter** et **Importer**.
- **Exporter** tous les codes dans un fichier JSON versionné (`meky-backup-AAAA-MM-JJ.json`), ouvert via la feuille de partage Android (stockage local, Drive, mail…). Aucun envoi automatique.
- **Importer** un fichier de sauvegarde via le sélecteur de documents Android, avec validation stricte du format avant toute écriture.
- Proposer explicitement **Fusionner** ou **Remplacer** lorsque le carnet n'est pas vide ; en fusion, dédupliquer par identifiant et conserver la version la plus récente (`updatedAt`).
- Afficher un **aperçu** avant import (nombre de codes, date d'export) puis un **résumé** après (ajoutés / mis à jour / ignorés).
- Préserver l'épinglage des favoris dans l'export et l'import.
- Refuser proprement un fichier invalide, corrompu ou d'une version inconnue, sans modifier les données existantes.
- Avertir l'utilisateur que le fichier contient des données personnelles (numéros, montants) en clair.

## Capabilities

### New Capabilities
- `ussd-code-backup`: export et import du carnet de codes USSD dans un fichier JSON local versionné, avec validation, fusion ou remplacement, et préservation des favoris.

### Modified Capabilities
- *Aucune* (le CRUD et l'exécution des codes ne changent pas)

## Impact

- `app/backup.tsx` (nouvel écran) et entrée dans le header de la Home.
- `src/lib/backup.ts` (nouveau) : sérialisation, parsing, validation, fusion — logique pure testable.
- `src/storage/storage.ts` : opérations en masse (remplacer tout le carnet, fusionner).
- Dépendances : `expo-sharing` et `expo-document-picker` (`expo-file-system` est déjà présent via `expo`).
- `openspec/specs/ussd-code-backup/spec.md` (nouvelle capability).
- Tests unitaires sur le format, la validation et la fusion.
