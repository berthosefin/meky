## 1. Dépendance

- [ ] 1.1 Ajouter `expo-localization` aux dépendances et synchroniser le lockfile

## 2. Noyau i18n

- [ ] 2.1 Créer `src/i18n/fr.ts` avec toutes les chaînes existantes, à l'identique
- [ ] 2.2 Créer `src/i18n/en.ts` avec les mêmes clés traduites en anglais
- [ ] 2.3 Créer `src/i18n/index.ts` : type des clés, `resolveLanguage(languageCode?)` (`en` → anglais, tout le reste → français), `translate(key, params?)` avec interpolation `{nom}`
- [ ] 2.4 Créer `src/i18n/I18nProvider.tsx` exposant `{ lang, setLang, t }` avec re-render immédiat

## 3. Préférence de langue

- [ ] 3.1 Créer `src/storage/preferences.ts` avec lecture/écriture de `app.language` (`'fr' | 'en'`, valeur inconnue ignorée)
- [ ] 3.2 Initialiser le provider avec la préférence enregistrée si valide, sinon avec `getLocales()[0]?.languageCode` via `expo-localization`
- [ ] 3.3 Faire persister tout changement de langue via `setLang`

## 4. Intégration interface

- [ ] 4.1 Envelopper l'application dans `I18nProvider` depuis `app/_layout.tsx`
- [ ] 4.2 Remplacer les chaînes codées en dur de `app/index.tsx` (états vides, recherche, suppression, favoris)
- [ ] 4.3 Remplacer celles de `app/code/[id].tsx` et `src/components/code-form.tsx` (formulaire, aperçu, exécution, erreurs)
- [ ] 4.4 Remplacer celles de `app/fees.tsx` et `app/code/new.tsx`
- [ ] 4.5 Remplacer celles des composants UI partagés (`src/components/ui/*`) et des messages d'erreur de `src/lib`
- [ ] 4.6 Ajouter la bascule `EN`/`FR` dans le `headerRight` de la Home, à côté du calculateur

## 5. Tests

- [ ] 5.1 Ajouter `src/i18n/__tests__/i18n.test.ts` : `resolveLanguage` (fr/en/autre/indéfini), interpolation, clé manquante
- [ ] 5.2 Ajouter un test de persistance de la préférence `app.language` (valeur valide et valeur inconnue)

## 6. Validation

- [ ] 6.1 `npm test` — tous les tests passent
- [ ] 6.2 `npx tsc --noEmit` — types OK
- [ ] 6.3 `openspec validate add-app-i18n --strict` — delta valide
- [ ] 6.4 Vérification manuelle : bascule immédiate, persistance après redémarrage, appareil FR/EN/autre, aucun libellé français restant en anglais
- [ ] 6.5 Nouveau build EAS (`expo-localization` ajouté)
