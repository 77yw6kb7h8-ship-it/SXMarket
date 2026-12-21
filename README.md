# Ansanm SXM : Saint-Martin, ensemble

Application « tout-en-un » pour l'île de Saint-Martin : **découvrir** l'île, **réserver** des prestations, **acheter local** et **s'entraider**.

> ⚠️ Prototype : les lieux publics (plages, forts, sites) existent, mais les commerces, prestataires, personnes, prix et horaires sont **fictifs**.
> Le paiement Apple Pay est une **simulation**, aucun paiement réel n'a lieu.
> Aucune donnée n'est envoyée en ligne : tout reste dans le navigateur (`localStorage`), position comprise.

## Premier démarrage

1. **Résident ou touriste ?** Ce choix adapte My Island (modifiable ensuite dans Infos → Réglages).
2. **Où es-tu ?** Position GPS (en https ou en local) ou choix du quartier. Hors de l'île, la démo place l'utilisateur à Marigot.

Tout ce qui est listé (lieux, annonces, paniers, pharmacies) est ensuite **trié du plus proche au plus loin**.

## Les 5 onglets

| Onglet | Contenu |
|---|---|
| **Discover** | **À la une** en haut (carrousel photo, avec en tête les **actualités réelles du jour** et leurs sources, masquées automatiquement après leur date `until`), bandeau d'**alertes qui défile**, recherche, raccourcis **Réserver** (hôtel, table, jet-ski, voiture), 12 rubriques en petites vignettes (plages, hôtels & séjours, restos & lolos, jet-ski & nautisme, excursions, voitures & locations, ateliers & soirées, sites & nature, marchés, bien-être, services, événements) rangées par **sous-catégorie** (ex. plages calmes, animées, snorkeling, sauvages). Pour les résidents : **annonces proches** en priorité (entraide, anti-gaspi, petites annonces) |
| **Map** | Ouverture **centrée sur l'utilisateur**, dézoom automatique pour montrer **au moins 3 points d'intérêt** même en zone isolée, bouton « Me localiser », filtres selon le profil, liste triée par distance |
| **My Island** | **Touriste** : passeport SXM (tampons sur place à moins de 400 m ou déclaratifs, défis par thème, niveaux, badges, prochaines découvertes proches), marché, assos, carnet. **Résident** : entraide gratuite (points citoyens) ou rémunérée, **anti-gaspi** (invendus du jour à prix réduit), **points citoyens** (services offerts, conversion en cagnotte, dons aux assos, historique), **classement** du mois (île / quartier), marché, assos, carnet |
| **Panier** | Tickets à talon, total en € ou $, **cagnotte citoyenne** déductible, **paiement Apple Pay simulé** (Face ID → coche → « Terminé »), code de retrait pour l'anti-gaspi |
| **Infos** | Alertes, urgences, pharmacie de garde et la plus proche, ferries, taux €/$, kit cyclone, réglages (profil, position, langue, devise, thème, texte plus grand), crédits photos |

## Réservations (simulées)

| Type | Choix proposés | Suite |
|---|---|---|
| **Hôtel, gîte, villa** | chambre, date d'arrivée, nuits, voyageurs (limités par la chambre) | panier, puis paiement simulé |
| **Jet-ski, excursion, atelier, spa…** | formule, date, créneau horaire, nombre | panier, puis paiement simulé |
| **Voiture, scooter, vélo** | modèle, date de début, nombre de jours | panier, puis paiement simulé |
| **Table de restaurant** | date, heure, couverts, salle / terrasse / côté mer | confirmée tout de suite, gratuite, annulable dans My Island → Mon carnet |

Les jours de fermeture et les heures déjà passées ne sont pas réservables. Aucun établissement n'est prévenu : les fiches sont fictives.
Pour ajouter une fiche réservable : `js/places-more.js` (champs `options`, `slots`, `closed`, `table`, `know`).

## Photos

Les 82 photos de `img/p/` sont de **vraies photos sous licence libre** (Wikimedia Commons : CC BY, CC BY-SA, CC0, domaine public).
Auteur et licence s'affichent sous chaque photo de fiche, et la liste complète est dans Infos → À propos → Crédits photos (`js/photos.js`).
Les lieux publics montrent une photo du lieu lui-même ; les commerces fictifs montrent une photo d'illustration (plat, activité).

## Direction artistique : « carnet de voyage »

- Fond papier kraft, feuilles crème, ruban adhésif, polaroïds, tickets et tampons.
- Encre **bleu marine** (`#12355B`, `#0B1F3A`), accent **orange flamboyant** (`#F26B1D`), touches **lagon** (`#1FA7A3`).
- Typographies : **Fraunces** (titres), **Atkinson Hyperlegible** (texte, 18 px de base), **Caveat** (petites annotations seulement).
- Lecture facile : gros boutons, toujours icône + texte, contrastes AA, option « Texte plus grand », thème sombre « carnet de nuit », animations coupées si l'appareil le demande (le bandeau d'alertes devient une liste).

## Lancer en local

Aucune installation ni compilation : ce sont des fichiers statiques (HTML, CSS, modules JavaScript).

```bash
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

La géolocalisation du navigateur n'est autorisée qu'en https ou sur `localhost`. Depuis un téléphone sur le réseau local (http://192.168…), choisis ton quartier à la place.
GitHub Pages fonctionne tel quel (https).

## Structure

```
index.html            coquille, polices, barre d'onglets
css/tokens.css        couleurs, typos, tailles (clair + sombre)
css/journal.css       papier, polaroïds, ruban adhésif, tickets, tampons
css/components.css    boutons, listes, formulaires, onglets, Apple Pay simulé, carte
css/v2.css            à la une, alertes défilantes, cartes photo, anti-gaspi, points, passeport, accueil
js/app.js             routeur (#onglet/…), actions, rendu, premier démarrage
js/store.js           état local (localStorage), préférences, points
js/geo.js             position, distances, tri du plus proche
js/i18n.js            textes FR / EN, formats € / $, dates, distances
js/data.js            lieux, rubriques, entraide, anti-gaspi, récompenses, classement
js/places-more.js     fiches réservables (hôtels, nautisme, locations, ateliers…) et créneaux
js/photos.js          crédits des photos (généré)
js/views/*.js         onglets + booking.js (réservations), resident.js, passport.js, onboard.js
img/p/                photos (Wikimedia Commons)
sw.js                 hors-ligne (service worker)
vendor/leaflet/       Leaflet 1.9.4 (carte)
```

Le nom de l'app (« Ansanm », *ensemble* en créole) est un nom de travail, modifiable dans `js/data.js` (`APP`).

## Pistes pour la suite

- Back-end (comptes, vraies fiches pros, modération de l'entraide, validation des aides par les deux parties).
- Paiement réel (Apple Pay / Stripe) et agenda de réservation côté pros.
- Messagerie entre voisins, notifications d'alertes (cyclones, coupures).
- Avis vérifiés, photos fournies par les commerçants.
