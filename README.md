# Amna Douceur — site de démonstration

Marque de soins naturels pour cheveux crépus, bouclés et ondulés (Sénégal, Dakar en premier marché).
Site statique : HTML, CSS et JavaScript, sans outil de compilation ni dépendance externe.

## Contenu du dossier
- `index.html` : page unique (l'application s'affiche dans `#app`)
- `styles.css` : styles version mobile (affichage téléphone, centré sur grand écran)
- `data.js` : produits, prix, textes, règles du diagnostic et de la routine
- `app.js` : navigation, panier, diagnostic, commande, assistante
- `assets/fonts/` : polices (Montserrat, Inter)
- `assets/img/` : logo officiel et photos (produits, Femme / Homme / Enfant). Une photo par produit, nommée comme l'identifiant du produit (ex. `karite.jpg`)

## Voir le site sur son ordinateur
Dans ce dossier : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000
(ou double-clic sur `index.html`, mais certains navigateurs bloquent alors les polices).

## Mettre le site en ligne gratuitement
**Netlify (le plus simple)** : aller sur https://app.netlify.com/drop et glisser-déposer ce dossier.
Un lien public est créé tout de suite. Dans « Site settings », on peut changer le nom du lien.

**GitHub Pages** : créer un dépôt, y envoyer tous les fichiers, puis Settings → Pages → Deploy from a branch → `main` / racine.

Aucune configuration serveur n'est nécessaire : les pages utilisent des adresses de type `#boutique` (pas de réécriture d'URL).

## Ce qui est simulé (mode présentation)
- Compte : pas d'inscription au départ. On explore et on achète librement. Le compte (prénom et nom, téléphone, code secret à 4 chiffres) est demandé seulement pour voir le résultat du diagnostic et pour « Mon compte ». Sans compte créé, le code de démonstration est 1 2 3 4.
- Scanner : la caméra et la galerie utilisent des photos d'exemple (aucune photo n'est envoyée). L'analyse par photo est illustrative.
- Paiements Wave et Orange Money simulés, aucun débit. Rappels : aucun message réel envoyé.
- Toutes les données restent dans le navigateur (localStorage).

## Nouveautés (décembre 2026)
Choix questions / scanner, 6 questions avec photos (dont le test d'élasticité et la coiffure), scanner 3 zones + galerie, écran « Amna réfléchit », analyse par photo, « Qu'utilisez-vous déjà ? » avec photo de produit et vérification, bilan (télécharger / enregistrer), astuce avec suivi et semaine type, routine qui tient compte des produits déjà possédés, Mon compte (progression, évolution, agenda avec date et soins à cocher), nouvelle mascotte.
