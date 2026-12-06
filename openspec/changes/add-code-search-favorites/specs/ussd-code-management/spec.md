## MODIFIED Requirements

### Requirement: Lister les codes enregistrés
Le système SHALL afficher sur la page Home la liste de tous les codes enregistrés, chacun avec son nom et un aperçu de sa formule. La liste SHALL être ordonnée en plaçant d'abord les codes épinglés, puis les autres, chaque groupe restant trié par date de création croissante. Le système SHALL fournir une recherche filtrant la liste à la frappe sur le nom et la formule, sans tenir compte de la casse. En l'absence de code, le système SHALL afficher un état vide avec une invitation à créer un premier code. Lorsqu'une recherche ne renvoie aucun résultat, le système SHALL afficher un état vide distinct proposant d'effacer la recherche.

#### Scenario: Affichage des codes
- **WHEN** au moins un code est enregistré
- **THEN** la Home liste chaque code avec nom et formule

#### Scenario: Aucun code enregistré
- **WHEN** aucun code n'est enregistré
- **THEN** la Home affiche un message invitant à créer un premier code

#### Scenario: Recherche par nom
- **WHEN** l'utilisateur saisit un terme correspondant au nom d'un ou plusieurs codes
- **THEN** la liste ne montre que les codes dont le nom contient ce terme, sans tenir compte de la casse

#### Scenario: Recherche par formule
- **WHEN** l'utilisateur saisit un fragment présent dans la formule d'un code
- **THEN** ce code apparaît dans les résultats filtrés

#### Scenario: Recherche sans résultat
- **WHEN** le terme saisi ne correspond à aucun code
- **THEN** la Home affiche un état vide de recherche proposant d'effacer la recherche

#### Scenario: Effacement de la recherche
- **WHEN** l'utilisateur efface le terme recherché
- **THEN** la liste complète réapparaît dans son ordre normal

#### Scenario: Ordre des codes épinglés
- **WHEN** au moins un code est épinglé et la recherche est vide
- **THEN** les codes épinglés apparaissent avant les codes non épinglés, chaque groupe restant trié par date de création

## ADDED Requirements

### Requirement: Épingler un code favori
Le système SHALL permettre d'épingler puis de désépingler un code depuis la liste de la Home. L'état d'épinglage SHALL être persisté localement et SHALL rester identique après fermeture et réouverture de l'application. Les codes enregistrés avant l'ajout de cette fonctionnalité SHALL être traités comme non épinglés.

#### Scenario: Épingler un code
- **WHEN** l'utilisateur épingle un code depuis la Home
- **THEN** le code est marqué comme épinglé
- **AND** il remonte en tête de liste à la prochaine actualisation

#### Scenario: Désépingler un code
- **WHEN** l'utilisateur désépingle un code épinglé
- **THEN** le code redevient non épinglé et reprend sa position selon sa date de création

#### Scenario: Persistance de l'épinglage
- **WHEN** l'utilisateur ferme puis rouvre l'application
- **THEN** les codes restent épinglés ou non selon leur dernier état

#### Scenario: Compatibilité des codes existants
- **WHEN** des codes ont été enregistrés avant l'ajout de l'épinglage
- **THEN** ils sont lus comme non épinglés, sans perte de données
