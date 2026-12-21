// Textes FR / EN et formatage (dates, € / $).
import { state } from './store.js';
import { RATE } from './data.js';

const S = {
  fr: {
    tab_discover: 'Discover', tab_map: 'Map', tab_island: 'My Island', tab_cart: 'Panier', tab_infos: 'Infos',
    tab_map_long: 'Map', tab_island_long: 'My Island · SXM', tab_infos_long: 'Informations',
    back: 'Retour', close: 'Fermer', see: 'Voir', next: 'Continuer', cancel: 'Annuler', free: 'Gratuit', from: 'dès',
    total: 'Total', more: 'Ajouter un', less: 'Retirer un', reviews: 'avis', langs: 'Langues', today: "Aujourd'hui", tomorrow: 'Demain',
    items: 'articles', you: 'toi', me: 'Moi', skip: 'Aller au contenu', main_nav: 'Navigation principale', qty: 'Quantité',

    tagline: 'Saint-Martin, ensemble', hello: 'Bonjour !', today_in: "Aujourd'hui à Saint-Martin",
    weather: '{temp}\u00a0°C · alizés {wind}\u00a0km/h · mer {sea}\u00a0°C',
    search: 'Rechercher', search_ph: 'Hôtel, jet-ski, lolo…', what_todo: 'Que veux-tu faire ?',
    n_places: '{n} adresses', n_events: '{n} dates',
    this_week: 'Bientôt sur l’île', promo_title: 'Besoin d’un coup de main ?', promo_text: 'Entraide, covoiturage, prêt d’objets : rendez-vous dans My Island.',
    results: '{n} résultats', results_one: '1 résultat', no_results: 'Rien trouvé. Essaie « hôtel », « jet-ski » ou « Grand Case ».',
    per_dish: 'le plat', book: 'Réserver', book_job: 'Demander une intervention', pick_date: 'Choisis une date',
    add_cart: 'Ajouter au panier', added_cart: 'Ajouté au panier !', see_cart: 'Voir le panier',
    fav_add: 'Favori', fav_on: 'Dans mes favoris', see_map: 'Sur la carte', directions: 'Itinéraire',
    journal_box: 'Mon carnet', stamp_ok: 'Tampon obtenu', stamp_ok_text: 'Ce lieu est déjà dans ton carnet de voyage.',
    stamp_cta: "J'y suis allé·e", stamp_cta_text: 'Tu connais déjà ce lieu ? Ajoute son tampon à ton carnet.',
    stamp_added: 'Tampon ajouté !', event_free: 'Entrée libre, sans réservation.', not_found: 'Cette fiche est introuvable.',

    cart_note: 'tes réservations et achats', cart_empty: 'Ton panier est vide', cart_empty_text: 'Ajoute un hôtel, un jet-ski, une excursion ou un produit local pour le retrouver ici.',
    go_discover: 'Découvrir l’île', see_journal: 'Voir mon carnet', currency: 'Devise',
    total_note: '{n} lignes · taxes comprises', total_note_one: '1 ligne · taxes comprises', pay_with: 'Payer avec', sim_note: 'Simulation : aucun paiement réel.',
    continue: 'Continuer mes découvertes', remove: 'Retirer', kind_product: 'Produit local', kind_don: 'Don', per_item: '/ article', per_don: '/ don',
    paid_ok: 'Paiement simulé réussi · réf. {ref}', paid: 'Payé',

    sim_badge: 'Simulation · aucun paiement réel', ap_card_demo: 'Carte de démonstration', ap_contact: 'Contact',
    ap_demo_user: 'Utilisateur démo', ap_demo_mail: 'demo@exemple.test', ap_pay_to: 'PAYER {name}',
    ap_confirm: 'Confirmer avec Face ID', ap_scanning: 'Face ID…', ap_done: 'Terminé',

    island_note: 'SXM, c’est nous !', island_sections: 'Rubriques de My Island',
    sec_help: 'Entraide', sec_market: 'Marché', sec_assos: 'Assos', sec_journal: 'Mon carnet',
    help_title: 'L’entraide, c’est « ansanm »', help_text: 'Un frigo à porter, un trajet à partager, un outil à prêter : ici, on s’aide entre voisins.',
    ask_help: 'Demander de l’aide', offer_help: 'Proposer mon aide', near_you: 'Près de chez toi',
    type_need: 'Demande', type_offer: 'Offre', type_ride: 'Covoiturage', timebank: 'Banque de temps',
    n_people: 'Déjà {n} personnes partantes', n_people_one: 'Déjà 1 personne partante', no_people: 'Personne pour l’instant : lance-toi !',
    i_can_help: 'Je peux aider', helping_yes: 'Tu aides · annuler', interested: 'Ça m’intéresse', interested_yes: 'Intéressé·e · annuler',
    book_seat: 'Réserver une place', seat_yes: 'Place réservée · annuler', thanks_help: 'Merci ! La personne est prévenue (simulation).',
    delete_post: 'Supprimer ma publication', local_products: 'Produits locaux', made_here: 'fait ici',
    add: 'Ajouter', added_product: 'Produit ajouté au panier !', classifieds: 'Petites annonces', post_ad: 'Publier une annonce',
    free_give: 'À donner', contact: 'Contacter', contacted: 'Message envoyé (simulation).',
    progress: 'Avancement', pct: '{n} %', you_gave: 'Tu as donné {amount}', donate: 'Donner {amount}', donated: 'Don ajouté au panier !',
    volunteer: 'Devenir bénévole', volunteer_yes: 'Bénévole · annuler', volunteer_thanks: 'Merci ! L’association va te contacter (simulation).',
    journal_title: 'Mon carnet de voyage', journal_hand: '{n} tampons sur {total}… continue !', my_stamps: 'Mes tampons',
    stamp_got: 'tampon obtenu', stamp_missing: 'pas encore visité', my_bookings: 'Mes réservations', no_bookings: 'Aucune réservation payée pour l’instant.',
    my_favs: 'Mes favoris', no_favs: 'Touche « Favori » sur une fiche pour la garder ici.', ref: 'Réf.',

    form_title: 'Nouvelle publication', step: 'Étape {n} sur 3', step_type: 'Type', step_details: 'Détails', step_check: 'Vérifier',
    form_s1: 'Que veux-tu publier ?',
    ft_need: 'Demander de l’aide', ft_need_hint: 'Un coup de main, un conseil, un service',
    ft_offer: 'Proposer mon aide', ft_offer_hint: 'Prêter un objet, donner du temps',
    ft_ride: 'Covoiturage', ft_ride_hint: 'Partager un trajet régulier',
    ft_sell: 'Vendre ou donner', ft_sell_hint: 'Une petite annonce entre voisins',
    f_what: 'Explique en une phrase', f_what_sell: 'Qu’est-ce que tu vends ou donnes ?',
    f_what_ph_need: 'Ex. : besoin d’aide pour réparer ma clôture', f_what_ph_offer: 'Ex. : je prête mon échelle',
    f_what_ph_ride: 'Ex. : Grand Case → Marigot, 7 h 30', f_what_ph_sell: 'Ex. : vélo enfant 16 pouces',
    f_area: 'Quartier', f_when: 'Quand ?', f_when_ph: 'Ex. : samedi matin', f_price: 'Prix en € (0 = à donner)',
    err_title: 'Écris au moins quelques mots pour expliquer.', form_recap: 'Voici ta publication :',
    publish: 'Publier', edit: 'Modifier', published: 'Publié ! Merci pour l’île.', flexible: 'Horaire flexible',

    infos_note: 'à garder sous la main', alerts: 'Alertes en cours', emergency: 'Urgences : touche pour appeler',
    pharmacy_duty: 'Pharmacie de garde', ferries: 'Ferries au départ de Marigot', fictive_times: 'Horaires fictifs pour la démo.',
    rate: 'Taux du jour', fictive: 'fictif', convert_label: 'Montant en euros', conv: '{eur} = {usd}',
    kit: 'Kit cyclone', kit_note: 'Saison des cyclones : du 1er juin au 30 novembre. Coche ce que tu as déjà.',
    settings: 'Réglages', language: 'Langue', theme: 'Thème', auto: 'Auto', light: 'Clair', dark: 'Sombre', big_text: 'Texte plus grand',
    about: 'À propos', about_text: 'Ansanm est un premier jet : toutes les adresses, prix et personnes sont fictifs. Rien n’est envoyé en ligne : tes données restent sur ton téléphone.',
    reset: 'Réinitialiser la démo', reset_confirm: 'Touche encore pour tout effacer', reset_done: 'Démo réinitialisée.',

    map_note: 'l’île en un coup d’œil', filters: 'Filtres de la carte', f_all: 'Tout', f_beach: 'Plages', f_food: 'Manger', f_trip: 'Excursions', f_help: 'Entraide', f_pharmacy: 'Pharmacies',
    map_aria: 'Carte de Saint-Martin', map_offline: 'Carte indisponible sans connexion. Utilise la liste ci-dessous.', map_list: 'Dans cette zone', pharmacy: 'Pharmacie', help_post: 'Entraide',

    // — v2 : profil, position, à la une, anti-gaspi, points, passeport —
    featured: 'À la une', featured_note: 'nos coups de cœur', featured_note_news: 'l’actu du jour et nos coups de cœur',
    news: 'Actualité', news_today: 'aujourd’hui', news_read: 'Lire le programme', news_prog: 'Au programme', news_traffic: 'Circulation et stationnement', news_sources: 'Sources',
    news_note: 'Informations publiques tirées des sources ci-dessus. Les horaires peuvent changer : suis les annonces de la préfecture.',
    news_alerts: 'Voir toutes les alertes', news_details: 'Détails', news_photo_alt: 'La marina Fort-Louis, front de mer de Marigot', alerts_n: '{n} alertes en cours', alerts_n_one: '1 alerte en cours',
    kind_gaspi: 'Anti-gaspi', kind_ad: 'Petite annonce', ads_near: 'Annonces près de toi', around: 'autour de {area}',
    see_all_ads: 'Toutes les annonces', see_all: 'Tout voir', loc_update: 'Mettre à jour ma position', near_places: 'À découvrir près de toi',
    promo_res_title: 'Tu as {n} points citoyens', promo_res_text: 'Aide tes voisins, sauve des paniers et échange tes points.',
    promo_tour_title: 'Ton passeport SXM', promo_tour_text: 'Collectionne les tampons des plages, sites et saveurs de l’île.',
    closest_first: 'les plus proches d’abord', categories: 'Catégories',
    passport_box: 'Passeport SXM', stamp_here: 'Tamponner ici', stamp_here_text: 'Tu es sur place : tamponne ton passeport !',
    stamp_far: 'Tu es à {d}. Tamponne en arrivant, ou déclare-le si tu y es déjà allé·e.',
    dist_from_you: 'à {d} de toi', see_passport: 'Voir mon passeport',
    loc_searching: 'Recherche de ta position…', loc_ok: 'Position trouvée : {area}.',
    loc_away: 'Tu n’es pas sur l’île : la démo te place à Marigot. Tu peux choisir ton quartier dans Infos.',
    loc_denied: 'Position refusée. Choisis ton quartier dans Infos → Réglages.', loc_unavailable: 'Position indisponible ici. Choisis ton quartier dans Infos → Réglages.',
    f_sight: 'Sites', f_shop: 'Marchés', f_gaspi: 'Anti-gaspi', f_craft: 'Services', map_note_near: 'autour de {area}', locate_me: 'Me localiser',
    paid_help: 'Rémunérée · {amount}', free_help_pts: 'Gratuite · +{n} pts', free_help: 'Gratuite',
    done_gain_pay: '{amount} + {n} pts', done_gain_pts: '+{n} pts', help_done: 'Aide validée · {gain}',
    help_mark_done: 'C’est fait ! ({gain})', help_cancel: 'Je ne peux plus', help_text_res: 'Un coup de main gratuit rapporte des points citoyens ; une aide rémunérée est payée directement. On s’aide entre voisins !',
    my_points: 'Mes points : {n}', f_free: 'Gratuites', f_paid: 'Rémunérées', f_offers: 'Offres', no_results_filter: 'Rien pour ce filtre pour l’instant.',
    pickup_today: 'À récupérer aujourd’hui {h}', left_n: 'Plus que {n}', left_n_one: 'Plus qu’un !', sold_out: 'Épuisé',
    gaspi_in_cart: 'Dans ton panier', gaspi_book: 'Réserver · {amount}', gaspi_title: 'Anti-gaspi : moins cher, zéro gâchis',
    gaspi_text: 'Les commerces de l’île vendent leurs invendus du jour à petit prix. Chaque panier sauvé rapporte +{n} points.',
    kpi_bags: 'paniers sauvés', kpi_kg: 'de nourriture', kpi_island: 'sur l’île cette semaine', gaspi_near: 'Paniers près de toi',
    you_cap: 'Toi', board_title: 'Classement du mois', board_island: 'Toute l’île', board_alone: 'Tu es le premier de ton quartier : invite tes voisins !',
    board_note: 'Points gagnés ce mois-ci. Personnes fictives pour la démo.',
    points_title: 'Mes points citoyens', points_value: 'soit {amount} à utiliser', wallet_line: 'Cagnotte : {amount} (utilisable dans le panier)',
    earn_title: 'Comment gagner des points', earn_help: 'Aider un voisin (aide gratuite)', earn_gaspi: 'Sauver un panier anti-gaspi', earn_paid: 'Faire une aide rémunérée',
    find_help: 'Trouver quelqu’un à aider', rewards_title: 'Services offerts avec tes points', redeem: 'Échanger',
    cash_title: 'Convertir en cagnotte', cash_text: '{pts} points = {amount} sur ta cagnotte, déduits de ton prochain paiement.', cash_btn: 'Convertir {pts} pts en {amount}',
    give_pts_title: 'Donner mes points', give_pts_text: '{pts} points = un don de {amount} à l’association de ton choix.',
    history: 'Historique', toast_paid_help: 'Merci ! {amount} reçus (simulation) et +{n} points.', toast_pts: '+{n} points citoyens. Merci pour l’île !',
    gaspi_added: 'Panier réservé ! Paie-le dans ton panier.', redeemed: 'Bon obtenu ! Il est dans ton carnet.', cashed: '{amount} ajoutés à ta cagnotte.', gave_pts: 'Don envoyé à {name}. Merci !',
    log_welcome: 'Bonus de bienvenue', log_help: 'Aide : {title}', log_help_paid: 'Aide rémunérée : {title}', log_redeem: 'Échange : {title}',
    log_cash: 'Conversion en cagnotte', log_give: 'Don à {name}', log_gaspi: 'Panier anti-gaspi sauvé',
    passport_name: 'PASSEPORT SXM', level_n: 'Niveau {n}', stamps_word: 'tampons', badges_word: 'badges', next_level: 'Prochain niveau',
    next_level_txt: 'Encore {n} tampons pour devenir {label}', max_level: 'Niveau maximum : bravo, tu connais l’île !',
    badge_unlocked: 'Badge débloqué', challenge_goal: 'Objectif : {n} tampons pour le badge', onsite_title: 'Tu es sur place ! À tamponner\u00a0:',
    next_discoveries: 'Prochaines découvertes', next_discoveries_txt: 'Les lieux pas encore tamponnés les plus proches de toi.',
    challenges: 'Mes défis', challenges_txt: 'Tamponne sur place (à moins de 400 m) ou déclare les lieux où tu es déjà allé·e.',
    sec_gaspi: 'Anti-gaspi', sec_points: 'Points', sec_passport: 'Passeport',
    island_note_res: 'entre voisins', island_note_tour: 'ton île, tampon par tampon',
    journal_hand_n: '{n} souvenirs payés… et ce n’est qu’un début !', my_vouchers: 'Mes bons', voucher: 'Bon', code: 'Code',
    f_reward: 'Contrepartie', f_reward_free: 'Gratuite', f_reward_paid: 'Rémunérée',
    f_reward_free_hint: 'La personne qui t’aide gagne 50 points citoyens.', f_reward_paid_hint: 'Tu paies la personne directement, au montant indiqué.',
    f_pay: 'Montant proposé en €', err_pay: 'Indique un montant (au moins 1 €).',
    per_bag: '/ panier', pickup_code: 'Code de retrait', use_wallet: 'Utiliser ma cagnotte ({amount})', subtotal: 'Sous-total', wallet_credit: 'Cagnotte citoyenne',
    onb_hello: 'Bienvenue sur Saint-Martin !', onb_q: 'Pour te proposer le bon contenu, dis-nous qui tu es :',
    onb_res: 'J’habite ici', onb_res_hint: 'Entraide, anti-gaspi, points citoyens',
    onb_tour: 'Je suis de passage', onb_tour_hint: 'Plages, excursions, passeport à tampons',
    onb_change_later: 'Tu pourras changer à tout moment dans Infos → Réglages.',
    onb_where: 'Où es-tu ?', onb_where_text: 'On affiche en premier ce qui est près de toi : plages, restos, annonces.',
    onb_use_gps: 'Utiliser ma position', or: 'ou', onb_pick_area: 'Choisis ton quartier', onb_use_area: 'Valider ce quartier',
    onb_privacy: 'Ta position reste sur ton téléphone : rien n’est envoyé.',
    nearest_pharmacy: 'Pharmacie la plus proche : {name}', my_profile: 'Mon profil', profile_res: 'Résident·e', profile_tour: 'Touriste',
    my_position: 'Ma position', pos_gps: 'GPS · près de {area}', pos_area: 'Quartier choisi : {area}', photo_credits: 'Crédits photos (Wikimedia Commons)',
    photo_by: 'Photo : {author} · {lic}',
    // — v3 : réservations —
    quick_title: 'Réserver', q_hotel: 'Hôtel', q_table: 'Table', q_jet: 'Jet-ski', q_car: 'Voiture',
    book_stay: 'Réserver mon séjour', pick_room: 'Choisis ton hébergement', pick_option: 'Choisis ta formule', pick_arrival: 'Date d’arrivée', pick_start: 'Début de la location',
    other_date: 'Autre date', pick_slot: 'Choisis une heure', no_slot: 'Plus de créneau ce jour-là. Choisis une autre date.', closed_day: 'Fermé ce jour-là. Choisis une autre date.',
    up_to: 'Jusqu’à {n} personnes', guests: 'Nombre de voyageurs', range: 'Du {a} au {b}', n_guests: '{n} personnes', n_guests_one: '1 personne',
    book_table: 'Réserver une table', can_table: 'Table réservable', table_free: 'Gratuit : tu paies sur place, après le repas.', guests_table: 'Nombre de couverts', pick_zone: 'Où préfères-tu t’asseoir ?',
    table_cta: 'Table pour {n} à {h}', table_sim: 'Simulation : le restaurant n’est pas prévenu.', table_done: 'Table réservée !', table_updated: 'Réservation mise à jour.', table_cancelled: 'Réservation annulée.',
    table_ok: 'Réservé', kind_table: 'Table', table_cancel: 'Annuler', my_tables: 'Mes tables', my_tables_here: 'Ta réservation ici', see_bookings: 'Voir',
    good_to_know: 'Bon à savoir', photo_illus: 'Photo d’illustration : cet établissement est fictif.', f_hotel: 'Hôtels', f_water: 'Nautisme',
  },
  en: {
    tab_discover: 'Discover', tab_map: 'Map', tab_island: 'My Island', tab_cart: 'Cart', tab_infos: 'Info',
    tab_map_long: 'Map', tab_island_long: 'My Island · SXM', tab_infos_long: 'Information',
    back: 'Back', close: 'Close', see: 'Open', next: 'Continue', cancel: 'Cancel', free: 'Free', from: 'from',
    total: 'Total', more: 'Add one', less: 'Remove one', reviews: 'reviews', langs: 'Languages', today: 'Today', tomorrow: 'Tomorrow',
    items: 'items', you: 'you', me: 'Me', skip: 'Skip to content', main_nav: 'Main navigation', qty: 'Quantity',

    tagline: 'Saint-Martin, together', hello: 'Hello!', today_in: 'Today in Saint-Martin',
    weather: '{temp}\u00a0°C · trade winds {wind}\u00a0km/h · sea {sea}\u00a0°C',
    search: 'Search', search_ph: 'Hotel, jet-ski, lolo…', what_todo: 'What would you like to do?',
    n_places: '{n} places', n_events: '{n} dates',
    this_week: 'Coming up on the island', promo_title: 'Need a hand?', promo_text: 'Mutual aid, carpooling, lending things: it all happens in My Island.',
    results: '{n} results', results_one: '1 result', no_results: 'Nothing found. Try “hotel”, “jet-ski” or “Grand Case”.',
    per_dish: 'per dish', book: 'Book', book_job: 'Request a call-out', pick_date: 'Pick a date',
    add_cart: 'Add to cart', added_cart: 'Added to cart!', see_cart: 'View cart',
    fav_add: 'Favourite', fav_on: 'In my favourites', see_map: 'On the map', directions: 'Directions',
    journal_box: 'My journal', stamp_ok: 'Stamp collected', stamp_ok_text: 'This place is already in your travel journal.',
    stamp_cta: "I've been there", stamp_cta_text: 'Already know this place? Add its stamp to your journal.',
    stamp_added: 'Stamp added!', event_free: 'Free entry, no booking needed.', not_found: 'This page could not be found.',

    cart_note: 'your bookings and purchases', cart_empty: 'Your cart is empty', cart_empty_text: 'Add a hotel, a jet-ski ride, a trip or a local product and it will show up here.',
    go_discover: 'Discover the island', see_journal: 'See my journal', currency: 'Currency',
    total_note: '{n} lines · taxes included', total_note_one: '1 line · taxes included', pay_with: 'Pay with', sim_note: 'Simulation: no real payment.',
    continue: 'Keep exploring', remove: 'Remove', kind_product: 'Local product', kind_don: 'Donation', per_item: '/ item', per_don: '/ donation',
    paid_ok: 'Simulated payment successful · ref. {ref}', paid: 'Paid',

    sim_badge: 'Simulation · no real payment', ap_card_demo: 'Demo card', ap_contact: 'Contact',
    ap_demo_user: 'Demo user', ap_demo_mail: 'demo@example.test', ap_pay_to: 'PAY {name}',
    ap_confirm: 'Confirm with Face ID', ap_scanning: 'Face ID…', ap_done: 'Done',

    island_note: 'SXM is us!', island_sections: 'My Island sections',
    sec_help: 'Mutual aid', sec_market: 'Market', sec_assos: 'Charities', sec_journal: 'My journal',
    help_title: 'Helping out is “ansanm”', help_text: 'A fridge to carry, a ride to share, a tool to lend: here neighbours help each other.',
    ask_help: 'Ask for help', offer_help: 'Offer my help', near_you: 'Near you',
    type_need: 'Request', type_offer: 'Offer', type_ride: 'Carpool', timebank: 'Time bank',
    n_people: '{n} people already in', n_people_one: '1 person already in', no_people: 'Nobody yet: be the first!',
    i_can_help: 'I can help', helping_yes: "You're helping · undo", interested: "I'm interested", interested_yes: 'Interested · undo',
    book_seat: 'Book a seat', seat_yes: 'Seat booked · undo', thanks_help: 'Thanks! They have been notified (simulation).',
    delete_post: 'Delete my post', local_products: 'Local products', made_here: 'made here',
    add: 'Add', added_product: 'Product added to cart!', classifieds: 'Classifieds', post_ad: 'Post an ad',
    free_give: 'Free', contact: 'Contact', contacted: 'Message sent (simulation).',
    progress: 'Progress', pct: '{n}%', you_gave: 'You gave {amount}', donate: 'Give {amount}', donated: 'Donation added to cart!',
    volunteer: 'Volunteer', volunteer_yes: 'Volunteering · undo', volunteer_thanks: 'Thanks! The charity will get in touch (simulation).',
    journal_title: 'My travel journal', journal_hand: '{n} stamps out of {total}… keep going!', my_stamps: 'My stamps',
    stamp_got: 'stamp collected', stamp_missing: 'not visited yet', my_bookings: 'My bookings', no_bookings: 'No paid bookings yet.',
    my_favs: 'My favourites', no_favs: 'Tap “Favourite” on a page to keep it here.', ref: 'Ref.',

    form_title: 'New post', step: 'Step {n} of 3', step_type: 'Type', step_details: 'Details', step_check: 'Review',
    form_s1: 'What would you like to post?',
    ft_need: 'Ask for help', ft_need_hint: 'A hand, some advice, a service',
    ft_offer: 'Offer my help', ft_offer_hint: 'Lend something, give some time',
    ft_ride: 'Carpool', ft_ride_hint: 'Share a regular ride',
    ft_sell: 'Sell or give away', ft_sell_hint: 'A classified ad between neighbours',
    f_what: 'Explain in one sentence', f_what_sell: 'What are you selling or giving away?',
    f_what_ph_need: 'E.g. need help fixing my fence', f_what_ph_offer: 'E.g. I can lend my ladder',
    f_what_ph_ride: 'E.g. Grand Case → Marigot, 7:30am', f_what_ph_sell: "E.g. kid's bike, 16 inch",
    f_area: 'Neighbourhood', f_when: 'When?', f_when_ph: 'E.g. Saturday morning', f_price: 'Price in € (0 = free)',
    err_title: 'Please write a few words to explain.', form_recap: 'Here is your post:',
    publish: 'Publish', edit: 'Edit', published: 'Published! Thanks for the island.', flexible: 'Flexible time',

    infos_note: 'keep it handy', alerts: 'Current alerts', emergency: 'Emergencies: tap to call',
    pharmacy_duty: 'Pharmacy on duty', ferries: 'Ferries from Marigot', fictive_times: 'Demo timetable (not real).',
    rate: "Today's rate", fictive: 'not real', convert_label: 'Amount in euros', conv: '{eur} = {usd}',
    kit: 'Hurricane kit', kit_note: 'Hurricane season runs from June 1 to November 30. Tick what you already have.',
    settings: 'Settings', language: 'Language', theme: 'Theme', auto: 'Auto', light: 'Light', dark: 'Dark', big_text: 'Larger text',
    about: 'About', about_text: 'Ansanm is a first draft: all places, prices and people are made up. Nothing is sent online: your data stays on your phone.',
    reset: 'Reset the demo', reset_confirm: 'Tap again to erase everything', reset_done: 'Demo reset.',

    map_note: 'the island at a glance', filters: 'Map filters', f_all: 'All', f_beach: 'Beaches', f_food: 'Food', f_trip: 'Trips', f_help: 'Mutual aid', f_pharmacy: 'Pharmacies',
    map_aria: 'Map of Saint-Martin', map_offline: 'Map unavailable offline. Use the list below.', map_list: 'In this area', pharmacy: 'Pharmacy', help_post: 'Mutual aid',

    featured: 'Featured', featured_note: 'our favourites', featured_note_news: 'today’s news and our favourites',
    news: 'News', news_today: 'today', news_read: 'See the programme', news_prog: 'Programme', news_traffic: 'Traffic and parking', news_sources: 'Sources',
    news_note: 'Public information from the sources above. Times may change: follow the prefecture’s announcements.',
    news_alerts: 'See all alerts', news_details: 'Details', news_photo_alt: 'Fort Louis marina, Marigot waterfront', alerts_n: '{n} active alerts', alerts_n_one: '1 active alert',
    kind_gaspi: 'Anti-waste', kind_ad: 'Classified ad', ads_near: 'Posts near you', around: 'around {area}',
    see_all_ads: 'All posts', see_all: 'See all', loc_update: 'Update my location', near_places: 'To discover near you',
    promo_res_title: 'You have {n} citizen points', promo_res_text: 'Help neighbours, save food bags and trade your points.',
    promo_tour_title: 'Your SXM passport', promo_tour_text: 'Collect stamps from the island’s beaches, sights and flavours.',
    closest_first: 'closest first', categories: 'Categories',
    passport_box: 'SXM passport', stamp_here: 'Stamp it here', stamp_here_text: 'You are here: stamp your passport!',
    stamp_far: 'You are {d} away. Stamp it when you arrive, or declare it if you have already been.',
    dist_from_you: '{d} from you', see_passport: 'See my passport',
    loc_searching: 'Finding your location…', loc_ok: 'Location found: {area}.',
    loc_away: 'You are not on the island: the demo puts you in Marigot. You can pick your area in Info.',
    loc_denied: 'Location refused. Pick your area in Info → Settings.', loc_unavailable: 'Location unavailable here. Pick your area in Info → Settings.',
    f_sight: 'Sights', f_shop: 'Markets', f_gaspi: 'Anti-waste', f_craft: 'Services', map_note_near: 'around {area}', locate_me: 'Locate me',
    paid_help: 'Paid · {amount}', free_help_pts: 'Free · +{n} pts', free_help: 'Free',
    done_gain_pay: '{amount} + {n} pts', done_gain_pts: '+{n} pts', help_done: 'Help confirmed · {gain}',
    help_mark_done: 'Done! ({gain})', help_cancel: 'I can’t any more', help_text_res: 'Free help earns citizen points; paid help is paid directly. Neighbours helping neighbours!',
    my_points: 'My points: {n}', f_free: 'Free', f_paid: 'Paid', f_offers: 'Offers', no_results_filter: 'Nothing for this filter yet.',
    pickup_today: 'Pick up today {h}', left_n: 'Only {n} left', left_n_one: 'Last one!', sold_out: 'Sold out',
    gaspi_in_cart: 'In your cart', gaspi_book: 'Reserve · {amount}', gaspi_title: 'Anti-waste: cheaper, zero waste',
    gaspi_text: 'Island shops sell today’s leftovers at low prices. Each bag saved earns +{n} points.',
    kpi_bags: 'bags saved', kpi_kg: 'of food', kpi_island: 'on the island this week', gaspi_near: 'Bags near you',
    you_cap: 'You', board_title: 'This month’s ranking', board_island: 'Whole island', board_alone: 'You are the first in your area: invite your neighbours!',
    board_note: 'Points earned this month. Made-up people for the demo.',
    points_title: 'My citizen points', points_value: 'worth {amount} to use', wallet_line: 'Wallet: {amount} (usable in the cart)',
    earn_title: 'How to earn points', earn_help: 'Help a neighbour (free help)', earn_gaspi: 'Save an anti-waste bag', earn_paid: 'Do a paid job',
    find_help: 'Find someone to help', rewards_title: 'Free services with your points', redeem: 'Redeem',
    cash_title: 'Convert to wallet', cash_text: '{pts} points = {amount} in your wallet, taken off your next payment.', cash_btn: 'Convert {pts} pts to {amount}',
    give_pts_title: 'Give my points', give_pts_text: '{pts} points = a {amount} donation to the charity of your choice.',
    history: 'History', toast_paid_help: 'Thanks! {amount} received (simulation) and +{n} points.', toast_pts: '+{n} citizen points. Thanks for the island!',
    gaspi_added: 'Bag reserved! Pay for it in your cart.', redeemed: 'Voucher unlocked! It is in your journal.', cashed: '{amount} added to your wallet.', gave_pts: 'Donation sent to {name}. Thank you!',
    log_welcome: 'Welcome bonus', log_help: 'Help: {title}', log_help_paid: 'Paid help: {title}', log_redeem: 'Redeemed: {title}',
    log_cash: 'Converted to wallet', log_give: 'Donation to {name}', log_gaspi: 'Anti-waste bag saved',
    passport_name: 'SXM PASSPORT', level_n: 'Level {n}', stamps_word: 'stamps', badges_word: 'badges', next_level: 'Next level',
    next_level_txt: '{n} more stamps to become {label}', max_level: 'Top level: well done, you know the island!',
    badge_unlocked: 'Badge unlocked', challenge_goal: 'Goal: {n} stamps for the badge', onsite_title: 'You are here! Stamp:',
    next_discoveries: 'Next discoveries', next_discoveries_txt: 'The closest places you have not stamped yet.',
    challenges: 'My challenges', challenges_txt: 'Stamp on site (within 400 m) or declare places you have already been to.',
    sec_gaspi: 'Anti-waste', sec_points: 'Points', sec_passport: 'Passport',
    island_note_res: 'between neighbours', island_note_tour: 'your island, stamp by stamp',
    journal_hand_n: '{n} paid memories… and counting!', my_vouchers: 'My vouchers', voucher: 'Voucher', code: 'Code',
    f_reward: 'In return', f_reward_free: 'Free', f_reward_paid: 'Paid',
    f_reward_free_hint: 'Whoever helps you earns 50 citizen points.', f_reward_paid_hint: 'You pay the helper directly, the amount you set.',
    f_pay: 'Amount offered in €', err_pay: 'Enter an amount (at least €1).',
    per_bag: '/ bag', pickup_code: 'Pickup code', use_wallet: 'Use my wallet ({amount})', subtotal: 'Subtotal', wallet_credit: 'Citizen wallet',
    onb_hello: 'Welcome to Saint-Martin!', onb_q: 'To show you the right things, tell us who you are:',
    onb_res: 'I live here', onb_res_hint: 'Mutual aid, anti-waste, citizen points',
    onb_tour: 'I’m visiting', onb_tour_hint: 'Beaches, trips, stamp passport',
    onb_change_later: 'You can change this any time in Info → Settings.',
    onb_where: 'Where are you?', onb_where_text: 'We show what is near you first: beaches, restaurants, posts.',
    onb_use_gps: 'Use my location', or: 'or', onb_pick_area: 'Pick your area', onb_use_area: 'Use this area',
    onb_privacy: 'Your location stays on your phone: nothing is sent.',
    nearest_pharmacy: 'Nearest pharmacy: {name}', my_profile: 'My profile', profile_res: 'Resident', profile_tour: 'Visitor',
    my_position: 'My location', pos_gps: 'GPS · near {area}', pos_area: 'Chosen area: {area}', photo_credits: 'Photo credits (Wikimedia Commons)',
    photo_by: 'Photo: {author} · {lic}',
    // — v3: bookings —
    quick_title: 'Book', q_hotel: 'Hotel', q_table: 'Table', q_jet: 'Jet-ski', q_car: 'Car',
    book_stay: 'Book my stay', pick_room: 'Choose your room', pick_option: 'Choose an option', pick_arrival: 'Arrival date', pick_start: 'Rental start',
    other_date: 'Another date', pick_slot: 'Choose a time', no_slot: 'No times left that day. Pick another date.', closed_day: 'Closed that day. Pick another date.',
    up_to: 'Up to {n} people', guests: 'Number of guests', range: 'From {a} to {b}', n_guests: '{n} people', n_guests_one: '1 person',
    book_table: 'Book a table', can_table: 'Table bookings', table_free: 'Free: you pay at the restaurant after your meal.', guests_table: 'Number of diners', pick_zone: 'Where would you like to sit?',
    table_cta: 'Table for {n} at {h}', table_sim: 'Simulation: the restaurant is not notified.', table_done: 'Table booked!', table_updated: 'Booking updated.', table_cancelled: 'Booking cancelled.',
    table_ok: 'Booked', kind_table: 'Table', table_cancel: 'Cancel', my_tables: 'My tables', my_tables_here: 'Your booking here', see_bookings: 'View',
    good_to_know: 'Good to know', photo_illus: 'Illustrative photo: this business is fictional.', f_hotel: 'Hotels', f_water: 'Water sports',
  },
};

