## Context

Voir `proposal.md` — Why. État actuel : `app/index.tsx` rend trois contrôles dans `headerRight` (bascule de langue, archive, calculatrice). Les destinations existent déjà : `/backup`, `/fees`, et le contexte `useI18n` expose `setLang`. Aucune bibliothèque de bottom sheet n'est installée.

## Goals / Non-Goals

**Goals:**
- Un seul bouton `⋮` dans le header, ouvrant une feuille d'actions libellée.
- Regrouper les trois actions existantes, sans changer leur comportement.
- Prévoir une ligne supplémentaire triviale pour le futur historique, sans le livrer maintenant.
- Ajouter les libellés dans les deux dictionnaires i18n.

**Non-Goals:**
- Ajouter l'historique (feature séparée).
- Modifier les écrans de destination ou la logique de langue/sauvegarde.
- Changer la spec : les exigences décrivent des comportements, pas l'emplacement des boutons (`skip_specs: true`).
- Ajouter une dépendance native.

## Decisions

### D1 — Kebab + `Modal` en feuille basse
- `headerRight` ne contient plus qu'un `Pressable` avec `Ionicons name="ellipsis-vertical"`, `accessibilityLabel` traduit.
- Le composant `src/components/home-actions-menu.tsx` utilise un `Modal` React Native avec `animationType="slide"`, `transparent`, `presentationStyle="overFullScreen"` et un backdrop `Pressable` qui ferme la feuille.
- `onRequestClose` gère le bouton retour Android.
- Alternative rejetée : drawer latéral — sémantique de navigation, alors qu'ici ce sont des actions ; et plus lourd.

### D2 — Contenu de la feuille
Trois lignes seulement :
1. **Frais & économies** → `router.push('/fees')` (réutilise `t('nav.fees')`)
2. **Sauvegarde / restauration** → `router.push('/backup')` (réutilise `t('nav.backup')`)
3. **Langue** → contrôle `FR | EN` qui affiche la langue active et appelle directement `setLang`
- Le futur historique sera une quatrième ligne ajoutée quand le change correspondant existera.
- Alternative rejetée : garder le calculateur épinglé dans le header — choix validé par l'utilisateur : tout passe dans le menu.

### D3 — Libellés i18n
- Deux clés ajoutées à `fr.ts` et `en.ts` : `home.menuTitle` (« Actions ») et `home.menuA11y` (« Plus d’options » / « More options »).
- Les libellés de lignes réutilisent les clés existantes ; la ligne Langue affiche les noms de langues (`Français` / `English`), qui ne nécessitent pas de traduction.
- Les libellés du menu changent immédiatement quand la langue est basculée depuis la feuille.

### D4 — Fermeture après action
- Chaque ligne exécute son action puis ferme la feuille (`setVisible(false)`) avant la navigation, pour éviter de laisser un modal au-dessus du nouvel écran.
- La bascule de langue ne ferme pas la feuille : l'utilisateur peut voir les libellés changer immédiatement.

### D5 — Tests
- Aucune infrastructure de test de composants dans le repo (comme pour les changes précédents) : validation par `npm test`, `tsc` et vérification manuelle N/A ici.

## Risks / Trade-offs

- [Risk] Modal au-dessus d'un écran navigué → fermeture systématique avant `router.push`.
- [Risk] Bouton retour Android → `onRequestClose` câblé.
- [Risk] Oubli d'une clé i18n → les deux dictionnaires mis à jour dans la même tâche.
- [Trade-off] Deux taps pour le calculateur au lieu d'un : accepté pour un header propre et extensible.
