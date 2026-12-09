# Ansanm SXM : Saint-Martin, ensemble

Premier jet d'une application « tout-en-un » pour l'île de Saint-Martin : **découvrir** l'île, **réserver** des prestations, **acheter local** et **s'entraider**.

> ⚠️ Prototype : toutes les adresses, personnes, prix et horaires sont **fictifs**.
> Le paiement Apple Pay est une **simulation**, aucun paiement réel n'a lieu.
> Aucune donnée n'est envoyée en ligne : tout reste dans le navigateur (`localStorage`).

## Les 5 onglets

| Onglet | Contenu |
|---|---|
| **Discover** | Météo et alerte du jour, recherche, 6 rubriques (plages & sites, excursions, restos & lolos, bien-être, artisans & services, événements), coups de cœur en polaroïds, fiches détaillées avec réservation (date et nombre de personnes) |
| **Map** | Carte de l'île (OpenStreetMap teintée sépia), épingles-tampons filtrables, fiche rapide et itinéraire, liste accessible sous la carte (et de secours hors-ligne) |
| **My Island** | Entraide (demandes, offres, covoiturage, banque de temps), marché local et petites annonces, associations (dons, bénévolat), **carnet de voyage** (tampons, réservations payées, favoris), formulaire de publication en 3 étapes |
| **Panier** | Tickets à talon, quantités en gros boutons + / −, total en € ou $, **paiement Apple Pay simulé** (Face ID → coche → « Terminé ») |
| **Infos** | Alertes, numéros d'urgence (appel direct), pharmacie de garde, ferries, taux €/$ avec convertisseur, kit cyclone, réglages (langue FR/EN, devise, thème, texte plus grand) |

## Direction artistique : « carnet de voyage »

- Fond papier kraft, feuilles crème, ruban adhésif, polaroïds, tickets et tampons.
- Encre **bleu marine** (`#12355B`, `#0B1F3A`), accent **orange flamboyant** (`#F26B1D`, la couleur de l'arbre emblématique des Antilles), touches **lagon** (`#1FA7A3`).
- Typographies : **Fraunces** (titres), **Atkinson Hyperlegible** (texte, conçue pour la lisibilité, 18 px de base), **Caveat** (petites annotations manuscrites seulement).
- Lecture facile : boutons d'au moins 56 px de haut, toujours icône + texte, contrastes AA, option « Texte plus grand », thème sombre « carnet de nuit ».

## Lancer en local

Aucune installation ni compilation : ce sont des fichiers statiques (HTML, CSS, modules JavaScript).

```bash
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

Les modules JavaScript ne fonctionnent pas en ouvrant `index.html` directement depuis le disque (`file://`) : il faut passer par un petit serveur comme ci-dessus.
GitHub Pages fonctionne tel quel.

## Structure

```
index.html            coquille, polices, barre d'onglets
css/tokens.css        couleurs, typos, tailles (clair + sombre)
css/journal.css       papier, polaroïds, ruban adhésif, tickets, tampons
css/components.css    boutons, listes, formulaires, onglets, Apple Pay simulé, carte
js/app.js             routeur (#onglet/…), actions, rendu
js/store.js           état local (localStorage) et préférences
js/i18n.js            textes FR / EN, formats € / $ et dates
js/data.js            données fictives
js/art.js             illustrations SVG maison (pas de photos tierces)
js/icons.js           icônes au trait
js/applepay.js        feuille de paiement simulée
js/views/*.js         les 5 onglets
sw.js                 hors-ligne (service worker)
vendor/leaflet/       Leaflet 1.9.4 (carte)
```

Le nom de l'app (« Ansanm », *ensemble* en créole) est un nom de travail, modifiable dans `js/data.js` (`APP`).

## Pistes pour la suite

- Back-end (comptes, vraies fiches pros, modération de l'entraide).
- Paiement réel (Apple Pay / Stripe) et agenda de réservation côté pros.
- Messagerie entre voisins, notifications d'alertes (cyclones, coupures).
- Photos réelles des lieux, avis vérifiés, côté néerlandais (Sint Maarten).
