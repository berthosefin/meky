## Context

Voir `proposal.md` — Why. État actuel utile au design :

- Toutes les chaînes sont en français, codées en dur dans `app/index.tsx`, `app/code/[id].tsx`, `app/code/new.tsx`, `app/fees.tsx` et les composants de `src/components/`.
- Aucune dépendance i18n n'est installée. Le site (`docs/index.html`) gère déjà FR/EN mais **reste hors périmètre** : son fallback français ne change pas.
- La préférence de thème suit déjà le système via `useColorScheme`; on veut un modèle simple et local, sans backend.
- Le stockage MMKV est déjà utilisé pour les codes ; une petite clé de préférence peut cohabiter.

## Goals / Non-Goals

**Goals:**
- Externaliser toutes les chaînes visibles dans deux dictionnaires FR/EN.
- Détecter la langue de l'appareil avec **fallback français**.
- Offrir une bascule manuelle persistée, prioritaire sur la détection.
- Garder les textes français existants à l'identique.
- Rester léger : aucune librairie i18n.

**Non-Goals:**
- Modifier le site ou sa logique de langue.
- Ajouter d'autres langues que FR/EN.
- Gérer pluriels complexes, formats de date/nombre avancés ou traductions à chaud.
- Traduire les noms de codes saisis par l'utilisateur.

## Decisions

### D1 — i18n maison plutôt qu'une librairie
- `src/i18n/fr.ts` et `src/i18n/en.ts` exportent un objet plat `Record<string, string>` à clés pointées (`home.empty.title`, `code.execute`).
- `src/i18n/index.ts` fournit `resolveLanguage`, `translate` et le type des clés.
- `src/i18n/I18nProvider.tsx` expose un contexte `{ lang, setLang, t }`.
- Alternative rejetée : `i18next` + `react-i18next` — ~1 Mo de source et une API inutile pour deux langues et ~100 chaînes.

### D2 — Résolution de langue avec fallback français
```ts
function resolveLanguage(languageCode?: string): 'fr' | 'en' {
  return languageCode === 'en' ? 'en' : 'fr';
}
```
- `languageCode` vient de `expo-localization` (`getLocales()[0]?.languageCode`).
- Conséquence : `fr` → français, `en` → anglais, tout le reste → français.
- Alternative rejetée : fallback anglais — écarté pour préserver le comportement actuel et ne pas toucher au site.

### D3 — Préférence persistée et prioritaire
- Clé MMKV `app.language`, valeur `'fr' | 'en'`.
- Au démarrage : si la clé contient une valeur valide, elle prime ; sinon on résout depuis l'appareil.
- `setLang` écrit la préférence puis met à jour le contexte (bascule immédiate).
- Une petite couche `src/storage/preferences.ts` évite de mélanger cette clé avec le carnet.
- Alternative rejetée : ne pas persister — l'utilisateur devrait rebasculer à chaque lancement.

### D4 — Interpolation minimale
- `t(key, params?)` remplace les jetons `{nom}` par leur valeur.
- Les phrases à compteur sont formulées pour éviter les pluriels complexes (« Codes ajoutés : 3 » plutôt que « 3 codes ont été ajoutés »), ce qui fonctionne en FR et EN sans moteur de pluriel.
- Les dates d'aperçu de sauvegarde sont affichées en `AAAA-MM-JJ`, sans dépendre d'`Intl`.
- Alternative rejetée : helper de pluriels — complexité non justifiée pour le volume actuel.

### D5 — Point d'entrée de la bascule
- Ajouter un bouton texte `EN`/`FR` dans le `headerRight` de la Home, à côté de l'icône calculateur.
- Le bouton affiche la langue **vers laquelle** on bascule (comme le site) et bascule immédiatement.
- Les autres écrans héritent du contexte et se re-rendent ; la bascule reste accessible depuis la Home.
- Alternative rejetée : écran Réglages dédié — hors périmètre tant qu'il n'y a qu'une préférence.

### D6 — Conservation des textes français
- Les valeurs du dictionnaire `fr.ts` reprennent mot pour mot les chaînes actuelles (y compris les alertes et messages d'erreur).
- Un test de non-régression peut comparer quelques clés critiques, et la revue manuelle vérifie les écrans.
- Alternative rejetée : réécrire les textes à l'occasion — brouille la revue et le comportement.

### D7 — Tests
- `resolveLanguage` : `fr` → `fr`, `en` → `en`, `es`/`mg`/`undefined` → `fr`.
- `translate` / `t` : clé existante, interpolation, clé manquante (retour à la clé ou au français selon la stratégie retenue).
- Persistance : lecture d'une préférence valide, rejet d'une valeur inconnue.

## Risks / Trade-offs

- [Risk] Chaîne oubliée lors de l'extraction → revue écran par écran + test qui recherche des littéraux français restants dans les composants (si faisable simplement).
- [Risk] Clé manquante en anglais → fallback explicite vers le français plutôt qu'un texte vide, et avertissement en développement.
- [Risk] Re-render global au changement de langue → volume d'écrans faible ; acceptable.
- [Risk] `expo-localization` ajoute un module natif → nouveau build EAS nécessaire, impact de taille négligeable.
- [Trade-off] Pas de traduction des messages système Android ni des noms de codes : hors périmètre et attendu.

## Migration Plan

- Aucune migration de données ; la préférence absente déclenche la détection.
- Rollback : retirer le provider et revenir aux chaînes françaises ; la clé `app.language` inutilisée est sans effet.
- Nouveau build natif requis pour `expo-localization`.
