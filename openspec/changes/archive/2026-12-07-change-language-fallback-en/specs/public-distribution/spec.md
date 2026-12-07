## MODIFIED Requirements

### Requirement: Contenu bilingue FR/EN
Le système SHALL proposer le contenu de la page en français et en anglais. La langue initiale SHALL être choisie selon la langue du navigateur du visiteur : français si la langue est détectée comme française, **anglais pour toute autre langue** (fallback anglais). La préférence de langue choisie par le visiteur SHALL être mémorisée pour ses visites suivantes. Le contenu SHALL décrire Meky comme un carnet de codes USSD sans restriction géographique ni mention de pays d'origine.

#### Scenario: Bascule manuelle de langue
- **WHEN** le visiteur active la bascule vers l'autre langue
- **THEN** tout le contenu de la page bascule immédiatement

#### Scenario: Langue initiale détectée
- **WHEN** le visiteur ouvre la page avec un navigateur en anglais
- **THEN** le contenu initial est affiché en anglais

#### Scenario: Langue non supportée
- **WHEN** le visiteur ouvre la page avec un navigateur configuré dans une langue autre que le français ou l'anglais
- **THEN** le contenu initial est affiché en anglais

#### Scenario: Préférence mémorisée
- **WHEN** le visiteur revient après avoir choisi une langue
- **THEN** la langue précédemment choisie est affichée

#### Scenario: Aucune restriction géographique
- **WHEN** le visiteur lit la description de l'application
- **THEN** le message décrit un carnet de codes USSD universel, sans mention de pays d'origine
