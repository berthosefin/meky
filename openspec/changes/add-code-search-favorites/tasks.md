## 1. Modèle de données et stockage

- [ ] 1.1 Ajouter `pinned?: boolean` à `UssdCode` dans `src/types.ts`
- [ ] 1.2 Modifier `listCodes()` pour trier épinglés-d'abord puis `createdAt` croissant (traiter `pinned !== true` comme non épinglé)
- [ ] 1.3 Ajouter `togglePinned(id): UssdCode | undefined` dans `src/storage/storage.ts` (inverse le champ, persiste, ne modifie pas `updatedAt`)

## 2. Filtrage pur

- [ ] 2.1 Créer `src/lib/filterCodes.ts` avec `filterCodes(codes, query)` : trim, insensibilité casse + accents, correspondance sur `name` ou `code`, requête vide renvoie l'entrée telle quelle
- [ ] 2.2 Vérifier que le filtrage préserve l'ordre favoris-d'abord fourni par `listCodes()`

## 3. UI Home

- [ ] 3.1 Ajouter un état `query` et une barre de recherche contrôlée au-dessus de la `FlatList` (icône `search`, bouton d'effacement)
- [ ] 3.2 Dériver `filtered = filterCodes(codes, query)` et rendre la liste filtrée
- [ ] 3.3 Rendre l'état vide « Aucun résultat » avec action « Effacer la recherche » quand `codes.length > 0` et `filtered.length === 0`
- [ ] 3.4 Conserver l'état vide initial existant quand `codes.length === 0`
- [ ] 3.5 Ajouter le bouton d'épinglage (`pin`/`pin-outline`) dans les actions de chaque carte, avec `accessibilityLabel` et rafraîchissement via `togglePinned` + `listCodes`
- [ ] 3.6 Vérifier que tap sur l'épingle n'ouvre pas le code et que édition/suppression restent fonctionnelles

## 4. Tests

- [ ] 4.1 Ajouter `src/lib/__tests__/filterCodes.test.ts` : requête vide, nom, formule, casse, accents, aucun résultat
- [ ] 4.2 Ajouter des tests de stockage : tri épinglés-d'abord, bascule persistée, enregistrement sans `pinned` lu comme non épinglé

## 5. Validation

- [ ] 5.1 `npm test` — tous les tests passent
- [ ] 5.2 `npx tsc --noEmit` — types OK
- [ ] 5.3 `openspec validate add-code-search-favorites --strict` — delta valide
- [ ] 5.4 Vérification manuelle : rechercher par nom/formule, épingler/désépingler, état vide de recherche, persistance après redémarrage
