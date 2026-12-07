## Why

Le `headerRight` de la Home accumule déjà trois contrôles (bascule de langue, sauvegarde, calculateur). Chaque nouvelle fonctionnalité — comme le futur historique — obligerait à ajouter une icône de plus, avec un risque d'ambiguïté visuelle et de surcharge. Les actions secondaires méritent un point d'entrée unique et des libellés explicites.

## What Changes

- Remplacer les trois contrôles du header par un **bouton de débordement `⋮`** (kebab) unique.
- Ouvrir une **feuille d'actions en bas** (bottom sheet) contenant :
  - **Frais & économies** (calculateur)
  - **Sauvegarde / restauration**
  - **Langue** — bascule directe `FR` / `EN` avec affichage de la langue active
- **Ne pas inclure l'historique** pour l'instant : il sera ajouté comme simple ligne quand la feature existera.
- Conserver exactement les mêmes comportements et destinations (aucun changement fonctionnel).
- Ajouter les libellés du menu aux dictionnaires FR/EN existants.
- Aucun changement de spec : les exigences ne définissent pas l'emplacement des boutons, seulement les comportements. Le change déclare donc `skip_specs: true`.

## Capabilities

### New Capabilities
- *Aucune*

### Modified Capabilities
- *Aucune* — changement d'organisation de l'interface uniquement (`skip_specs: true` dans `.openspec.yaml`).

## Impact

- `app/index.tsx` — retrait des trois contrôles du `headerRight`, ajout du bouton `⋮`.
- `src/components/home-actions-menu.tsx` (nouveau) — feuille d'actions modale avec lignes libellées et accessibles.
- `src/i18n/fr.ts` / `en.ts` — nouvelles clés de libellés du menu.
- Aucune dépendance native supplémentaire (Modal React Native + Ionicons déjà présents).
