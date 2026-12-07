## Why

Le fallback français actuel est un héritage du public initial. Pour un public international, un visiteur ou utilisateur dont la langue n'est ni le français ni l'anglais (malgache, espagnol, langue indéterminée) se voit imposer le français, alors que l'anglais est la langue de repli la plus utile. On veut aligner l'app et le site sur une même règle.

## What Changes

- Inverser la règle de détection dans l'app : **français si la langue de l'appareil est le français, anglais pour toute autre langue**, y compris l'anglais et les langues non supportées.
- Inverser la même règle sur le site : `navigator.language` commençant par `fr` → français, sinon anglais.
- Conserver la priorité du **choix manuel mémorisé** (FR/EN) sur la détection, sur l'app comme sur le site.
- Mettre à jour les tests de résolution de langue (`es`, `mg`, langues indéterminées → anglais).
- Mettre à jour les deux exigences de spec correspondantes.

## Capabilities

### New Capabilities
- *Aucune* (pas de nouvelle capability)

### Modified Capabilities
- `app-i18n`: l'exigence « Détection de la langue de l'appareil » passe du fallback français au fallback anglais ; la préférence manuelle reste prioritaire.
- `public-distribution`: l'exigence « Contenu bilingue FR/EN » passe du fallback français au fallback anglais ; la préférence mémorisée reste prioritaire.

## Impact

- `src/i18n/index.ts` — `resolveLanguage()` et ses tests.
- `docs/index.html` — `detectLanguage()`.
- `openspec/specs/app-i18n/spec.md` et `openspec/specs/public-distribution/spec.md` — deltas MODIFIED.
- Aucune dépendance, aucun changement de stockage, aucun impact sur la taille de l'app.
