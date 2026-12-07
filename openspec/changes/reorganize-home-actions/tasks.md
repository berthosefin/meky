## 1. Libellés i18n

- [x] 1.1 Ajouter `home.menuTitle` et `home.menuA11y` dans `src/i18n/fr.ts` et `src/i18n/en.ts`

## 2. Composant de feuille d'actions

- [x] 2.1 Créer `src/components/home-actions-menu.tsx` : `Modal` slide-up, backdrop pressable, `onRequestClose`, conteneur arrondi avec titre
- [x] 2.2 Ajouter la ligne « Frais & économies » (`nav.fees`) qui navigue vers `/fees` puis ferme la feuille
- [x] 2.3 Ajouter la ligne « Sauvegarde » (`nav.backup`) qui navigue vers `/backup` puis ferme la feuille
- [x] 2.4 Ajouter la ligne « Langue » avec contrôle `FR | EN` qui appelle `setLang` et reste ouverte pour montrer le changement immédiat
- [x] 2.5 Ajouter les `accessibilityRole`/`accessibilityLabel` sur les Pressable et le bouton de fermeture

## 3. Intégration Home

- [x] 3.1 Remplacer les trois contrôles du `headerRight` par le seul bouton `ellipsis-vertical` ouvrant la feuille
- [x] 3.2 Vérifier que la recherche, la liste, les favoris et le FAB restent inchangés (revue statique)
- [x] 3.3 Vérifier qu'aucune action de la feuille n'ouvre un écran avec le modal encore affiché (fermeture avant `router.push`)

## 4. Validation

- [x] 4.1 `npm test` — tous les tests passent
- [x] 4.2 `npx tsc --noEmit` — types OK
- [x] 4.3 `openspec validate reorganize-home-actions --strict` — change valide avec `skip_specs: true`
- [x] 4.4 Vérification manuelle : ouverture/fermeture, trois actions, bascule de langue, bouton retour Android — **N/A** (aucun appareil ici)
