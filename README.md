# Industrial Frontier — Prototype 01

Jeu de gestion original, en HTML/CSS/JavaScript sans serveur ni dépendance. Pour GitHub Pages : extraire le ZIP puis déposer les quatre fichiers du jeu et ce README à la racine du dépôt. Ouvrir `index.html` pour jouer localement. Pas de compte requis. Sauvegarde locale ; pas d'évolution hors connexion. Vitesses pause, ×1, ×2, ×4.

## Prix et budget de test

Capital de départ : 1 000 000 Cr. Un lot complet :

| Matériel | Quantité | Prix total |
|---|---:|---:|
| Explorateur | 1 | 42 000 |
| Transporteur d'infrastructures | 1 | 90 000 |
| Cargo de solides | 1 | 85 000 |
| Ravitailleur | 1 | 76 000 |
| Module QG local | 1 | 65 000 |
| Excavatrice | 1 | 42 000 |
| Concentrateur | 1 | 48 000 |
| Fonderie | 1 | 62 000 |
| Entrepôt de solides | 1 | 27 000 |
| Camions | 4 | 48 000 |
| Terminal commercial | 1 | 55 000 |
| Nexium | 1 000 unités | 30 000 |
| **Total** | | **670 000** |

Il reste 330 000 Cr. Tout est provisoire. Le lot énergétique converti à 50 % donne 500 Nexium et 1 000 carburant.

## Première boucle — mode d'emploi

1. Dans QG & achats, achetez le matériel du tableau. Achetez le lot de 1 000 Nexium avec 50 % de conversion.
2. Dans Flotte, faites le plein de l'explorateur (et des autres vaisseaux), envoyez-le vers Ferrum-7. Après 8 secondes, le gisement est visible.
3. Envoyez le transporteur d'infrastructures vers Ferrum-7 avec 1 QG, 1 excavatrice, 1 concentrateur, 1 fonderie, 1 entrepôt et 4 camions. Le terminal reste au QG pour le second trajet vers Heliora.
4. Sur Ferrum-7, sélectionnez et posez les bâtiments : QG en premier ; excavatrice sur la zone ocre ; les autres bâtiments proches. Les rochers bloquent les routes. Exemple (coordonnées affichées à partir de 1) : QG (6,5), excavatrice (4,4), concentrateur (5,4), fonderie (6,4), entrepôt (6,3).
5. Affectez un camion par route : excavatrice → concentrateur (minerai), concentrateur → fonderie (concentré), fonderie → entrepôt (lingots), entrepôt → QG (lingots).
6. Envoyez le ravitailleur sur Ferrum-7 avec 200 Nexium et 200 carburants (capacité 400). Pour le prochain approvisionnement, retour au QG, plein si nécessaire, puis nouveau trajet. Les machines consomment même à l'arrêt faute de stock ; couper manuellement supprime la consommation, sauf coût de redémarrage de 600 Cr.
7. Ramenez le transporteur d'infrastructures à Asterion, chargez le terminal puis envoyez-le à Heliora. Dans Heliora, déployez le terminal.
8. Envoyez le cargo vide sur Ferrum-7. Dans la flotte, chargez les lingots disponibles au QG local (180 t maximum). Envoyez-les vers Heliora (directement ou via Asterion : deux voyages, rechargement manuel au QG). À l'arrivée, les lingots se vendent progressivement à 780 Cr/t, à 1,35 t/s. Retour du cargo au QG pour refaire le plein si nécessaire.

Les voyages durent 6, 8 ou 10 secondes à ×1. Les trajets routiers durent quelques secondes selon la distance. Les stocks sont mesurés en tonnes pour les marchandises et unités pour l'énergie/carburant (affichage simplifié).

## Limites du prototype

Une seule filière (fer), deux planètes et un astre de départ, gisement fixe, exploration spatiale simplifiée (révèle également le gisement), carte 2D schématique, véhicules et bâtiments stylisés en canvas. Les entrepôts et buffers des machines ont une capacité ; stocks commerciaux et énergétiques simplifiés. Le modèle complet des 52 ressources, génération procédurale, terrains, prêts, revente, fiscalité, technologies, pirates, exploration terrestre dédiée et automatisation spatiale sont à intégrer plus tard. Il est possible de couper/reprendre les machines, mais pas encore de déplacer les bâtiments ni de modifier les routes après création. Pour recommencer, bouton Nouvelle partie. Les prix et consommations sont des valeurs de test, non des valeurs finales.
