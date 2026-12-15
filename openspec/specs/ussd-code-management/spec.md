## Purpose

Gère le carnet de codes USSD de l'utilisateur : enregistrer, lister, modifier et supprimer des codes avec leurs variables nommées, le tout stocké hors-ligne sur l'appareil.

## Requirements

### Requirement: Enregistrer un code USSD
Le système SHALL permettre de créer un code USSD composé d'un nom et d'une formule contenant des variables au format `{NOM_VARIABLE}`. Le système SHALL détecter automatiquement chaque variable unique présente dans la formule et la présenter comme champ à remplir. Un code créé SHALL être persisté localement et immédiatement visible dans la liste des codes.

#### Scenario: Création réussie avec variables détectées
- **WHEN** l'utilisateur saisit un nom "MVola Retrait" et la formule `#1*4*1*{NUMERO}*{MONTANT}#` puis enregistre
- **THEN** le code est sauvegardé avec les variables `NUMERO` et `MONTANT` détectées automatiquement
- **AND** le code apparaît dans la liste de la page Home

#### Scenario: Aperçu des variables vide
- **WHEN** la formule saisie ne contient aucune variable `{...}`
- **THEN** le code est enregistré sans variable à remplir

#### Scenario: Variables en double
- **WHEN** la formule contient `{MONTANT}` plusieurs fois
- **THEN** une seule variable `MONTANT` est proposée à l'utilisateur

#### Scenario: Formule sans nom
- **WHEN** l'utilisateur tente d'enregistrer sans nom
- **THEN** le système empêche la sauvegarde et indique que le nom est requis

### Requirement: Placeholder des variables détectées
Le système SHALL afficher le nom de chaque variable détectée comme texte indicatif (placeholder) du champ correspondant, quel que soit le type de la variable. Le système SHALL NE PAS afficher d'exemple de valeur ni de texte indicatif vide à la place du nom de la variable.

#### Scenario: Placeholder pour tous les types de variables
- **WHEN** une formule contient les variables `{NUMERO}`, `{MONTANT}` et `{CODE}`
- **THEN** les textes indicatifs associés sont respectivement `NUMERO`, `MONTANT` et `CODE`

#### Scenario: Variable sans exemple de valeur
- **WHEN** une variable est détectée sans exemple de valeur prédéfini
- **THEN** son texte indicatif est le nom de la variable et non une chaîne vide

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

### Requirement: Modifier un code USSD
Le système SHALL permettre de modifier le nom et la formule d'un code existant. Les variables sont re-détectées depuis la formule modifiée et remplacées dans la fiche du code. Une modification SHALL être persistée et reflétée dans la liste ainsi que dans la page de détail dès le retour depuis l'édition.

#### Scenario: Modification d'un code
- **WHEN** l'utilisateur modifie la formule d'un code existant et valide
- **THEN** le code est mis à jour avec sa nouvelle formule et ses nouvelles variables
- **AND** la liste de la page Home reflète le changement

#### Scenario: Retour sur la page de détail après modification
- **WHEN** l'édition a été ouverte depuis la page de détail du code et que l'utilisateur valide la modification
- **THEN** la page de détail affiche le nom et la formule mis à jour sans passer par la page Home

### Requirement: Supprimer un code USSD
Le système SHALL permettre de supprimer un code. La suppression SHALL être confirmée avant d'être effective et irréversible.

#### Scenario: Suppression confirmée
- **WHEN** l'utilisateur demande la suppression d'un code et confirme
- **THEN** le code est définitivement retiré
- **AND** il n'apparaît plus dans la liste de la Home

#### Scenario: Suppression annulée
- **WHEN** l'utilisateur demande la suppression mais annule la confirmation
- **THEN** le code reste inchangé

### Requirement: Persistance hors-ligne
Le système SHALL stocker tous les codes localement sur l'appareil et fonctionner sans aucune connexion réseau.

#### Scenario: Données persistées après fermeture
- **WHEN** l'utilisateur quitte puis rouvre l'application
- **THEN** tous les codes enregistrés sont toujours présents et identiques

#### Scenario: Fonctionnement hors-ligne
- **WHEN** l'appareil est en mode avion
- **THEN** l'application fonctionne normalement et toutes les fonctionnalités restent disponibles