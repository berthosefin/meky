## MODIFIED Requirements

### Requirement: Saisir les valeurs des variables
Le système SHALL afficher un champ de saisie pour chaque variable du code, adaptant le clavier selon la nature de la valeur attendue (numérique pour montant, téléphone pour numéro, texte par défaut). Chaque champ SHALL afficher le nom de sa variable comme placeholder, y compris pour les codes enregistrés avant l'ajout de ce comportement. Le système SHALL afficher un aperçu en direct de la formule avec les valeurs substituées.

#### Scenario: Saisie des variables
- **WHEN** l'utilisateur ouvre un code avec les variables `NUMERO` et `MONTANT` et saisit `0340000000` puis `5000`
- **THEN** l'aperçu affiche `#1*4*1*0340000000*5000#` en direct

#### Scenario: Aperçu avec variable vide
- **WHEN** une des variables n'est pas encore renseignée
- **THEN** l'aperçu conserve la syntaxe `{NOM_VARIABLE}` pour la valeur manquante

#### Scenario: Placeholder basé sur le nom de la variable
- **WHEN** l'utilisateur ouvre un code contenant la variable `{CODE}` et que le champ correspondant est vide
- **THEN** le champ affiche `CODE` comme placeholder

#### Scenario: Code enregistré sans texte indicatif
- **WHEN** l'utilisateur ouvre un code enregistré auparavant dont une variable n'a pas de texte indicatif associé
- **THEN** le champ affiche tout de même le nom de la variable comme placeholder
