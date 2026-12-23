INDUSTRIAL FRONTIER — VERSION 20
================================

INSTALLATION
------------
1. Exporter sa sauvegarde JSON de la V19 avant installation.
2. Décompresser le ZIP dans le dépôt GitHub Pages existant, remplacer les huit
   fichiers précédents et vérifier que index.html est à la racine.
3. Recharger la page après le déploiement. Les fichiers utilisent le suffixe v=20.
4. Si nécessaire, importer la sauvegarde exportée.

Les sauvegardes V13 à V19 sont reconnues. Les coordonnées des parties existantes
sont conservées, y compris les chevauchements historiques. L'isolement des marchés
noirs s'applique exclusivement aux nouveaux univers générés en V20.
Les quatre mercenaires provisoires sont supprimés. Si l'un était sous contrat,
son prix initial est remboursé une seule fois (enregistré avec les reventes et
remboursements). Les missions spatiales, installations et autres données existantes
ne sont pas modifiées par cette opération.
Le chemin de sauvegarde locale et cloud est inchangé.

NOUVEAUTÉS
----------
1. Mercenaires
- Les 12 profils définitifs remplacent les 4 provisoires. Noms, organisations,
  vaisseaux, biographies et mondes de recrutement correspondent au catalogue validé.
- Capitaines : 1 secteur ; commandants : 7 secteurs ; amiraux : 19 secteurs.
  Diviseurs de danger distincts, allant de 1,5 à 4.
- Réputation minimale : 25 / 50 / 75 pour les grades respectifs, sauf les
  six interlopes des marchés noirs (aucun minimum). Le monde doit être découvert.
- Une fois recruté, le contrat subsiste malgré une baisse de réputation.
  Réaffectation gratuite, révocation à tout moment. Une nouvelle embauche exige
  de repayer intégralement le recrutement et de satisfaire à nouveau les conditions.
- Un seul contrat actif par mercenaire. Salaire acquis au prorata du temps sous
  contrat et réglé en fin de mois, y compris en cas de révocation en cours de mois.
  Un salaire impayé devient un arriéré ; la protection du mercenaire actif est
  suspendue jusqu'au règlement. Pas d'indemnité de révocation.
- Masse salariale, salaires acquis, arriérés, dépenses réellement débitées,
  recrutement et historique financier sont visibles dans Sécurité et Finances.

2. Mode test
- « Tout débloquer » active toutes les recherches et les 24 vaisseaux et
  12 mercenaires, sans filtre de découverte ni exigence de réputation.
- Les prix sont inchangés. Le mode test ne découvre aucune planète, n'active
  aucune nouvelle influence et ne modifie pas les relations diplomatiques.

3. Carte galactique
- Dans tous les filtres sectoriels, cliquer sur un astre ouvre sa fiche ;
  cliquer dans un hexagone libre ouvre sa fiche sectorielle.
- La fiche sectorielle liste les astres découverts du secteur (coordonnées du
  centre). Chacun est cliquable. La fiche de l'astre comporte un lien vers
  son secteur lorsque la grille est affichée.
- Les couleurs d'influence correspondent aux familles commerciales, avec des
  nuances par planète, des remplissages désaturés semi-transparents, des
  contours discrets, des hachures multicolores pour les chevauchements et une légende.
- Génération V20 : les quatre marchés noirs sont isolés strictement des zones
  d'influence et de danger de tous les autres marchés, y compris entre eux.
  Les zones les plus dangereuses sont maintenues à l'écart de la région initiale.
  Les anciennes cartes ne sont pas redistribuées.

4. Ravitaillement
- Un lot est créé seulement quand le stock réel de la ressource passe le seuil choisi.
- Le besoin est limité au déficit réel par rapport à 100 %, cargaisons en transit
  déduites. Il n'est jamais augmenté par une prévision de consommation.
- Le lot ne grossit pas pendant son exécution ; pas de nouveau déclenchement tant
  que les livraisons du lot précédent sont encore en transit.
- La recherche de ravitaillement anticipé fournit désormais une prévision
  indicative des réserves à l'arrivée, sans influencer le seuil de dispatch.
- Les éventuels anciens lots V19 sont réinitialisés à la migration, mais les
  livraisons déjà en vol suivent leur trajet.

5. Pilotage
- Tableaux statistiques compacts, titres sur plusieurs lignes, groupes de
  volume et valeur, en-têtes uniformes. Les tableaux de bord/finances utilisent
  toute la largeur de travail sur PC ; le journal reste accessible en dessous.
- Le tableau global ne remonte plus les saturations de machines, camions ni
  entrepôts : il affiche seulement les alertes stratégiques (réserves faibles,
  sanctions, épuisement, blocage de vaisseau, piraterie, arriérés salariaux).
  Les alertes locales restent dans les tableaux planétaires.
- Le panneau d'alertes conserve son noeud de défilement lors des rafraîchissements.
- Diplomatie : tous les mondes découverts sont repliés à l'ouverture, avec
  réputation, relation et évolution du mois. Détails à la demande ; plusieurs
  fiches peuvent rester dépliées pendant l'actualisation.

Les mécaniques V18 et V19 sont conservées : industrie, flotte, transports,
piraterie, réglementation, stockage, itinéraires et statistiques historiques.

VALIDATION
----------
10 suites automatisées moteur réussies (catalogue, offres, mode test, protection,
salaires proratisés, impayés, ravitaillement, migration, navigation, génération).
Génération testée sur 16 graines distinctes : aucun chevauchement de zones des
marchés noirs.
Scénario de 34 ravitailleurs, réserves 1 000 UE et 1 000 L à 49 % :
3 départs seulement (510 UE et 510 L livrables au total). À 85 % avec le mode test,
aucun départ supplémentaire injustifié.
25 vérifications JavaScript d'écrans et d'états, DOM simulé.
Un navigateur réel et la synchronisation Firebase en ligne n'ont pas été testés.
