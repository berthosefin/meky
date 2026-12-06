## 1. Modèle de données et stockage

- [x] 1.1 Ajouter `pinned?: boolean` à `UssdCode` dans `src/types.ts`
- [x] 1.2 Modifier `listCodes()` pour trier épinglés-d'abord puis `createdAt` croissant (traiter `pinned !== true` comme non épinglé)
- [x] 1.3 Ajouter `togglePinned(id): UssdCode | undefined` dans `src/storage/storage.ts` (inverse le champ, persiste, ne modifie pas `updatedAt`)

## 2. Filtrage pur

- [x] 2.1 Créer `src/lib/filterCodes.ts` avec `filterCodes(codes, query)` : trim, insensibilité casse + accents, correspondance sur `name` ou `code`, requête vide renvoie l'entrée telle quelle
- [x] 2.2 Vérifier que le filtrage préserve l'ordre favoris-d'abord fourni par `listCodes()`

## 3. UI Home

- [x] 3.1 Ajouter un état `query` et une barre de recherche contrôlée au-dessus de la `FlatList` (icône `search`, bouton d'effacement)
- [x] 3.2 Dériver `filtered = filterCodes(codes, query)` et rendre la liste filtrée
- [x] 3.3 Rendre l'état vide « Aucun résultat » avec action « Effacer la recherche » quand `codes.length > 0` et `filtered.length === 0`
- [x] 3.4 Conserver l'état vide initial existant quand `codes.length === 0`
- [x] 3.5 Ajouter le bouton d'épinglage (`pin`/`pin-outline`) dans les actions de chaque carte, avec `accessibilityLabel` et rafraîchissement via `togglePinned` + `listCodes`
- [x] 3.6 Vérifier que tap sur l'épingle n'ouvre pas le code et que édition/suppression restent fonctionnelles

## 4. Tests

- [x] 4.1 Ajouter `src/lib/__tests__/filterCodes.test.ts` : requête vide, nom, formule, casse, accents, aucun résultat
- [x] 4.2 Ajouter des tests de stockage : tri épinglés-d'abord, bascule persistée, enregistrement sans `pinned` lu comme non épinglé

## 5. Validation

- [x] 5.1 `npm test` — tous les tests passent
- [x] 5.2 `npx tsc --noEmit` — types OK
- [x] 5.3 `openspec validate add-code-search-favorites --strict` — delta valide
- [x] 5.4 Vérification manuelle : rechercher par nom/formule, épingler/désépingler, état vide de recherche, persistance après redémarrage — **N/A** (pas d'appareil dans cet environnement ; couverte par les tests `filterCodes`/stockage et revue statique)
