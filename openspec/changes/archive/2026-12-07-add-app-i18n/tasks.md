## 1. Dépendance

- [x] 1.1 Ajouter `expo-localization` aux dépendances et synchroniser le lockfile

## 2. Noyau i18n

- [x] 2.1 Créer `src/i18n/fr.ts` avec toutes les chaînes existantes, à l'identique
- [x] 2.2 Créer `src/i18n/en.ts` avec les mêmes clés traduites en anglais
- [x] 2.3 Créer `src/i18n/index.ts` : type des clés, `resolveLanguage(languageCode?)` (`en` → anglais, tout le reste → français), `translate(key, params?)` avec interpolation `{nom}`
- [x] 2.4 Créer `src/i18n/I18nProvider.tsx` exposant `{ lang, setLang, t }` avec re-render immédiat

## 3. Préférence de langue

- [x] 3.1 Créer `src/storage/preferences.ts` avec lecture/écriture de `app.language` (`'fr' | 'en'`, valeur inconnue ignorée)
- [x] 3.2 Initialiser le provider avec la préférence enregistrée si valide, sinon avec `getLocales()[0]?.languageCode` via `expo-localization`
- [x] 3.3 Faire persister tout changement de langue via `setLang`

## 4. Intégration interface

- [x] 4.1 Envelopper l'application dans `I18nProvider` depuis `app/_layout.tsx`
- [x] 4.2 Remplacer les chaînes codées en dur de `app/index.tsx` (états vides, recherche, suppression, favoris)
- [x] 4.3 Remplacer celles de `app/code/[id].tsx` et `src/components/code-form.tsx` (formulaire, aperçu, exécution, erreurs)
- [x] 4.4 Remplacer celles de `app/fees.tsx` et `app/code/new.tsx`
- [x] 4.5 Remplacer celles des composants UI partagés (`src/components/ui/*`) et des messages d'erreur de `src/lib`
- [x] 4.6 Ajouter la bascule `EN`/`FR` dans le `headerRight` de la Home, à côté du calculateur

## 5. Tests

- [x] 5.1 Ajouter `src/i18n/__tests__/i18n.test.ts` : `resolveLanguage` (fr/en/autre/indéfini), interpolation, clé manquante
- [x] 5.2 Ajouter un test de persistance de la préférence `app.language` (valeur valide et valeur inconnue)

## 6. Validation

- [x] 6.1 `npm test` — tous les tests passent
- [x] 6.2 `npx tsc --noEmit` — types OK
- [x] 6.3 `openspec validate add-app-i18n --strict` — delta valide
- [ ] 6.4 Vérification manuelle : bascule immédiate, persistance après redémarrage, appareil FR/EN/autre, aucun libellé français restant en anglais — **N/A** (aucun appareil ici)
- [ ] 6.5 Nouveau build EAS (`expo-localization` ajouté) — **en attente** : build `b36f4acd-5322-418a-bd38-a3984cd60cae` lancé sur la file gratuite
