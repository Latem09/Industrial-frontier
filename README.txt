INDUSTRIAL FRONTIER — VERSION 12
================================
INSTALLATION (GitHub Pages)
1. Extrayez le ZIP et déposez les fichiers à la racine du dépôt
   Industrial-frontier en remplaçant les anciennes versions.
2. Attendez la publication GitHub Pages et actualisez (Ctrl+F5).
3. V12 repart sur une nouvelle partie. Les sauvegardes V11 ne sont pas
   converties. Le stockage local p12 est indépendant ; la synchronisation
   Google utilise users/<uid>/saves/v12. Si les règles Firestore sont
   limitées à un ancien document, autorisez le nouveau au propriétaire.
   Ne désactivez pas la sécurité Firestore.

NOUVEAUTÉS
- Carte : tailles et positions visuelles stables, même avant découverte.
  Vue galactique étalée sans grille de fond ; distances et durées inchangées.
- Surfaces : dimensions variables par astre, terrains visibles après
  analyse orbitale, gisements révélés au rover ; chaînes montagneuses,
  ravins, rivières, mers et îles riches en ressources possibles.
  Ponts et tunnels MK1/MK2/MK3 : longueurs 5/10/15 km.
- Flotte : réservoirs explorateurs et ravitailleurs de 250 L.
- Chargement progressif : le seuil de départ n'empêche plus de charger
  les ressources immédiatement. Le cargo attend sur place si nécessaire.
- Tutoriel : signaux réels de la partie, chaîne fer ou nickel, validation
  des routes, suppression du bandeau une fois terminé.
- Recettes : recherche, entrées à gauche, sorties à droite, validation.
- Recherche : graphes horizontaux, prérequis, détails, zoom, machines
  reclassées. Atelier de taille dans Solides, raffineries séparées,
  mélangeur de liquides dans Liquides. Suppression des branches de
  prospection/cartographie/automatisation d'exploration superflues.
- Boutons de test : +1 000 000 Cr et déblocage de toutes les recherches.

COMPARTIMENTS
- Gaz et liquides séparés, sans distinction de stockage brut/transformé.
- Pour chaque type, sélectionner la ressource de chaque compartiment.
  Les réservoirs d'une même ressource cumulent leur capacité.
- QG, spatioports et entrepôts : MK1/MK2/MK3 = 1/2/4 compartiments.
- Gares : recherches de compartimentage indépendantes du niveau de gare.
- Terminaux commerciaux : MK1/2/3/4 = 1/2/4/8 ; modernisation globale.
  MK4 nécessite 75 de relation avec une planète pétrochimique.
- Attribuer d'abord des compartiments compatibles au départ et à l'arrivée
  de la route, puis choisir la ressource à transporter.
- Un compartiment ne peut pas être réattribué si le stock restant
  ne tient pas dans les autres compartiments de la même ressource.
- Les wagons et véhicules citernes ne mélangent pas leurs ressources.

TESTS ET LIMITES
- Tests moteur Node, interface DOM simulée et scénarios de stockage.
- Équilibrage provisoire (prix, capacités, flux).
- Le lancement Chromium dans cet environnement a échoué faute de binaire.
  Le rendu réel dans un navigateur et la connexion Firebase sont à tester.
- Aucune illustration ou bibliothèque graphique ajoutée.
