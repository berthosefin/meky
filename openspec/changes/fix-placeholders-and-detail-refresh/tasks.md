## 1. Placeholder par nom de variable

- [x] 1.1 Modifier `defaultPlaceholder()` dans `src/lib/parseCode.ts` pour renvoyer le nom exact de la variable quel que soit son type, en supprimant les exemples codés en dur
- [x] 1.2 Ajouter le helper pur `placeholderFor(variable)` dans `src/lib/parseCode.ts` renvoyant `variable.placeholder || variable.name`
- [x] 1.3 Mettre à jour `src/lib/__tests__/parseCode.test.ts` : attentes `amount` et `phone` égales au nom, nouveau cas pour le type `text`, cas pour `placeholderFor` avec valeur présente, chaîne vide et champ absent

## 2. Affichage et rafraîchissement de la page de détail

- [x] 2.1 Dans `app/code/[id].tsx`, utiliser `placeholderFor(variable)` pour le placeholder des champs de saisie
- [x] 2.2 Dans `app/code/[id].tsx`, rendre `code` mutable et ajouter `useFocusEffect` rechargeant `getCode(id)` à chaque focus
- [x] 2.3 Vérifier que la branche `edit=1` reste fonctionnelle : le rafraîchissement au focus ne doit pas réinitialiser la saisie en cours dans `CodeForm`

## 3. Vérification

- [x] 3.1 Lancer la suite de tests et confirmer que les tests de `parseCode` passent
- [x] 3.2 Créer un code contenant `{NUM}`, `{MONTANT}` et `{CODE}` et vérifier que chaque champ affiche le nom exact de la variable
- [x] 3.3 Modifier un code depuis la Home puis depuis sa page de détail, et vérifier que le retour affiche les valeurs mises à jour sans repasser par la Home
- [x] 3.4 Ouvrir un code enregistré avant la modification et vérifier que le nom de la variable s'affiche malgré l'absence de placeholder stocké
