## Why

L'interface de l'application est entièrement en français codé en dur, alors que le site de distribution est déjà bilingue FR/EN. Les utilisateurs anglophones ne peuvent pas utiliser l'app dans leur langue, et les libellés sont dispersés dans les écrans, ce qui rend toute évolution coûteuse.

## What Changes

- Introduire une **couche i18n légère maison** (dictionnaires FR/EN + contexte React), sans librairie externe.
- Extraire **toutes les chaînes visibles** de l'app : Home, formulaire, exécution, calculateur de frais, états vides, alertes et messages d'erreur.
- **Détecter la langue** de l'appareil via `expo-localization` : français si l'appareil est en français, **anglais uniquement si l'appareil est en anglais**, sinon **fallback français** (comportement actuel préservé).
- Ajouter une **bascule manuelle FR/EN** accessible depuis le header, dont le choix est **persisté** dans MMKV et prioritaire sur la détection.
- Mettre à jour les textes dynamiques (noms de codes, compteurs, dates) via une interpolation simple.
- **Ne pas modifier le site** : sa logique bilingue et son fallback français restent inchangés.

## Capabilities

### New Capabilities
- `app-i18n`: interface bilingue FR/EN de l'application, détection de la langue de l'appareil avec fallback français, bascule manuelle persistée et externalisation des chaînes.

### Modified Capabilities
- *Aucune* (`public-distribution` reste inchangée, le site garde son fallback français)

## Impact

- `src/i18n/` (nouveau) : dictionnaires `fr`/`en`, provider, hook `useI18n`, résolution de langue.
- Tous les écrans et composants affichant du texte (`app/*.tsx`, `src/components/*`).
- `src/storage/storage.ts` ou une petite couche dédiée pour persister la langue choisie.
- Dépendance : `expo-localization` (petit module natif).
- `openspec/specs/app-i18n/spec.md` (nouvelle capability).
- Tests unitaires sur la résolution de langue, l'interpolation et la persistance du choix.
