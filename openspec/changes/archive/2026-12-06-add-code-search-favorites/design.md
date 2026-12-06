## Context

Voir `proposal.md` — Why. État actuel utile au design :

- `UssdCode` (`src/types.ts`) n'a aucun champ de favori ; `listCodes()` (`src/storage/storage.ts`) relit tout le JSON MMKV, trie par `createdAt` croissant et renvoie un tableau.
- La Home (`app/index.tsx`) charge les codes via `useFocusEffect`, rend une `FlatList` de `Card` et gère déjà édition/suppression sur chaque carte.
- Composants réutilisables : `Input` (`src/components/ui/input.tsx`), `EmptyState`, `Card`/`CardTitle`/`CodePreview`, icônes `Ionicons` via `useIconColor`.
- Pas de backend, pas de réseau : recherche et épinglage restent 100 % locaux et instantanés.

## Goals / Non-Goals

**Goals:**
- Ajouter une recherche locale nom + formule, sans nouvel écran ni dépendance.
- Ajouter un état d'épinglage persistant et un tri favoris-d'abord.
- Garder la compatibilité des données MMKV existantes (aucune migration destructive).
- Isoler la logique de filtrage dans une fonction pure testable.

**Non-Goals:**
- Catégories/tags, tri par fréquence d'usage, réorganisation manuelle (drag & drop).
- Modification du modèle d'exécution USSD, de la page d'édition ou de la landing.
- Synchronisation ou recherche distante.

## Decisions

### D1 — Champ `pinned` optionnel, normalisé à la lecture
- Ajouter `pinned?: boolean` à `UssdCode` plutôt qu'un champ obligatoire : les enregistrements existants restent valides sans migration.
- Le code applicatif traite `pinned !== true` comme non épinglé. Suppression d'un code inchangée.
- Alternative rejetée : obliger `pinned: boolean` et réécrire tous les enregistrements au démarrage — coût et risque inutiles.

### D2 — Tri et bascule dans la couche stockage
- `listCodes()` : tri stable `pinned` décroissant puis `createdAt` croissant, pour que les épinglés remontent sans casser l'ordre existant au sein de chaque groupe.
- Nouvelle fonction `togglePinned(id): UssdCode | undefined` : lit, inverse `pinned`, met à jour `updatedAt` (ou non — voir ci-dessous) et réécrit. Retourne le code modifié ou `undefined` si absent.
- Décision : la bascule **ne modifie pas** `updatedAt` (métadonnée de contenu, pas de préférence d'affichage) afin de ne pas fausser d'éventuels tris futurs ; seule la persistance de `pinned` change.
- Alternative rejetée : réutiliser `saveCode` depuis l'UI — obligerait l'écran à reconstruire l'objet complet et exposerait le risque d'écraser des champs.

### D3 — Filtrage pur et testable
- Extraire `filterCodes(codes, query)` dans `src/lib/filterCodes.ts` : trim de la requête, insensibilité à la casse et aux accents (`normalize('NFD')` + suppression des diacritiques), correspondance sur `name` **ou** `code`.
- Requête vide → renvoie l'entrée telle quelle (ordre conservé). La Home fait `filterCodes(listCodes(), query)` ; le tri restant dans le stockage, l'ordre favoris-d'abord est conservé après filtrage.
- Pas de debounce : la liste est en mémoire et de taille personnelle (dizaines/centaines), le filtrage synchrone suffit.
- Alternative rejetée : filtrer directement dans le `renderItem` ou via `useMemo` ad hoc — non testable et dupliqué.

### D4 — Home : barre de recherche + états vides
- Ajouter au-dessus de la `FlatList` un `TextInput` contrôlé (icône `search`, bouton `close-circle` pour effacer), réutilisant le style de `Input` sans label.
- Trois états rendus :
  1. `codes.length === 0` → `EmptyState` existant « Aucun code enregistré » + bouton Ajouter.
  2. `codes.length > 0 && filtered.length === 0` → `EmptyState` « Aucun résultat » avec action « Effacer la recherche ».
  3. sinon → liste filtrée.
- Le FAB reste affiché dans tous les cas où la liste existe ; il n'est pas nécessaire dans l'état vide initial (déjà un bouton d'action).

### D5 — Bouton d'épinglage sur la carte
- Ajouter une icône `Ionicons` (`pin` / `pin-outline`) dans la rangée d'actions existante (à côté de édition/suppression), `hitSlop` cohérent, `accessibilityLabel` « Épingler » / « Désépingler ».
- Au tap : `togglePinned(item.id)` puis `setCodes(listCodes())` (même pattern que la suppression). Le `onPress` de la carte (ouverture) n'est pas déclenché car le bouton est un `Pressable` enfant distinct, comme les actions actuelles.
- Icône pleine et couleur primaire quand épinglé, contour neutre sinon.

### D6 — Tests
- `src/lib/__tests__/filterCodes.test.ts` : requête vide, correspondance nom, correspondance formule, casse, accents, aucun résultat.
- `src/storage/__tests__/storage.test.ts` (ou équivalent) : tri épinglés-d'abord puis `createdAt`, bascule d'épinglage persistée, lecture d'un enregistrement sans `pinned` comme non épinglé.
- Pas de test UI (aucune infra de test de composants dans le repo, comme constaté sur les changes précédents).

## Risks / Trade-offs

- [Risk] `pinned` absent sur les anciens enregistrements → lecture `pinned !== true` ; test de compatibilité dédié.
- [Risk] La recherche accent-insensible peut surprendre sur des formules contenant des symboles → seuls les diacritiques sont normalisés, `*`/`#`/`{}` restent comparés tels quels.
- [Risk] Re-render de la `FlatList` à chaque frappe → listes personnelles de taille limitée ; `keyExtractor` déjà stable par `id`, pas d'optimisation prématurée.
- [Risk] Confusion entre « épinglé » et « modifié récemment » → l'épinglage ne touche pas `updatedAt` et l'icône est explicite.
- [Trade-off] Pas de réorganisation manuelle : une fois recherche + épinglage en place, le gain d'un drag & drop ne justifie pas la complexité sur mobile.

## Migration Plan

- Aucune migration de données : le champ `pinned` est optionnel et interprété à la lecture.
- Déploiement normal (build EAS). Rollback : retirer l'UI et le tri ; les champs `pinned` déjà écrits sont simplement ignorés par l'ancienne version.
