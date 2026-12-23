INDUSTRIAL FRONTIER — V16

Installation : décompresser le ZIP dans le dépôt GitHub Pages existant, remplacer les fichiers précédents et actualiser la page après déploiement.
Sauvegardes : V13 à V15 conservées. Export JSON recommandé avant installation. Les anciennes données de ventes ne permettent pas toujours de reconstruire les revenus bruts ni les taxes réellement payées ; les périodes dont le détail manque affichent un tiret, sans estimation inventée.

Nouveautés :
- Tableaux de bord : production industrielle et ventes commerciales distinctes ; sites exploités séparés des partenaires commerciaux. Revenus bruts, taxes et revenus nets, moyennes glissantes mensuelles sur 3 et 12 mois terminés.
- Suppression des projections de consommation, production et ventes du mois en cours. Les calculs de capacité théorique et les prévisions internes de ravitaillement restent disponibles. Les moyennes reposent sur les mois disponibles.
- Finances : coûts valorisés du mois en cours, moyenne 3 mois, moyenne 12 mois, totaux ; bilan financier historique.
- Nexium/carburant : bandeaux et tableaux chiffrés, volumes et coûts moyens, suppression de la ligne « ancien historique non ventilé », transports terrestres puis spatiaux, cinq plus gros consommateurs affichés par défaut et listes extensibles.
- Ravitailleurs : plein au départ, pas de plein à la destination ravitaillée, appoint strictement nécessaire si le retour ne peut être accompli.
- Trains : validation des parts souhaitées à 100 % par catégorie chargée, total en couleur, ressources et paramètres filtrés en fonction des wagons.
- Camions : modèles compatibles MK1, MK2, MK3 sur la même route ; choix du camion à ajouter/retirer, restitution après la fin de la livraison, paramètres individuels, messages précis. Le dernier camion nécessite la suppression de la route.
- Arbre de recherche : cadence maximale chiffrée, consommation et capacités ; cycles selon recette.
- Équilibrage : demande de tous les lingots chez Heliora divisée par 2 ; débit théorique de toutes les machines d'extraction, transformation et assemblage divisé par 2. Prix, consommation de Nexium et stockages internes inchangés.

Tests effectués : moteur JS, DOM simulé, sauvegardes, boutons Max, huit ravitailleurs, retour sans prélèvement et appoint exceptionnel, trains mixtes et parts, retrait d'un camion en circulation, moyennes trimestrielles et annuelles, top 5, intégrité ZIP. La validation visuelle en navigateur réel et l'équilibrage en partie restent à réaliser.
