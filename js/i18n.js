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
    search: 'Rechercher', search_ph: 'Plage, plombier, lolo…', what_todo: 'Que veux-tu faire ?',
    n_places: '{n} adresses', n_events: '{n} dates', featured: 'À la une', featured_note: 'nos coups de cœur',
    this_week: 'Bientôt sur l’île', promo_title: 'Besoin d’un coup de main ?', promo_text: 'Entraide, covoiturage, prêt d’objets : rendez-vous dans My Island.',
    results: '{n} résultats', results_one: '1 résultat', no_results: 'Rien trouvé. Essaie « plage », « massage » ou « Grand Case ».',
    per_dish: 'le plat', book: 'Réserver', book_job: 'Demander une intervention', pick_date: 'Choisis une date',
    add_cart: 'Ajouter au panier', added_cart: 'Ajouté au panier !', see_cart: 'Voir le panier',
    fav_add: 'Favori', fav_on: 'Dans mes favoris', see_map: 'Sur la carte', directions: 'Itinéraire',
    journal_box: 'Mon carnet', stamp_ok: 'Tampon obtenu', stamp_ok_text: 'Ce lieu est déjà dans ton carnet de voyage.',
    stamp_cta: "J'y suis allé·e", stamp_cta_text: 'Tu connais déjà ce lieu ? Ajoute son tampon à ton carnet.',
    stamp_added: 'Tampon ajouté à ton carnet !', event_free: 'Entrée libre, sans réservation.', not_found: 'Cette fiche est introuvable.',

    cart_note: 'tes réservations et achats', cart_empty: 'Ton panier est vide', cart_empty_text: 'Ajoute une excursion, un massage ou un produit local pour le retrouver ici.',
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
  },
  en: {
    tab_discover: 'Discover', tab_map: 'Map', tab_island: 'My Island', tab_cart: 'Cart', tab_infos: 'Info',
    tab_map_long: 'Map', tab_island_long: 'My Island · SXM', tab_infos_long: 'Information',
    back: 'Back', close: 'Close', see: 'Open', next: 'Continue', cancel: 'Cancel', free: 'Free', from: 'from',
    total: 'Total', more: 'Add one', less: 'Remove one', reviews: 'reviews', langs: 'Languages', today: 'Today', tomorrow: 'Tomorrow',
    items: 'items', you: 'you', me: 'Me', skip: 'Skip to content', main_nav: 'Main navigation', qty: 'Quantity',

    tagline: 'Saint-Martin, together', hello: 'Hello!', today_in: 'Today in Saint-Martin',
    weather: '{temp}\u00a0°C · trade winds {wind}\u00a0km/h · sea {sea}\u00a0°C',
    search: 'Search', search_ph: 'Beach, plumber, lolo…', what_todo: 'What would you like to do?',
    n_places: '{n} places', n_events: '{n} dates', featured: 'Featured', featured_note: 'our favourites',
    this_week: 'Coming up on the island', promo_title: 'Need a hand?', promo_text: 'Mutual aid, carpooling, lending things: it all happens in My Island.',
    results: '{n} results', results_one: '1 result', no_results: 'Nothing found. Try “beach”, “massage” or “Grand Case”.',
    per_dish: 'per dish', book: 'Book', book_job: 'Request a call-out', pick_date: 'Pick a date',
    add_cart: 'Add to cart', added_cart: 'Added to cart!', see_cart: 'View cart',
    fav_add: 'Favourite', fav_on: 'In my favourites', see_map: 'On the map', directions: 'Directions',
    journal_box: 'My journal', stamp_ok: 'Stamp collected', stamp_ok_text: 'This place is already in your travel journal.',
    stamp_cta: "I've been there", stamp_cta_text: 'Already know this place? Add its stamp to your journal.',
    stamp_added: 'Stamp added to your journal!', event_free: 'Free entry, no booking needed.', not_found: 'This page could not be found.',

    cart_note: 'your bookings and purchases', cart_empty: 'Your cart is empty', cart_empty_text: 'Add a trip, a massage or a local product and it will show up here.',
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
export const fmtDate = (date, opts) => new Intl.DateTimeFormat(locale(), opts).format(date);
export const dateLong = (iso) => fmtDate(fromIso(iso), { weekday: 'long', day: 'numeric', month: 'long' });
export function dayFromToday(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d;
}
