## 1. Détection dans l'app

- [ ] 1.1 Modifier `resolveLanguage()` dans `src/i18n/index.ts` : `'fr'` → français, toute autre valeur → anglais
- [ ] 1.2 Mettre à jour `src/i18n/__tests__/i18n.test.ts` : `es`, `mg` et `undefined` → `en`

## 2. Détection sur le site

- [ ] 2.1 Modifier `detectLanguage()` dans `docs/index.html` : langue commençant par `fr` → français, sinon anglais
- [ ] 2.2 Vérifier que `localStorage` (`meky-lang`) continue de primer sur la détection
- [ ] 2.3 Vérifier manuellement le rendu avec un navigateur `fr`, `en` et une autre langue

## 3. Specs

- [ ] 3.1 Delta MODIFIED `app-i18n` — exigence « Détection de la langue de l'appareil » (corps + scénarios non supportée/indéterminée)
- [ ] 3.2 Delta MODIFIED `public-distribution` — exigence « Contenu bilingue FR/EN » (corps + scénario langue non supportée)

## 4. Validation

- [ ] 4.1 `npm test` — tous les tests passent
- [ ] 4.2 `npx tsc --noEmit` — types OK
- [ ] 4.3 `openspec validate change-language-fallback-en --strict` — deltas valides
- [ ] 4.4 Sync des deltas vers les specs principales avant archivage
