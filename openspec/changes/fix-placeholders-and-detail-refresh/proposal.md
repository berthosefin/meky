## Why

Les variables de type `text` n'ont aucun placeholder, et les exemples « Ex: 5000 » / « Ex: 0340000000 » sont codés en dur en français alors que l'application est bilingue. Par ailleurs, une modification lancée depuis la page de détail renvoie bien vers cette page, mais celle-ci réaffiche l'ancien code : son état est figé au montage, contrairement à la Home qui se recharge à chaque focus.

## What Changes

- Remplacer les placeholders d'exemple (`Ex: 5000`, `Ex: 0340000000`, chaîne vide pour `text`) par le **nom de la variable**, quel que soit son type.
- Supprimer les exemples non traduits : plus aucune chaîne « Ex: » codée en dur dans la génération des variables.
- Afficher un **fallback** `placeholder || nom de la variable` pour les codes déjà enregistrés dont le placeholder stocké est vide, sans migration du stockage.
- Rafraîchir la page de détail à chaque focus (`useFocusEffect`) pour que le code modifié soit visible dès le retour depuis l'édition.
- Conserver l'inférence de type et les claviers adaptés (numérique, téléphone, texte) : seul le placeholder change.
- Mettre à jour les tests existants et couvrir le fallback d'affichage.

## Capabilities

### New Capabilities

<!-- Aucune -->

### Modified Capabilities

- `ussd-code-management` : le placeholder des variables détectées devient le nom de la variable ; une modification est reflétée immédiatement dans la page de détail en plus de la liste.
- `ussd-code-execution` : le champ de saisie affiche le nom de la variable comme placeholder, y compris pour les codes enregistrés avant cette modification.

## Impact

- `src/lib/parseCode.ts` : `defaultPlaceholder` simplifié et nouveau helper de fallback.
- `app/code/[id].tsx` : refresh au focus et placeholder d'affichage avec fallback.
- `src/lib/__tests__/parseCode.test.ts` : attentes mises à jour et nouveaux cas de test.
- Aucune migration MMKV, aucune nouvelle dépendance, aucune clé i18n supplémentaire.
