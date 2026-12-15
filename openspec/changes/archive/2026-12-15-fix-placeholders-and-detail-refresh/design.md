## Context

Voir `proposal.md - Why`. État actuel :

- `extractVariables()` (`src/lib/parseCode.ts`) construit les `Variable` avec un `placeholder` issu de `defaultPlaceholder()`, qui branche sur `inferType()` et renvoie des exemples codés en dur en français (`Ex: 5000`, `Ex: 0340000000`) ou `''` pour le type texte.
- `buildCodeRecord()` fige ces objets tels quels dans le stockage MMKV via `saveCode()` ; `readAll()` ne fait aucune transformation à la lecture.
- `ExecuteView` (`app/code/[id].tsx`) lie directement `placeholder={variable.placeholder}`.
- `CodeScreen` lit la fiche une seule fois via `useState(() => getCode(id))`, alors que la Home utilise `useFocusEffect` + `setCodes(listCodes())`. La route d'édition est une seconde entrée de pile (`/code/[id]?edit=1`) : un `router.back()` ne remonte aucun écran.

Contraintes : aucune nouvelle dépendance, aucune migration MMKV, bilinguisme FR/EN sans nouvelle clé i18n, inférence de type et claviers inchangés.

## Goals / Non-Goals

**Goals :**

- Afficher le nom exact de la variable (tel que détecté) comme placeholder pour tous les types.
- Faire bénéficier du placeholder les fiches déjà enregistrées sans valeur stockée.
- Afficher la fiche mise à jour au retour de l'édition ouverte depuis le détail.
- Retirer de la génération des variables les exemples codés en dur non traduits.

**Non-Goals :**

- Modifier l'inférence de type ou la sélection du clavier.
- Ajouter ou modifier des clés i18n.
- Modifier le format de stockage ou migrer les fiches existantes.
- Changer la structure de navigation ou la sémantique du bouton retour.

## Decisions

**1. Placeholder = nom exact de la variable, produit par `defaultPlaceholder()`.**
`defaultPlaceholder(name)` renvoie `name` quel que soit le type. `inferType()` et `keyboardFor()` restent inchangés. Alternative écartée : `Ex: {name}` traduit via i18n — cela recouple une lib pure au provider et réintroduit le problème de traduction. Alternative écartée : exemples par type — simplification volontaire.

**2. Fallback à l'affichage plutôt que migration du stockage.**
Un helper pur `placeholderFor(variable)` renvoie `variable.placeholder || variable.name` et est utilisé par `ExecuteView`. Alternative écartée : combler les placeholders vides dans `readAll()` / `getCode()` — cela modifierait des données persistées à la lecture et couplerait le stockage à la présentation. Le fallback est sans état et couvre aussi les fiches importées dont le champ est absent (`undefined`). Le nom est utilisé tel quel, sans mise en forme ni changement de casse.

**3. Rafraîchissement du détail au focus.**
Reprendre le motif de la Home : `const [code, setCode] = useState(...)` et `useFocusEffect(() => setCode(getCode(id)))`. Alternatives écartées : transmettre la fiche mise à jour par paramètres de route (couplage fort), abonnement à un event bus / `MMKV.addOnValuesChanged` (architecture plus large pour un seul écran), `router.replace` après édition (changerait le sens du retour). `CodeForm` initialise ses propres états depuis `initial` uniquement au montage : un rafraîchissement de `code` au focus ne peut donc pas écraser une saisie en cours.

**4. Tests.**
Mettre à jour `src/lib/__tests__/parseCode.test.ts` : remplacer les attentes `Ex: 5000` / `Ex: 0340000000`, ajouter un cas pour le type texte et des cas pour `placeholderFor` (valeur présente, chaîne vide, champ absent).

## Risks / Trade-offs

- **[Risque]** Le nom est affiché brut comme placeholder, y compris s'il contient des caractères inhabituels. → Mitigation : `extractVariables()` retire déjà les espaces autour du nom ; aucune transformation supplémentaire n'est introduite.
- **[Risque]** Les utilisateurs qui utilisaient `Ex: 5000` comme indice de format perdent cet indice. → Mitigation : simplification assumée ; le clavier numérique ou téléphone continue d'orienter la saisie.
- **[Risque]** `useFocusEffect` se déclenche aussi au premier montage. → Mitigation : relecture idempotente, sans effet visible.
- **[Risque]** Une fiche importée peut ne pas avoir de champ `placeholder` du tout. → Mitigation : le `||` couvre à la fois `''` et `undefined`.
- **[Risque]** Oublier le rafraîchissement laisse le détail afficher l'ancienne fiche après édition. → Mitigation : scénario dédié dans le delta de `ussd-code-management`.

## Migration Plan

Aucune migration de données. Les fiches existantes conservent leur placeholder stocké ; le helper d'affichage substitue le nom uniquement si la valeur est vide ou absente. Un rollback consiste à annuler les changements de code ; les données stockées restent inchangées.
