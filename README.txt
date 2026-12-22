INDUSTRIAL FRONTIER — VERSION 11
================================
INSTALLATION (GitHub Pages)
1. Si vous voulez conserver une trace de votre V10, exportez sa sauvegarde.
2. Extrayez le ZIP et déposez tous les fichiers à la racine du dépôt
   Industrial-frontier en remplaçant les anciennes versions.
3. Attendez la publication GitHub Pages et actualisez (Ctrl+F5).
4. V11 commence une nouvelle partie. Les sauvegardes V10 ne sont pas
   converties. Le stockage local p11 est indépendant ; la synchronisation
   Google utilise users/<uid>/saves/v11. Si les règles Firestore sont
   limitées à main, autorisez le document v11 à son propriétaire uniquement.

CONTENU
- Recherche : cinq domaines et 226 technologies/niveaux, avec arbres,
  prérequis, progression diplomatique, garde-fous d'achat et modèles MK.
- Machines : 100/140/200 % de débit, 100/120/140 % de Nexium,
  100/150/200 % de buffers. Remplacement physique des machines.
- Terminaux commerciaux : modernisation globale de la capacité ;
  achats au dernier niveau. Gros produits transportés en UP.
- Mélangeur de liquides, recettes nouvelles et débouchés commerciaux.
- Carte : identifiants Sxxx, tailles variées, zoom initial plus large,
  filtres incluant les vaisseaux. Dimensions 1 km/case.
- Explorateurs et ravitailleurs : réservoir 300 L, vitesses 15 et 6 US/j.
  Bases d'affectation, retour automatique, escales, analyse orbitale.
  Rovers, détection/prospection, file de destinations et secteurs.
- QG : stockage, énergie, achats automatiques, réserve stratégique,
  priorités, prévision, responsables de secteur, manutention.
- Génie civil : routes persistantes, ponts et tunnels manuels,
  coût et longueur/largeur, voies ferrées droites et passages à niveau.
- Trains : locomotives et wagons (10 maximum), gares, escales,
  seuils de chargement/déchargement par catégorie, stocks et carburant.
- Orbital : ascenseurs (Ferrath 75) et chantiers autonomes (Genesis 100).
- Atlas des uniques : noms connus, localisation masquée avant exploration.
- Aucune image externe ni bibliothèque graphique ajoutée.

COMMENT UTILISER LE FERROVIAIRE
1. Rechercher la voie ferrée, les gares, la locomotive et les wagons.
2. Acheter puis livrer les gares et le matériel sur l'astre.
3. Dans Surface > Infrastructures de transport, choisir Voie ferrée
   puis cliquer les deux extrémités d'une ligne droite ; valider.
4. Installer au moins deux gares sur la ligne (cases explorées).
5. Utiliser Ferroviaire > Composer un train. Choisir les wagons et
   les gares, ajouter les ressources à charger/décharger et régler
   les quatre seuils par gare. Le train revient en sens inverse.
6. Créer les routes routières reliant les usines et les gares.
   Pour une traversée perpendiculaire, livrer et installer un passage à niveau.
   Les ouvrages seuls ne sont pas des routes : construire la route ou
   le rail par-dessus. Supprimer d'abord les itinéraires utilisateurs
   avant de détruire une infrastructure.
7. Un train suspendu, vide et en gare peut être modifié ou dissous.

TESTS ET LIMITES
- Équilibrage provisoire : en particulier coûts, flux, vitesses et prix.
- Tests Node : node test-v11.cjs et node test-ui-v11.cjs (DOM simulé).
- Le lancement Chromium dans cet environnement a échoué faute de binaire.
  Le rendu réel dans un navigateur et la connexion Firebase sont à tester.
- Les compartiments de stockage sont attribués aux matériaux selon les
  stocks présents ; pas de mélange entre compartiments. Les simulations
  de trains ne modélisent pas les collisions entre convois.
- Défense et sécurité restent hors de cette mise à jour.
