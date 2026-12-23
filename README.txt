INDUSTRIAL FRONTIER — V15

Installation : décompresser le ZIP dans le dépôt GitHub Pages existant, remplacer les fichiers précédents et actualiser la page après déploiement.
Sauvegardes : compatibilité locale et cloud V13/V14 conservée. Exporter une sauvegarde JSON au préalable est conseillé. Les nouveaux gisements de pierres sont générés sur les astres non explorés et dans les nouvelles parties.

Principales évolutions :
- Trains : 12 wagons maximum, un seul train par voie, gares numérotées. Chargement plus progressif, parts souhaitées par marchandise, anticipation des stocks et des livraisons en cours, redistribution des capacités non utilisées. Chargement des gares intermédiaires au retour optionnel. Train plus rapide et moins gourmand en carburant.
- Conteneurs : égalité des capacités camion/wagon par famille et niveau. Solides 30/50/80 t ; produits finis 450/750/1200 UP ; liquides et gaz 24000/40000/64000 L ou m³ ; lourds 1800/3000/4800 UP. Transport lourd plus lent et énergivore.
- Infrastructure : dernier niveau de pont/tunnel construit automatiquement, ouverture sur case d'obstacle uniquement. Ascenseur spatial remplace le spatioport (MK3 requis), décollage -85 %.
- Ravitaillement : 400 UE de Nexium ou 600 L de carburant, réservoir de propulsion 250 L distinct. Calcul des besoins anticipés, plusieurs ravitailleurs si déficit important, aucun plafond fixe de quatre. Boutons Max corrigés.
- Interface : menu latéral réorganisé, catégories clairement séparées, achat organisé par famille et niveau, équipements verrouillés masqués. Missions manuelles repliées en quittant la flotte, raccourci livraison depuis la carte. Aperçus imports/exports repliés et moyenne trois mois. Tableaux d'exportations et d'importations sans doublons.
- Commerce : vue générale incluant les importations, stockage séparé et catégories pertinentes uniquement. Atlas commercial, exploitable, unique séparés.
- Industrie : rubis, saphirs, émeraudes, transformations et recettes associées ; petits gisements rares et régénération limitée.

Tests automatisés réalisés en moteur JavaScript et DOM simulé : ouverture des pages, recherche, carte, sauvegardes, boutons Max, égalité camion/wagon, train à trois gares, huit ravitailleurs avec déficit important. Tests de jeu réel et équilibrage économique restent à faire.
