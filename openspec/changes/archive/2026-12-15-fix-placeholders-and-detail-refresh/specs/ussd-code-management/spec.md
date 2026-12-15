## ADDED Requirements

### Requirement: Placeholder des variables détectées
Le système SHALL afficher le nom de chaque variable détectée comme texte indicatif (placeholder) du champ correspondant, quel que soit le type de la variable. Le système SHALL NE PAS afficher d'exemple de valeur ni de texte indicatif vide à la place du nom de la variable.

#### Scenario: Placeholder pour tous les types de variables
- **WHEN** une formule contient les variables `{NUMERO}`, `{MONTANT}` et `{CODE}`
- **THEN** les textes indicatifs associés sont respectivement `NUMERO`, `MONTANT` et `CODE`

#### Scenario: Variable sans exemple de valeur
- **WHEN** une variable est détectée sans exemple de valeur prédéfini
- **THEN** son texte indicatif est le nom de la variable et non une chaîne vide

## MODIFIED Requirements

### Requirement: Modifier un code USSD
Le système SHALL permettre de modifier le nom et la formule d'un code existant. Les variables sont re-détectées depuis la formule modifiée et remplacées dans la fiche du code. Une modification SHALL être persistée et reflétée dans la liste ainsi que dans la page de détail dès le retour depuis l'édition.

#### Scenario: Modification d'un code
- **WHEN** l'utilisateur modifie la formule d'un code existant et valide
- **THEN** le code est mis à jour avec sa nouvelle formule et ses nouvelles variables
- **AND** la liste de la page Home reflète le changement

#### Scenario: Retour sur la page de détail après modification
- **WHEN** l'édition a été ouverte depuis la page de détail du code et que l'utilisateur valide la modification
- **THEN** la page de détail affiche le nom et la formule mis à jour sans passer par la page Home
