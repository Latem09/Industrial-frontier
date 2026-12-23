INDUSTRIAL FRONTIER — VERSION 19
================================

INSTALLATION
------------
1. Avant mise à jour, exporter la sauvegarde JSON de la V18 (bouton Exporter).
2. Décompresser le ZIP dans le dépôt GitHub Pages existant, remplacer les huit
   fichiers précédents et vérifier que index.html est bien à la racine.
3. Après déploiement, recharger la page. Les fichiers utilisent le suffixe v=19.
4. Si nécessaire, importer la sauvegarde exportée.

Les sauvegardes V13 à V18 sont migrées automatiquement. Les noms, possessions,
stocks, recherches, statistiques existantes et coordonnées physiques de la
galaxie sont conservés. Une mission déjà engagée sous une version antérieure
termine son vol sans appliquer rétroactivement les nouveaux risques. La nouvelle
génération d'univers protège la région de départ contre les zones les plus
dangereuses ; ce déplacement préventif des marchés ne concerne pas les parties
déjà créées. Le chemin de sauvegarde locale et cloud n'est pas modifié.

NOUVEAUTÉS V19
--------------
1. Carte galactique et diplomatie
- Grille de 25 x 25 secteurs hexagonaux (625 secteurs).
- Filtres : secteurs, influence diplomatique, sécurité/piraterie.
- 47 profils commerciaux, H0/C1/C2, seuil maximal d'exploitation et danger
  distinct pour chaque couronne. Les marchés noirs n'imposent pas de plafond.
- Une planète non découverte n'applique ni influence ni piraterie.
- Les réglementations superposées sont indépendantes ; à profondeur identique,
  la piraterie la plus élevée prévaut, tandis qu'une couronne intérieure
  prévaut sur une zone plus extérieure.
- Un corridor pour une couronne ou deux corridors continus pour deux couronnes,
  choisis à partir de la graine du monde, divisent le risque par deux.
  Aucun corridor sur les marchés noirs.

2. Navigation et piraterie
- Routes commerciales, ravitaillement automatique et missions manuelles :
  aperçu des hexagones, danger et possibilité de cliquer pour choisir les
  points de passage à l'aller. Les escales ravitaillement restent disponibles.
- Le retour à vide emprunte le trajet le plus court compatible avec l'autonomie.
- Risque cumulé à l'aller : 1 - produit(1 - risque de chaque entrée).
- À chaque entrée dans un secteur actif, un cargo chargé peut être attaqué.
  Toute la marchandise est perdue ; le vaisseau, les infrastructures embarquées
  et le carburant de propulsion ne sont pas détruits. Les explorateurs,
  transporteurs d'infrastructures et vaisseaux vides ne sont pas attaqués.
- Les pertes sont valorisées aux prix de référence du catalogue, sans
  déduire une deuxième fois le coût des marchandises de la trésorerie.

3. Sécurité
- Onglet recrutement, gestion, affectation hexagonale, carte et piraterie.
- Quatre profils provisoires servent à tester les rayons 0, 1, 2 et les
  coefficients de protection. Catalogue final, noms, tarifs et salaires à
  convenir lors d'une future mise à jour.
- Les recrues apparaissent après découverte de leur planète, une seule
  occurrence active par profil. On peut les réaffecter ou les congédier.
- En cas de chevauchement, le coefficient de protection le plus élevé est
  appliqué. Un salaire impayé suspend l'effet jusqu'au règlement mensuel suivant.

4. Exploitation et sanctions
- Taux = débit nominal des machines installées / régénération mensuelle x 100.
  Les machines arrêtées sont incluses ; les limitations réelles de production
  ne réduisent pas le taux réglementaire.
- Respect : bonus mensuel de réputation ; surexploitation : pénalité
  proportionnelle au dépassement, plafonnée à -8 par planète et par mois.
  Calcul proratisé à partir de la découverte.
- Paliers existants : majoration fiscale à -25/-50, embargo à -75,
  blocage industriel et commercial à -100.
- Les gisements des lunes et astéroïdes ont désormais une régénération
  positive, généralement lente. Aucun plafond de machines installables.

5. Ravitaillement automatique et flotte
- Le seuil choisi déclenche un lot de ravitaillement visant 100 % du stock.
  La marchandise en transit est comptabilisée pour éviter les départs
  redondants avec de très petites cargaisons. Une dernière livraison
  partielle reste possible. L'autonomie dépend toujours de la flotte,
  du carburant disponible et des escales.
- Réduction de 25 % sur les vaisseaux exclusifs de la planète à 100/100
  de réputation ; la revente reste à 50 % du prix catalogue.
- Tous les modèles, équilibrages et spécialisations de la V18 sont conservés.

6. Tableaux de bord
- Mois en cours, mois dernier terminé, moyennes des 3 et 12 derniers mois
  terminés. Les mois déjà enregistrés en V18 restent disponibles pour les
  indicateurs préexistants. Les pertes de piraterie antérieures à V19 ne
  sont pas inventées ; les périodes sans mesure affichent un tiret.
- Pertes par catégorie en volume et en valeur, nombre d'attaques, coûts de
  recrutement et salaires, classement cliquable des secteurs, journal.
- Les grandes tables sont défilables horizontalement.

VALIDATION
----------
Tests automatisés du moteur : catalogue et remise, 625 secteurs,
découverte, chevauchements, corridors, capitaines, traversées d'hexagones,
risque cumulé, détours/retour, attaque en vol et archive, lots de
ravitaillement, réglementation et migration V18.
Test de régression ravitaillement : 34 ravitailleurs disponibles, 600 UE
manquantes ; deux départs seulement (400 et 200 UE).
Vérifications de rendu JavaScript sur 19 écrans/états avec DOM simulé.
Les essais ne remplacent pas une partie complète dans un navigateur.
La synchronisation Firebase en ligne n'a pas été vérifiée.
