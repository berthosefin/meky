## MODIFIED Requirements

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
