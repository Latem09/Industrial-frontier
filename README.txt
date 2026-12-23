INDUSTRIAL FRONTIER — V18

Installation : décompresser le ZIP dans le dépôt GitHub Pages existant, remplacer les huit fichiers précédents et actualiser la page après déploiement.
Sauvegardes : export JSON recommandé AVANT installation. Migration automatique des sauvegardes V13 à V17. Les identifiants des anciens modèles et le chemin de sauvegarde cloud sont conservés. Une mission spatiale déjà lancée en V17 conserve ses paramètres de vol jusqu'à son arrivée. Les affectations devenues incompatibles doivent être revues ; les marchandises existantes ne sont pas supprimées par la migration.

Nouveautés V18

1. Équilibrage des chaînes industrielles
- Débits d'extraction MK1/MK2/MK3 : 450/630/900 t par mois pour les solides, 450 000/630 000/900 000 L pour les liquides et autant de m³ pour les gaz.
- Aucun plafond artificiel de machines par gisement. Une surexploitation épuise les réserves ; les machines installées restent consommatrices de Nexium même si elles ne produisent plus.
- Capacités des camions MK1/MK2/MK3 : 30/50/80 t ou 30 000/50 000/80 000 L ou m³.
- Wagons MK1/MK2/MK3 : 60/100/160 t ou 60 000/100 000/160 000 L ou m³. Manutention cohérente entre les trois ressources.
- Rééquilibrage des réservoirs, spatioports, gares et compartiments du QG. Traitement de base des liquides et gaz harmonisé (225 000 unités d'entrée/mois, rendement 85 % au MK1). Prix des matières et recettes non concernés conservés.

2. Flotte spatiale
- 24 modèles, dont 8 standards et 16 exclusifs, sur neuf mondes vendeurs.
- Six nouveaux modèles : X-1000 (Chronos), TH-200 (Thalox), C-450 et C-180 (Chimera), V-400 (Vespera), R-6000 (Robyss).
- K-250 à 300 000 Cr ; O-100 à 250 L et 1 L/US ; T-350 à 450 t.
- Cargos liquides et gaz standard : 180 000 L ou m³, réservoir 120 L, 12 US/j, 0,9 L/US, 95 000 Cr.
- Transport lourd :
  Standard : 2 000 UP, 900 L, 5 US/j, 5 L/US, 240 000 Cr.
  R-6000 : 6 000 UP, 2 250 L, 4,5 US/j, 9 L/US, 450 000 Cr, réputation 50.
  T-12000 : 12 000 UP, 5 400 L, 4 US/j, 15 L/US, 1 000 000 Cr, réputation 75.
- Le carburant consommé au décollage dépend du modèle et de la gravité. Réduction existante de 85 % avec l'ascenseur spatial.
- Offres exclusives masquées avant découverte, puis soumises à la réputation requise.

3. Spécialisation des transports
- Produits finis ordinaires : uniquement cargos, camions et wagons ordinaires dédiés. Pièces lourdes : uniquement cargos, camions et wagons lourds.
- Critère de classement utilisé : une pièce occupant plus de 150 UP est lourde. Les six produits ainsi classés sont identifiables dans le catalogue.
- Une ancienne ligne ferroviaire incompatible peut nécessiter une nouvelle composition après livraison de sa cargaison existante.
- Les vaisseaux de très grande capacité dépendent de la place disponible au départ et à destination. Dimensionner les stocks, les quais et les réserves de carburant du réseau en conséquence ; une route automatique ne peut pas expédier plus que la capacité de stockage que sa destination peut recevoir.

4. Interface
- Tri des achats par famille puis par génération MK1, MK2, MK3.
- Unités cohérentes (t, L, m³, UP, UE) et affichages arrondis, en général à une décimale maximum. Les petites valeurs précises utiles, notamment la consommation de certains vaisseaux et les prix unitaires, gardent leurs décimales nécessaires. Les calculs internes conservent leur précision.
- Mise à jour des fiches, recherches, catalogues et informations logistiques.

Validation
- 22 suites de vérification du moteur réussies : catalogue, extraction, stockage, trains, transport lourd, missions, décollage, ravitaillement, épuisement des gisements et migration V17.
- Sur deux mois simulés, les trois chaînes de test comparables mine → camion → cargo automatique ont livré respectivement 360 t, 360 000 L et 360 000 m³.
- 13 pages principales et contrôles ciblés validés dans un DOM simulé, y compris les onglets de flotte et le pont de sauvegarde.
- La vérification visuelle dans un navigateur réel et la connexion Firebase réelle restent à effectuer après déploiement.
