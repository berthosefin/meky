## Context

Voir `proposal.md` — Why. État actuel :

- `resolveLanguage(languageCode)` renvoie `'fr'` partout sauf pour `'en'`.
- `detectLanguage()` dans `docs/index.html` renvoie `'fr'` sauf si `navigator.language` commence par `'en'`.
- Les préférences enregistrées (`app.language` dans MMKV, `localStorage` côté site) sont déjà prioritaires et ne changent pas.

## Goals / Non-Goals

**Goals:**
- Alignement strict app/site sur la règle : français si détecté comme français, anglais sinon.
- Mise à jour des two exigences de spec et des tests associés.
- Aucun changement du comportement manuel.

**Non-Goals:**
- Ajout d'une troisième langue, de pluriels ou de formats de date/nombre.
- Modification de la structure des dictionnaires ou des libellés.
- Nouveau build natif (aucun module natif ajouté).

## Decisions

### D1 — Inversion de la fonction pure
```ts
function resolveLanguage(languageCode?: string): 'fr' | 'en' {
  return languageCode === 'fr' ? 'fr' : 'en';
}
```
- `expo-localization` fournit un code ISO 639-1 (`fr`, `en`, `mg`…), donc `undefined` et toute autre valeur tombent en anglais.
- Alternative rejetée : détecter `'fr-FR'` par préfixe — inutile avec `languageCode`, et introduirait une divergence avec le site.

### D2 — Site : même règle
```js
return nav.indexOf('fr') === 0 ? 'fr' : 'en';
```
- `navigator.language` peut contenir une région (`fr-FR`), donc le préfixe reste nécessaire côté web.
- Le `localStorage` (`meky-lang`) continue de primer sur la détection.

### D3 — Deltas de spec
- `app-i18n` : MODIFIED sur « Détection de la langue de l'appareil », corps et scénarios « Langue non supportée » / « Langue indéterminée ».
- `public-distribution` : MODIFIED sur « Contenu bilingue FR/EN », corps + ajout du scénario « Langue non supportée ».
- Les exigences « Préférence de langue persistée » et « Conservation du contenu français existant » restent inchangées.

### D4 — Tests
- `src/i18n/__tests__/i18n.test.ts` : `fr` → `fr`, `en` → `en`, `es`/`mg`/`undefined` → `en`.
- Aucun test navigateur automatisé : vérification manuelle du site.

## Risks / Trade-offs

- [Risk] Utilisateurs non francophones configurés en français par habitude : aucun changement pour eux.
- [Risk] Utilisateurs dont la langue est malgache/espagnol : bascule visible vers l'anglais — choix produit assumé.
- [Risk] Divergence app/site si les deux règles ne sont pas modifiées ensemble : les deux deltas sont dans le même change.