export const STRINGS = S;

export function t(key, vars) {
  let s = S[state.lang]?.[key] ?? S.fr[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
  return s;
}

// Pluriel simple : utilise la clé « _one » quand n vaut 1.
export const tn = (key, n, vars = {}) => t(n === 1 && S[state.lang]?.[`${key}_one`] ? `${key}_one` : key, { n, ...vars });

export const L = (o) => (o == null ? '' : typeof o === 'string' ? o : (o[state.lang] ?? o.fr));

export const locale = () => (state.lang === 'fr' ? 'fr-FR' : 'en-US');

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Prix : stockés en euros, affichés dans la devise choisie.
export const price = (eur, cur = state.cur) => (cur === 'USD' ? Math.round(eur * RATE) : eur);

export function fmtCur(v, cur = state.cur) {
  const whole = Math.abs(v - Math.round(v)) < 1e-9;
  return new Intl.NumberFormat(locale(), {
    style: 'currency', currency: cur,
    minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2,
  }).format(v);
}

export const money = (eur) => fmtCur(price(eur));

export const fmtNum = (n) => new Intl.NumberFormat(locale()).format(n);

// Dates
const pad = (n) => String(n).padStart(2, '0');
export function isoDay(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function fromIso(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function addDays(iso, n) {
  const d = fromIso(iso);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
// Créneaux « HH:MM » : « 9 h 30 » en français, « 9:30am » en anglais.
export function fmtSlot(hm) {
  const [h, m] = hm.split(':').map(Number);
  if (state.lang === 'fr') return `${h}\u00a0h${m ? `\u00a0${pad(m)}` : ''}`;
  return `${h % 12 || 12}${m ? `:${pad(m)}` : ''}${h < 12 ? 'am' : 'pm'}`;
}
export const fmtDate = (date, opts) => new Intl.DateTimeFormat(locale(), opts).format(date);
export const dateLong = (iso) => fmtDate(fromIso(iso), { weekday: 'long', day: 'numeric', month: 'long' });
export function dayFromToday(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d;
}

// Distances : « 350 m », « 1,2 km », « 14 km ».
export function fmtKm(km) {
  if (!Number.isFinite(km)) return '';
  if (km < 1) return `${Math.max(50, Math.round((km * 1000) / 50) * 50)} m`;
  const v = km < 10 ? Math.round(km * 10) / 10 : Math.round(km);
  return `${v.toLocaleString(locale())} km`;
}
