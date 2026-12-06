## Why

Aujourd'hui la Home trie les codes uniquement par date de création (`listCodes`), sans recherche ni mise en avant. Dès que le carnet dépasse une quinzaine de codes, les codes utilisés au quotidien sont noyés dans la liste et il faut la parcourir à la main pour retrouver une opération précise.

## What Changes

- Ajouter une **barre de recherche** au-dessus de la liste de la Home : filtrage insensible à la casse sur le **nom** et la **formule**, mise à jour à la frappe, sans nouvel écran.
- Ajouter la possibilité d'**épingler des codes favoris** : action de bascule (épingler / désépingler) sur chaque carte, persistée localement.
- Modifier l'**ordre d'affichage** : les codes épinglés apparaissent en premier, puis les autres, chaque groupe restant trié par date de création (comportement existant).
- Ajouter un **état vide de recherche** distinct : quand un filtre ne renvoie aucun code, afficher un message clair et une action pour effacer la recherche (au lieu de l'état vide « aucun code enregistré »).
- Rétrocompatibilité des données : les codes existants sans champ d'épinglage sont lus comme non épinglés, sans migration destructive.

## Capabilities

### New Capabilities
- *Aucune* (pas de nouvelle capability)

### Modified Capabilities
- `ussd-code-management`: l'exigence « Lister les codes enregistrés » évolue pour inclure la recherche, l'épinglage des favoris, l'ordre d'affichage favoris-d'abord et l'état vide de recherche.

## Impact

- `src/types.ts` — nouveau champ `pinned` sur `UssdCode`.
- `src/storage/storage.ts` — tri favoris-d'abord puis `createdAt`, et bascule d'épinglage persistée.
- `app/index.tsx` — barre de recherche, filtrage, bouton d'épinglage et état vide de recherche.
- `openspec/specs/ussd-code-management/spec.md` — delta des exigences de liste.
- Tests : extension de la couverture du stockage (tri + épinglage, compatibilité des données existantes).
