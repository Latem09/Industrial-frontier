INDUSTRIAL FRONTIER — VERSION 10
================================
Installation GitHub Pages :
1. Dans la V09, exporter une sauvegarde JSON avec le bouton Exporter.
2. Extraire tous les fichiers de cette archive et les déposer à la racine
   du dépôt Industrial-frontier en remplaçant les anciennes versions.
   Le nouveau fichier data.js est indispensable.
3. Attendre la publication GitHub Pages, actualiser la page (Ctrl+F5).
4. La sauvegarde V09 est convertie automatiquement. Si nécessaire,
   importer le JSON exporté. La connexion Google conserve son espace de
   sauvegarde existant. Ne pas aller sur « Nouvelle partie » pour migrer.
   L'ancienne quantité fractionnaire d'objets finis est arrondie vers le
   haut à la migration afin de ne pas perdre de marchandise.

CONTENU
- 47 mondes commerciaux/fournisseur, 12 familles, mondes uniques,
  Asterix et secteur initial préservés, univers procédural déterministe
  (environ 250 astres au total, selon la graine).
- 52 ressources naturelles, 304 marchandises, 271 recettes jouables,
  dont 96 produits finis distincts. Nouvelle encyclopédie.
- Astéroïdes/lunes à petits gisements non régénérants ; planètes
  à gisements diversifiés et régénérants. L'ancien A01 reçoit de l'or.
- Atlas commercial des mondes découverts ; atlas des mondes uniques
  masqués avec indices.
- Liquides L, gaz m³, solides t, produits finis en objets entiers et UP.
  Citernes et cargos spécialisés, véhicules et entrepôts lourds.
  Les gaz/liquides ne se mélangent pas dans un véhicule/citerne.
- Vente automatique, prix/demande variables sur les marchés noirs,
  relations commerciales et réduction des taxes aux paliers de 25.
  Origines suivies dans les nouveaux lots ; surtaxe liée à l'extraction
  cumulée par rapport à la réserve initiale des gisements.
  Les anciens stocks sans origine ne sont pas rétroactivement sanctionnés.
- Routes spatiales commerciales vertes, superpositions terrestres
  grises sur les segments réellement communs.
- Détail des décollages/croisières, durée, distance et coût par trajet.
- Un seul spatioport sur chaque astre. Revente confirmée avec pertes de
  stocks ; les autres bâtiments restent, les réservoirs indépendants
  conservent leurs stocks dans leur capacité, les routes spatiales
  attendent la reconstruction. Avant revente, suspendre les routes
  terrestres liées et attendre le retour des camions ; recréer ensuite
  les liens du nouveau port.

VÉRIFICATIONS ET LIMITES
Tests automatisés du moteur : catalogue et couverture des débouchés,
graine reproductible, migration V09, objets indivisibles, cargaisons
lourdes, citernes, suspension/reprise de routes, sérialisation.
20 graines testées pour la présence de toutes les ressources et la
proximité d'un astre utilisable près des marchés.
Les principales fonctions d'affichage ont été exécutées dans un
environnement JavaScript simulé, pas dans un navigateur graphique.
Le calibrage des prix, des ratios, des débits et des taxes est initial :
il repose sur les coûts des intrants, du Nexium et une provision de
transport. Il faudra affiner sur des parties complètes. Les conversions
d'état peuvent avoir une marge négative (pas d'arbitrage garanti).
Les attaques de pirates, recrutement de capitaines, bonus diplomatiques
spéciaux et ascenseurs spatiaux relèvent de futures implémentations.
