INDUSTRIAL FRONTIER — V17

Installation : décompresser le ZIP dans le dépôt GitHub Pages existant, remplacer les huit fichiers précédents et actualiser la page après déploiement.
Sauvegardes : V13 à V16 acceptées, migration automatique vers V17. Export JSON recommandé avant installation. L’ancienne identité du Supercargo Titanis est conservée pour les sauvegardes, avec ses nouvelles caractéristiques et son nouveau prix.

Nouveautés V17
- Finances : blocs pleine largeur, historique et coûts sans cases vides. Bandeaux Nexium et carburant, globaux et planétaires : cinq cases de largeur égale sur ordinateur. Tableau global aligné par période. Atlas : détails dépliables, fermés à l’ouverture.
- Carburant ferroviaire : consommation par train du mois en cours affichée correctement, historique conservé, lien vers la voie et la fiche du train.
- Revente différée : termine la mission, ne prend plus de nouvelle mission, retourne à sa base puis est revendu. Annulation possible avant la vente, sans réaffectation automatique si la route a déjà été quittée. Si les réserves sont pleines, l’excédent de carburant du réservoir de propulsion est perdu (confirmation). Une livraison bloquée ou un retour sans carburant doit être résolu avant revente.
- Flotte et achats : catégorie Transport lourd distincte ; cargo lourd standard à 7 US/j, consommation +25 %, réservoir +30 %.
- Offres exclusives : invisible tant que le monde est inconnu, puis verrouillée avec motif tant que la réputation est insuffisante. L’achat est de nouveau bloqué si la relation baisse ; les vaisseaux possédés et les recherches acquises restent disponibles.
- Novaris : Cargo industriel N-240 (25), ravitailleur N-240 (50).
- Kaldaris : Cargo K-250 (25), transporteur d’infrastructures K-20 (50).
- Ortheon : Cargo rapide O-100 (25), explorateur O-400 (50).
- Titanis : Supertransporteur T-40 (50), Supercargo de solides T-350 (50), Supercargo lourd T-12000 (75), Superravitailleur T-3000 (75).
- Les prix, vitesses, emports, consommations et réservoirs suivent les valeurs définies, avec les propositions convenues pour la gamme Kaldaris et les seuils Ortheon.

Validation : tests du moteur, missions des modèles exclusifs, verrouillage des achats, revente différée et annulation, route commerciale maintenue, ravitaillement automatique, train, migration V16 et antérieures, régressions V15/V16, pages et boutons dans DOM simulé. Le navigateur réel n’a pas pu être lancé dans l’environnement ; vérification visuelle et Firebase live à effectuer en conditions réelles.
