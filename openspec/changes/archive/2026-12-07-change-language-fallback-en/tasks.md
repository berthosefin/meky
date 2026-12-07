## 1. Détection dans l'app

- [x] 1.1 Modifier `resolveLanguage()` dans `src/i18n/index.ts` : `'fr'` → français, toute autre valeur → anglais
- [x] 1.2 Mettre à jour `src/i18n/__tests__/i18n.test.ts` : `es`, `mg` et `undefined` → `en`

## 2. Détection sur le site

- [x] 2.1 Modifier `detectLanguage()` dans `docs/index.html` : langue commençant par `fr` → français, sinon anglais
- [x] 2.2 Vérifier que `localStorage` (`meky-lang`) continue de primer sur la détection
- [x] 2.3 Vérifier manuellement le rendu avec un navigateur `fr`, `en` et une autre langue — **N/A** (pas de navigateur ici) ; logique vérifiée par simulation Node

## 3. Specs

- [x] 3.1 Delta MODIFIED `app-i18n` — exigence « Détection de la langue de l'appareil » (corps + scénarios non supportée/indéterminée)
- [x] 3.2 Delta MODIFIED `public-distribution` — exigence « Contenu bilingue FR/EN » (corps + scénario langue non supportée)

## 4. Validation

- [x] 4.1 `npm test` — tous les tests passent
- [x] 4.2 `npx tsc --noEmit` — types OK
- [x] 4.3 `openspec validate change-language-fallback-en --strict` — deltas valides
- [x] 4.4 Sync des deltas vers les specs principales avant archivage
