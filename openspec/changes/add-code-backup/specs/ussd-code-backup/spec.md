## Purpose

Permet de sauvegarder et restaurer le carnet de codes USSD dans un fichier local versionné, afin de survivre à une réinstallation, un changement d'appareil ou un partage entre utilisateurs.

## ADDED Requirements

### Requirement: Exporter le carnet de codes
Le système SHALL permettre d'exporter tous les codes enregistrés dans un fichier JSON versionné, ouvert via la feuille de partage du système. L'export SHALL inclure le nom, la formule, les variables, les dates et l'état d'épinglage de chaque code. Aucune donnée SHALL être envoyée automatiquement sur le réseau. Le système SHALL avertir l'utilisateur que le fichier contient des données personnelles en clair. Annuler le partage SHALL ne créer aucun fichier conservé et ne modifier aucune donnée.

#### Scenario: Export complet
- **WHEN** l'utilisateur déclenche « Exporter » depuis l'écran Sauvegarde
- **THEN** un fichier nommé `meky-backup-AAAA-MM-JJ.json` est proposé via la feuille de partage
- **AND** il contient tous les codes enregistrés

#### Scenario: Favoris préservés
- **WHEN** des codes épinglés existent au moment de l'export
- **THEN** leur état d'épinglage figure dans le fichier exporté

#### Scenario: Annulation de l'export
- **WHEN** l'utilisateur annule la feuille de partage
- **THEN** aucun fichier n'est conservé par l'application
- **AND** le carnet reste inchangé

#### Scenario: Avertissement de confidentialité
- **WHEN** l'utilisateur ouvre l'action d'export
- **THEN** le système indique que le fichier contient des données personnelles en clair

### Requirement: Importer un carnet de codes
Le système SHALL permettre de choisir un fichier de sauvegarde via le sélecteur de documents du système. Le système SHALL valider le format avant toute écriture et SHALL afficher un aperçu du contenu (nombre de codes, date d'export) avant confirmation. Lorsque le carnet n'est pas vide, le système SHALL proposer explicitement « Fusionner » ou « Remplacer ». Après import, le système SHALL afficher un résumé (ajoutés, mis à jour, ignorés) et la liste de la Home SHALL refléter le résultat.

#### Scenario: Import dans un carnet vide
- **WHEN** l'utilisateur importe une sauvegarde valide alors qu'aucun code n'est enregistré
- **THEN** tous les codes de la sauvegarde sont restaurés sans demander de stratégie

#### Scenario: Fusion avec un carnet existant
- **WHEN** l'utilisateur choisit « Fusionner »
- **THEN** les codes absents sont ajoutés et les codes existants sont conservés
- **AND** aucun code n'est dupliqué

#### Scenario: Remplacement du carnet
- **WHEN** l'utilisateur choisit « Remplacer »
- **THEN** le carnet actuel est remplacé par le contenu de la sauvegarde
- **AND** les codes absents de la sauvegarde ne sont plus présents

#### Scenario: Annulation de l'import
- **WHEN** l'utilisateur annule le sélecteur de documents ou l'aperçu
- **THEN** aucune donnée n'est modifiée

#### Scenario: Aperçu avant confirmation
- **WHEN** un fichier valide est sélectionné
- **THEN** le système affiche le nombre de codes et la date d'export avant de demander confirmation

### Requirement: Format de sauvegarde versionné et validation stricte
Le fichier de sauvegarde SHALL contenir un identifiant de format, une version de format, une date d'export, la version de l'application et la liste des codes. Le système SHALL refuser un fichier invalide, corrompu ou d'une version inconnue sans modifier les données existantes. L'import SHALL être atomique : en cas d'erreur, aucune écriture partielle ne SHALL subsister. En fusion, un code de même identifiant SHALL être mis à jour si sa date `updatedAt` est plus récente, sinon conservé ; importer deux fois le même fichier SHALL être sans effet supplémentaire.

#### Scenario: Fichier invalide refusé
- **WHEN** le fichier sélectionné n'est pas un JSON de sauvegarde Meky valide
- **THEN** le système affiche une erreur explicite et ne modifie aucun code

#### Scenario: Version inconnue refusée
- **WHEN** le fichier déclare une version de format non prise en charge
- **THEN** le système refuse l'import sans altérer le carnet

#### Scenario: Import idempotent
- **WHEN** l'utilisateur importe deux fois le même fichier en fusion
- **THEN** le second import n'ajoute ni ne duplique aucun code

#### Scenario: Conflit de même identifiant
- **WHEN** un code importé partage un identifiant avec un code existant mais a un `updatedAt` plus récent
- **THEN** la version la plus récente est conservée

#### Scenario: Atomicité
- **WHEN** une erreur survient pendant l'import
- **THEN** le carnet reste exactement dans son état antérieur

### Requirement: Fonctionnement hors-ligne de la sauvegarde
L'export et l'import SHALL fonctionner sans connexion réseau, en n'utilisant que le stockage local et les applications choisies par l'utilisateur pour le partage ou la sélection du fichier.

#### Scenario: Export hors-ligne
- **WHEN** l'appareil est en mode avion
- **THEN** l'export produit le fichier et ouvre la feuille de partage

#### Scenario: Import hors-ligne
- **WHEN** l'appareil est en mode avion
- **THEN** l'import d'un fichier local fonctionne normalement
