# Mini-boutique React

Une boutique avec catalogue, recherche, filtre et panier, en React et TypeScript.

## Lancer le projet

    npm install
    npm run dev

## Comparaison des deux ateliers

1. Appels à afficherPanier() et afficherCatalogue() :
   atelier 1: 7 fois ; atelier 2 : 0, React réaffiche quand l'état change.

2. Fichiers identiques : types.ts, catalogue.ts, outils.ts, panier.ts,
   car ils contiennent des données et des calculs, sans affichage.

3. Un avantage :React met l'affichage a jour tout seul quand l'etat change,et le code est decoupe en composants facile a retrouver.
   Une difficulté : transmetre la fonction onAjouter de composant en composant, et respecter les majuscule dans les noms de fichiers.