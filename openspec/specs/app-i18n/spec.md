## Purpose

Fournit une interface bilingue français/anglais pour l'application, avec détection de la langue de l'appareil, fallback français et préférence manuelle persistée.

## Requirements

### Requirement: Interface bilingue français/anglais
Toutes les chaînes visibles de l'application SHALL être disponibles en français et en anglais : écrans, boutons, libellés, états vides, alertes et messages d'erreur. Le changement de langue SHALL être immédiat, sans redémarrage. Les textes contenant des valeurs dynamiques SHALL être interpolés correctement dans la langue active.

#### Scenario: Bascule immédiate
- **WHEN** l'utilisateur bascule la langue de l'application
- **THEN** tous les textes visibles passent dans la langue choisie sans redémarrage

#### Scenario: Aucune chaîne codée en dur
- **WHEN** l'interface est affichée en anglais
- **THEN** aucun libellé français codé en dur ne reste visible

#### Scenario: Textes dynamiques interpolés
- **WHEN** un message contient un nom de code ou un compteur
- **THEN** la valeur est insérée correctement dans la phrase de la langue active

### Requirement: Détection de la langue de l'appareil
En l'absence de préférence enregistrée, le système SHALL choisir la langue initiale selon la langue de l'appareil : français si l'appareil est en français, **anglais pour toute autre langue**, y compris l'anglais, les langues non supportées et les langues indéterminées (fallback anglais).

#### Scenario: Appareil en français
- **WHEN** l'application est ouverte pour la première fois sur un appareil configuré en français
- **THEN** l'interface s'affiche en français

#### Scenario: Appareil en anglais
- **WHEN** l'application est ouverte pour la première fois sur un appareil configuré en anglais
- **THEN** l'interface s'affiche en anglais

#### Scenario: Langue non supportée
- **WHEN** l'application est ouverte sur un appareil configuré dans une langue autre que le français ou l'anglais
- **THEN** l'interface s'affiche en anglais

#### Scenario: Langue indéterminée
- **WHEN** la langue de l'appareil ne peut pas être déterminée
- **THEN** l'interface s'affiche en anglais

### Requirement: Préférence de langue persistée
Le système SHALL offrir une bascule manuelle entre le français et l'anglais. Le choix de l'utilisateur SHALL être persisté localement et SHALL primer sur la détection de la langue de l'appareil aux lancements suivants.

#### Scenario: Choix mémorisé
- **WHEN** l'utilisateur choisit une langue puis ferme et rouvre l'application
- **THEN** l'application s'affiche dans la langue choisie

#### Scenario: Priorité sur la langue de l'appareil
- **WHEN** l'utilisateur a choisi l'anglais sur un appareil configuré en français
- **THEN** l'application reste en anglais au lancement suivant

#### Scenario: Bascule répétée
- **WHEN** l'utilisateur bascule plusieurs fois entre français et anglais
- **THEN** chaque bascule s'applique immédiatement et le dernier choix est conservé

### Requirement: Conservation du contenu français existant
Les libellés français existants SHALL être conservés à l'identique lors de l'extraction, afin de ne pas modifier l'expérience des utilisateurs francophones.

#### Scenario: Aucune régression en français
- **WHEN** l'application est affichée en français après l'introduction de l'i18n
- **THEN** les textes visibles sont identiques à ceux de la version précédente
