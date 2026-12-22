INDUSTRIAL FRONTIER — V14

Installation : décompresser le ZIP à la racine du dépôt GitHub Pages existant, remplacer les fichiers précédents et actualiser la page après déploiement.

Sauvegardes : la V14 accepte les sauvegardes V13, locales et cloud. Le même emplacement est utilisé ; exporter une sauvegarde JSON avant la mise à jour est conseillé. Les anciennes routes sans itinéraire sont nettoyées. Les routes terrestres déjà supprimées par V13 ne peuvent pas être reconstituées automatiquement.

CORRECTIFS V14
- Missions manuelles : révision des sélections selon les stocks réels, capacité recalculée, contrôles au départ. Les modules fantômes ne bloquent plus les autres transporteurs. Idem pour les cargos.
- Spatioports : possibilité de pré-livrer les modules de remplacement, de sélectionner le modèle livré, un seul port installé. Vente avec avertissement, routes spatiales mises en attente, reprise après installation et disponibilité des stocks. Routes terrestres conservées et reconnectables, automatiquement au même emplacement si compatibles ; sinon bouton de reconnexion. Réattribuer les compartiments de liquides et de gaz si nécessaire. Suppression des traces de routes inutilisées, maintien des tronçons partagés.
- Routes terrestres : points de passage numérotés et supprimables individuellement, cases potentiellement praticables surlignées, dernier trajet valide conservé en cas de clic invalide. Les matériaux sont affichés dans les aperçus des itinéraires superposés.
- Ponts et tunnels : largeur unique d'une case, seules les cases d'obstacle comptent ; construction d'une seule case possible ; longueur et coût affichés pendant le tracé ; motifs de refus détaillés. Les niveaux permettent 5, 10 et 15 km.
- Trains : voies ferrées cliquables (position, statut, wagons, trajet, carburant et débits) ; édition en service des seuils, sans réinitialiser la cargaison. Pour changer le matériel ou les arrêts, suspendre en gare ; les wagons chargés sont protégés. Charges maximales par catégorie et par matériau ; différenciation des attentes et des wagons pleins. Départ forcé vers la gare suivante sans contourner l'autonomie. Chargement/déchargement progressifs, accélérés par le niveau de gare. Dissolution après arrivée et déchargement ; si aucune capacité n'est disponible, annulation possible ou perte volontaire des stocks après confirmation. Départ forcé également pour camions et cargos avec une cargaison partielle.
- Recettes locales placées en premier, tri alphabétique dans chaque groupe.
- Ressources naturelles triées par abondance décroissante, puis alphabétiquement.
- Configuration des compartiments de gaz et de liquides repliée par défaut à l'ouverture des pages.

TESTS
Moteur : transport intermodal, remplacement du port avec livraison préalable, vente de 180 t après réactivation de la route commerciale, transporteurs partageant un stock, train bloqué puis modifié et débloqué, transferts graduels, dissolution, tunnel d'une case, suppression des tracés, migration V13, tests catalogue et stockage.
Interface : vérifications dans un DOM simulé ; contrôle en navigateur réel et synchronisation Firebase réelle encore à réaliser.
Les débits de manutention des trains sont provisoires : 25 unités de capacité par seconde simulée pour solides/produits, 5000 L ou m³ pour fluides, multipliés par 1/1,5/2,25 selon le niveau de gare.
Les zones d'influence et la dangerosité restent non activées.
