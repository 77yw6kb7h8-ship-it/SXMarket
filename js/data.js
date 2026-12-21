// Données de démonstration. Les lieux publics (plages, forts, sites) existent ;
// les commerces, prestataires, prix, personnes et annonces sont fictifs.
import { MORE_PLACES, BOOKING_EXTRAS } from './places-more.js';

export const APP = { name: 'Ansanm', full: 'Ansanm SXM' };

export const RATE = 1.10; // 1 € = 1,10 $ (fictif)

export const WEATHER = { temp: 28, wind: 22, sea: 27 };

// Quartiers (coordonnées approximatives)
export const AREAS = {
  'Marigot': [18.0676, -63.0826],
  'Grand Case': [18.1028, -63.0575],
  'Orient Bay': [18.0855, -63.0185],
  'Cul-de-Sac': [18.0975, -63.0285],
  "Quartier d'Orléans": [18.0565, -63.0245],
  'Sandy Ground': [18.0695, -63.0955],
  'Baie Nettlé': [18.0655, -63.1035],
  'Terres Basses': [18.0605, -63.1165],
  'Concordia': [18.0705, -63.0745],
  'Colombier': [18.0745, -63.0655],
  'French Quarter': [18.0695, -63.0345],
  'Anse Marcel': [18.1135, -63.0335],
  'Friar\'s Bay': [18.0835, -63.0945],
  'Pic Paradis': [18.0765, -63.0465],
  'Cole Bay': [18.0425, -63.0845],
  'Philipsburg': [18.0255, -63.0455],
  'Simpson Bay': [18.0335, -63.0965],
  'Maho': [18.0410, -63.1170],
  'Oyster Pond': [18.0555, -63.0170],
};

// Rubriques de Discover, chacune avec ses sous-catégories.
export const RUBRICS = [
  { id: 'beach', icon: 'umbrella', label: { fr: 'Plages', en: 'Beaches' }, ph: 'orient',
    subs: [['calm', { fr: 'Calmes, en famille', en: 'Calm, family-friendly' }], ['lively', { fr: 'Animées', en: 'Lively' }],
      ['snorkel', { fr: 'Snorkeling', en: 'Snorkelling' }], ['wild', { fr: 'Sauvages', en: 'Wild' }]] },
  { id: 'hotel', icon: 'bed', label: { fr: 'Hôtels & séjours', en: 'Hotels & stays' }, ph: 'hotel-pool',
    subs: [['sea', { fr: 'Hôtels en bord de mer', en: 'Seaside hotels' }], ['guest', { fr: 'Gîtes & chambres d’hôtes', en: 'Cottages & guesthouses' }], ['villa', { fr: 'Villas', en: 'Villas' }]] },
  { id: 'food', icon: 'food', label: { fr: 'Restos & lolos', en: 'Food & lolos' }, ph: 'lolo',
    subs: [['lolo', { fr: 'Lolos & street food', en: 'Lolos & street food' }], ['beach', { fr: 'Pieds dans le sable', en: 'On the beach' }],
      ['gastro', { fr: 'Tables gourmandes', en: 'Fine dining' }], ['cafe', { fr: 'Cafés & petit-déj', en: 'Cafés & breakfast' }]] },
  { id: 'water', icon: 'wave', label: { fr: 'Jet-ski & nautisme', en: 'Jet-ski & water sports' }, ph: 'jetski',
    subs: [['motor', { fr: 'Jet-ski & sensations', en: 'Jet-ski & thrills' }], ['glide', { fr: 'Paddle, kayak & kite', en: 'Paddle, kayak & kite' }], ['dive', { fr: 'Plongée & snorkeling', en: 'Diving & snorkelling' }]] },
  { id: 'trip', icon: 'boat', label: { fr: 'Excursions', en: 'Trips & tours' }, ph: 'snorkel',
    subs: [['sea', { fr: 'En mer', en: 'At sea' }], ['land', { fr: 'Sur terre', en: 'On land' }], ['island', { fr: 'Îles voisines', en: 'Nearby islands' }]] },
  { id: 'rent', icon: 'car', label: { fr: 'Voitures & locations', en: 'Cars & rentals' }, ph: 'car',
    subs: [['car', { fr: 'Voitures', en: 'Cars' }], ['two', { fr: 'Deux-roues', en: 'Two wheels' }], ['boat', { fr: 'Bateaux', en: 'Boats' }]] },
  { id: 'fun', icon: 'glass', label: { fr: 'Ateliers & soirées', en: 'Workshops & nights out' }, ph: 'cooking',
    subs: [['learn', { fr: 'Ateliers', en: 'Workshops' }], ['night', { fr: 'Soirées', en: 'Nights out' }]] },
  { id: 'sight', icon: 'fort', label: { fr: 'Sites & nature', en: 'Sights & nature' }, ph: 'fort-louis',
    subs: [['history', { fr: 'Histoire', en: 'History' }], ['nature', { fr: 'Nature & randos', en: 'Nature & hikes' }], ['view', { fr: 'Points de vue', en: 'Viewpoints' }]] },
  { id: 'shop', icon: 'bag', label: { fr: 'Marchés & shopping', en: 'Markets & shopping' }, ph: 'marigot-market',
    subs: [['market', { fr: 'Marchés', en: 'Markets' }], ['street', { fr: 'Rues & marinas', en: 'Streets & marinas' }]] },
  { id: 'wellness', icon: 'flower', label: { fr: 'Bien-être', en: 'Wellness' }, ph: 'massage', subs: [] },
  { id: 'craft', icon: 'wrench', label: { fr: 'Services maison', en: 'Home services' }, ph: 'electrician', subs: [] },
  { id: 'event', icon: 'calendar', label: { fr: 'Événements', en: 'Events' }, ph: 'steelband', subs: [] },
];

export const UNITS = {
  pers: { per: { fr: '/ pers.', en: '/ person' }, qty: { fr: 'Nombre de personnes', en: 'Number of people' } },
  h: { per: { fr: '/ heure', en: '/ hour' }, qty: { fr: "Nombre d'heures", en: 'Number of hours' } },
  job: { per: { fr: '/ intervention', en: '/ call-out' }, qty: { fr: "Nombre d'interventions", en: 'Number of call-outs' } },
  night: { per: { fr: '/ nuit', en: '/ night' }, qty: { fr: 'Nombre de nuits', en: 'Number of nights' } },
  day: { per: { fr: '/ jour', en: '/ day' }, qty: { fr: 'Nombre de jours', en: 'Number of days' } },
  jet: { per: { fr: '/ jet-ski', en: '/ jet-ski' }, qty: { fr: 'Nombre de jet-skis', en: 'Number of jet-skis' } },
  quad: { per: { fr: '/ quad', en: '/ quad' }, qty: { fr: 'Nombre de quads', en: 'Number of quads' } },
  board: { per: { fr: '/ paddle', en: '/ board' }, qty: { fr: 'Nombre de paddles', en: 'Number of boards' } },
  boat: { per: { fr: '/ bateau', en: '/ boat' }, qty: { fr: 'Nombre de bateaux', en: 'Number of boats' } },
  session: { per: { fr: '/ séance', en: '/ session' }, qty: { fr: 'Nombre de places', en: 'Number of spots' } },
};

const FREE = { fr: 'Accès libre', en: 'Open access' };

const BASE_PLACES = [
  /* ---------- Plages ---------- */
  { id: 'pinel', cat: 'beach', sub: 'calm', ph: 'pinel', name: { fr: 'Îlet Pinel', en: 'Pinel Island' }, short: 'Pinel', area: 'Cul-de-Sac', lat: 18.1093, lng: -63.0138,
    rating: 4.8, reviews: 312, free: true, featured: true, langs: ['FR', 'EN'],
    hours: { fr: 'Navette 9 h – 17 h', en: 'Shuttle 9am – 5pm' }, tag: { fr: 'eau turquoise !', en: 'turquoise water!' },
    desc: { fr: "Petit îlet protégé, eau calme et peu profonde, idéal pour nager avec les enfants. Navette depuis Cul-de-Sac en quelques minutes.",
      en: 'A small protected islet with calm, shallow water, perfect for swimming with kids. A short shuttle ride from Cul-de-Sac.' } },
  { id: 'orient', cat: 'beach', sub: 'lively', ph: 'orient', name: { fr: 'Baie Orientale', en: 'Orient Bay' }, area: 'Orient Bay', lat: 18.0870, lng: -63.0160,
    rating: 4.6, reviews: 540, free: true, featured: true, langs: ['FR', 'EN', 'ES'], hours: FREE, tag: { fr: 'la plus célèbre', en: 'the famous one' },
    desc: { fr: 'La grande plage de sable blanc de la côte est : transats, sports nautiques et restaurants les pieds dans le sable.',
      en: 'The long white-sand beach of the east coast: sunbeds, water sports and beach restaurants.' } },
  { id: 'baie-rouge', cat: 'beach', sub: 'snorkel', ph: 'baie-rouge', name: { fr: 'Baie Rouge', en: 'Baie Rouge' }, area: 'Terres Basses', lat: 18.0700, lng: -63.1190,
    rating: 4.7, reviews: 205, free: true, langs: ['FR', 'EN'], hours: FREE, kw: 'snorkeling',
    desc: { fr: 'Sable doré et falaises rouges. Le snorkeling est superbe le long des rochers.',
      en: 'Golden sand and red cliffs. Great snorkelling along the rocks.' } },
  { id: 'friars', cat: 'beach', sub: 'calm', ph: 'friars', name: { fr: 'Friar’s Bay', en: 'Friar’s Bay' }, area: 'Friar\'s Bay', lat: 18.0832, lng: -63.0958,
    rating: 4.5, reviews: 188, free: true, langs: ['FR', 'EN'], hours: FREE,
    desc: { fr: 'Petite baie abritée, appréciée des familles et des habitants le week-end. Eau calme et ombre sous les raisiniers.',
      en: 'A small sheltered bay loved by families and locals at weekends. Calm water and shade under the sea grapes.' } },
  { id: 'happy-bay', cat: 'beach', sub: 'wild', ph: 'happy-bay', name: { fr: 'Happy Bay', en: 'Happy Bay' }, area: 'Friar\'s Bay', lat: 18.0905, lng: -63.0878,
    rating: 4.7, reviews: 97, free: true, langs: ['FR', 'EN'], hours: { fr: 'Accès à pied (10 min)', en: 'Reached on foot (10 min)' }, kw: 'sentier trail',
    desc: { fr: "Plage sauvage accessible par un sentier depuis Friar’s Bay. Pas de commerces : emporte de l'eau.",
      en: 'A wild beach reached by a trail from Friar’s Bay. No shops: bring water.' } },
  { id: 'grand-case-plage', cat: 'beach', sub: 'lively', ph: 'grand-case', name: { fr: 'Plage de Grand Case', en: 'Grand Case beach' }, area: 'Grand Case', lat: 18.1035, lng: -63.0585,
    rating: 4.4, reviews: 260, free: true, langs: ['FR', 'EN'], hours: FREE,
    desc: { fr: 'La plage du village gourmand : on s’y baigne le jour et on dîne au bord de l’eau le soir.',
      en: 'The beach of the foodie village: swim by day, dine by the water at night.' } },
  { id: 'baie-longue', cat: 'beach', sub: 'wild', ph: 'baie-longue', name: { fr: 'Baie Longue', en: 'Long Bay' }, area: 'Terres Basses', lat: 18.0560, lng: -63.1420,
    rating: 4.8, reviews: 143, free: true, langs: ['FR', 'EN'], hours: FREE, tag: { fr: 'coucher de soleil', en: 'sunset spot' },
    desc: { fr: 'Plus longue plage de l’île, très calme, parfaite pour marcher au coucher du soleil.',
      en: 'The longest beach on the island, very quiet, perfect for a sunset walk.' } },
  { id: 'mullet', cat: 'beach', sub: 'lively', ph: 'mullet', name: { fr: 'Mullet Bay', en: 'Mullet Bay' }, area: 'Maho', lat: 18.0455, lng: -63.1095,
    rating: 4.6, reviews: 220, free: true, langs: ['EN', 'ES'], hours: FREE,
    desc: { fr: 'Côté hollandais : sable fin, eau turquoise et petites vagues quand la houle se lève.',
      en: 'Dutch side: fine sand, turquoise water and small waves when the swell picks up.' } },
  { id: 'maho', cat: 'beach', sub: 'lively', ph: 'maho', name: { fr: 'Maho Beach (les avions)', en: 'Maho Beach (planes)' }, short: 'Maho', area: 'Maho', lat: 18.0398, lng: -63.1190,
    rating: 4.5, reviews: 610, free: true, langs: ['EN'], hours: FREE, kw: 'avion plane airport aéroport',
    desc: { fr: "Les avions passent juste au-dessus de la plage avant d'atterrir. Spectaculaire ! Ne reste pas derrière les réacteurs au décollage.",
      en: 'Planes fly just above the beach before landing. Spectacular! Never stand behind the engines at take-off.' } },
  { id: 'galion', cat: 'beach', sub: 'calm', ph: 'galion', name: { fr: 'Le Galion', en: 'Galion Beach' }, area: 'Orient Bay', lat: 18.0775, lng: -63.0140,
    rating: 4.5, reviews: 134, free: true, langs: ['FR', 'EN'], hours: FREE, kw: 'enfants kids kitesurf',
    desc: { fr: 'Lagon protégé par la barrière de corail : eau peu profonde pour les petits, kitesurf au large.',
      en: 'A lagoon sheltered by the reef: shallow water for little ones, kitesurfing further out.' } },
  { id: 'anse-marcel', cat: 'beach', sub: 'calm', ph: 'anse-marcel', name: { fr: 'Anse Marcel', en: 'Anse Marcel' }, area: 'Anse Marcel', lat: 18.1138, lng: -63.0328,
    rating: 4.6, reviews: 101, free: true, langs: ['FR', 'EN'], hours: FREE,
    desc: { fr: 'Crique nichée entre deux mornes, eau calme comme une piscine.',
      en: 'A cove tucked between two hills, water as calm as a pool.' } },
  { id: 'plum', cat: 'beach', sub: 'wild', ph: 'plum', name: { fr: 'Baie aux Prunes', en: 'Plum Bay' }, area: 'Terres Basses', lat: 18.0625, lng: -63.1350,
    rating: 4.6, reviews: 88, free: true, langs: ['FR', 'EN'], hours: FREE, kw: 'surf',
    desc: { fr: 'Plage sauvage en croissant, prisée des surfeurs l’hiver et des amoureux du calme l’été.',
      en: 'A wild crescent beach, loved by surfers in winter and by peace-seekers in summer.' } },
  { id: 'great-bay', cat: 'beach', sub: 'lively', ph: 'great-bay', name: { fr: 'Great Bay (Philipsburg)', en: 'Great Bay (Philipsburg)' }, short: 'Great Bay', area: 'Philipsburg', lat: 18.0225, lng: -63.0480,
    rating: 4.2, reviews: 330, free: true, langs: ['EN', 'ES'], hours: FREE, kw: 'boardwalk',
    desc: { fr: 'Plage urbaine bordée par la promenade de Philipsburg : bars, boutiques et vue sur les bateaux.',
      en: 'A town beach along the Philipsburg boardwalk: bars, shops and views of the boats.' } },

  /* ---------- Sites & nature ---------- */
  { id: 'fort-louis', cat: 'sight', sub: 'history', ph: 'fort-louis', name: { fr: 'Fort Louis', en: 'Fort Louis' }, area: 'Marigot', lat: 18.0722, lng: -63.0840,
    rating: 4.5, reviews: 390, free: true, featured: true, langs: ['FR', 'EN'], hours: { fr: '8 h – 18 h', en: '8am – 6pm' }, kw: 'histoire history vue view',
    desc: { fr: "Fort du XVIIIe siècle qui domine Marigot. Courte montée, vue à 360° sur la baie et sur Anguilla.",
      en: '18th-century fort overlooking Marigot. A short climb for a 360° view of the bay and Anguilla.' } },
  { id: 'fort-amsterdam', cat: 'sight', sub: 'history', ph: 'fort-amsterdam', name: { fr: 'Fort Amsterdam', en: 'Fort Amsterdam' }, area: 'Philipsburg', lat: 18.0172, lng: -63.0590,
    rating: 4.3, reviews: 140, free: true, langs: ['EN'], hours: FREE, kw: 'histoire history',
    desc: { fr: 'Vestiges d’un fort hollandais du XVIIe siècle sur la presqu’île de Little Bay, avec ses canons face à la mer.',
      en: 'Remains of a 17th-century Dutch fort on the Little Bay peninsula, with cannons facing the sea.' } },
  { id: 'border', cat: 'sight', sub: 'history', ph: 'border', name: { fr: 'Monument de la frontière', en: 'Border monument' }, area: 'Cole Bay', lat: 18.0530, lng: -63.0870,
    rating: 4.0, reviews: 210, free: true, langs: ['FR', 'EN'], hours: FREE, kw: 'frontière border',
    desc: { fr: 'Ici, on passe de la partie française à la partie hollandaise sans douane : une île, deux pays.',
      en: 'Cross from the French to the Dutch side without customs: one island, two countries.' } },
  { id: 'courthouse', cat: 'sight', sub: 'history', ph: 'courthouse', name: { fr: 'Courthouse de Philipsburg', en: 'Philipsburg Courthouse' }, short: 'Courthouse', area: 'Philipsburg', lat: 18.0245, lng: -63.0455,
    rating: 4.2, reviews: 95, free: true, langs: ['EN'], hours: { fr: 'Vue de l’extérieur', en: 'Seen from outside' }, kw: 'histoire history',
    desc: { fr: 'Élégant bâtiment blanc du XVIIIe siècle, au cœur de Front Street.', en: 'An elegant white 18th-century building in the heart of Front Street.' } },
  { id: 'loterie', cat: 'sight', sub: 'nature', ph: 'zipline', name: { fr: 'Loterie Farm (forêt tropicale)', en: 'Loterie Farm (rainforest)' }, short: 'Loterie Farm', area: 'Pic Paradis', lat: 18.0780, lng: -63.0530,
    rating: 4.6, reviews: 260, free: true, langs: ['FR', 'EN'], hours: { fr: '9 h – 17 h', en: '9am – 5pm' }, kw: 'randonnée hike forêt',
    desc: { fr: 'Forêt tropicale au pied du Pic Paradis : sentiers ombragés et piscine naturelle.',
      en: 'Rainforest at the foot of Pic Paradis: shady trails and a natural pool.' } },
  { id: 'pic-paradis', cat: 'sight', sub: 'view', ph: 'pic-paradis', name: { fr: 'Pic Paradis (424 m)', en: 'Pic Paradis (424 m)' }, short: 'Pic Paradis', area: 'Pic Paradis', lat: 18.0768, lng: -63.0468,
    rating: 4.7, reviews: 180, free: true, langs: ['FR', 'EN'], hours: { fr: 'Le matin, avant la chaleur', en: 'In the morning, before the heat' }, kw: 'randonnée hike montagne vue',
    desc: { fr: "Point culminant de l'île. Au sommet, la vue s'étend sur les deux côtés de l'île et les îles voisines.",
      en: "The island's highest point. From the top you can see both sides of the island and the neighbouring islands." } },
  { id: 'reserve', cat: 'sight', sub: 'nature', ph: 'cul-de-sac', name: { fr: 'Réserve naturelle (Cul-de-Sac)', en: 'Nature reserve (Cul-de-Sac)' }, short: { fr: 'Réserve', en: 'Reserve' }, area: 'Cul-de-Sac', lat: 18.0985, lng: -63.0265,
    rating: 4.6, reviews: 64, free: true, langs: ['FR', 'EN'], hours: FREE, kw: 'oiseaux birds mangrove nature',
    desc: { fr: 'Mangrove, étangs et îlets protégés : oiseaux, tortues et jeunes poissons. Respecte les sentiers.',
      en: 'Protected mangrove, ponds and islets: birds, turtles and baby fish. Stay on the trails.' } },

  /* ---------- Marchés & shopping ---------- */
  { id: 'marche-marigot', cat: 'shop', sub: 'market', ph: 'marigot-market', name: { fr: 'Marché de Marigot', en: 'Marigot market' }, area: 'Marigot', lat: 18.0685, lng: -63.0852,
    rating: 4.3, reviews: 420, free: true, featured: true, langs: ['FR', 'EN', 'Kréyol'], hours: { fr: 'Mer. et sam. matin (le plus animé)', en: 'Wed & Sat mornings (busiest)' }, tag: { fr: 'épices & madras', en: 'spices & madras' }, kw: 'marché market épices artisanat',
    desc: { fr: 'Épices, fruits pays, madras et artisanat sur le front de mer. Viens tôt pour les meilleurs produits.',
      en: 'Spices, local fruit, madras fabric and crafts on the waterfront. Come early for the best produce.' } },
  { id: 'front-street', cat: 'shop', sub: 'street', ph: 'front-street', name: { fr: 'Front Street', en: 'Front Street' }, area: 'Philipsburg', lat: 18.0232, lng: -63.0468,
    rating: 4.1, reviews: 380, free: true, langs: ['EN', 'ES'], hours: { fr: '9 h – 18 h', en: '9am – 6pm' }, kw: 'shopping bijoux duty free',
    desc: { fr: 'La rue commerçante de Philipsburg : bijoux, rhum, souvenirs, détaxe.', en: 'Philipsburg’s shopping street: jewellery, rum, souvenirs, duty-free.' } },
  { id: 'marina', cat: 'shop', sub: 'street', ph: 'marigot', name: { fr: 'Marina Fort Louis', en: 'Fort Louis Marina' }, area: 'Marigot', lat: 18.0705, lng: -63.0868,
    rating: 4.2, reviews: 150, free: true, langs: ['FR', 'EN'], hours: { fr: 'Boutiques 9 h – 19 h', en: 'Shops 9am – 7pm' }, kw: 'bateaux boats boutiques',
    desc: { fr: 'Promenade le long des bateaux, boutiques et terrasses au pied du fort.', en: 'A stroll past the boats, shops and terraces below the fort.' } },

  /* ---------- Excursions ---------- */
  { id: 'tintamarre', cat: 'trip', sub: 'sea', ph: 'tintamarre', name: { fr: 'Catamaran Tintamarre, journée', en: 'Tintamarre catamaran day trip' }, short: 'Tintamarre', area: 'Orient Bay', lat: 18.0880, lng: -63.0135,
    price: 95, unit: 'pers', rating: 4.9, reviews: 128, featured: true, langs: ['FR', 'EN', 'ES'],
    hours: { fr: 'Départ 9 h, retour 16 h 30', en: 'Leaves 9am, back 4:30pm' }, tag: { fr: 'coup de cœur !', en: 'our favourite!' }, kw: 'bateau boat tortues turtles snorkeling',
    desc: { fr: "Journée en catamaran vers l'îlet Tintamarre : snorkeling avec les tortues, déjeuner créole à bord et boissons comprises.",
      en: 'A day on a catamaran to Tintamarre islet: snorkelling with turtles, Creole lunch on board, drinks included.' } },
  { id: 'navette-pinel', cat: 'trip', sub: 'sea', ph: 'pinel', name: { fr: 'Navette pour Pinel (aller-retour)', en: 'Pinel shuttle (return)' }, area: 'Cul-de-Sac', lat: 18.0975, lng: -63.0275,
    price: 12, unit: 'pers', rating: 4.7, reviews: 410, langs: ['FR', 'EN'],
    hours: { fr: 'Toutes les 30 min, 9 h – 16 h 30', en: 'Every 30 min, 9am – 4:30pm' }, kw: 'bateau boat ferry',
    desc: { fr: 'Petite navette qui traverse la baie de Cul-de-Sac. Billet valable toute la journée.',
      en: 'A small shuttle across Cul-de-Sac bay. Ticket valid all day.' } },
  { id: 'snorkel-creole', cat: 'trip', sub: 'sea', ph: 'creole-rock', name: { fr: 'Snorkeling à Creole Rock', en: 'Snorkelling at Creole Rock' }, short: 'Creole Rock', area: 'Grand Case', lat: 18.1120, lng: -63.0610,
    price: 45, unit: 'pers', rating: 4.8, reviews: 74, langs: ['FR', 'EN'], hours: { fr: 'Départs 9 h et 14 h, 2 h 30', en: 'Leaves 9am and 2pm, 2.5 hours' }, kw: 'snorkeling tortues poissons',
    desc: { fr: 'Sortie en bateau vers le rocher au large de Grand Case : poissons perroquets, tortues et coraux. Masque et palmes fournis.',
      en: 'Boat trip to the rock off Grand Case: parrotfish, turtles and coral. Mask and fins provided.' } },
  { id: 'kayak', cat: 'trip', sub: 'sea', ph: 'kayak', name: { fr: 'Kayak & paddle dans la mangrove', en: 'Kayak & paddle in the mangrove' }, short: { fr: 'Mangrove', en: 'Mangrove' }, area: 'Cul-de-Sac', lat: 18.0990, lng: -63.0300,
    price: 40, unit: 'pers', rating: 4.7, reviews: 88, langs: ['FR', 'EN'], hours: { fr: 'Départs 8 h, 10 h, 15 h', en: 'Departures 8am, 10am, 3pm' }, kw: 'kayak paddle nature',
    desc: { fr: 'Balade guidée dans la réserve naturelle, avec observation des oiseaux et des jeunes poissons.',
      en: 'Guided tour of the nature reserve, spotting birds and baby fish.' } },
  { id: 'plongee', cat: 'trip', sub: 'sea', ph: 'scuba', name: { fr: 'Baptême de plongée', en: 'Try scuba diving' }, short: { fr: 'Plongée', en: 'Scuba' }, area: 'Simpson Bay', lat: 18.0350, lng: -63.0990,
    price: 85, unit: 'pers', rating: 4.8, reviews: 59, langs: ['FR', 'EN', 'NL'], hours: { fr: 'Tous les jours 9 h, 3 h', en: 'Daily 9am, 3 hours' }, kw: 'plongée diving',
    desc: { fr: 'Première plongée encadrée par un moniteur, à 6 m de profondeur sur un récif peu profond.', en: 'A first dive with an instructor, 6 m deep on a shallow reef.' } },
  { id: 'regate', cat: 'trip', sub: 'sea', ph: 'sailing', name: { fr: 'Régate en voilier de course', en: 'Racing yacht regatta' }, short: { fr: 'Régate', en: 'Regatta' }, area: 'Philipsburg', lat: 18.0215, lng: -63.0500,
    price: 90, unit: 'pers', rating: 4.9, reviews: 112, langs: ['EN'], hours: { fr: 'Départs 9 h et 13 h, 3 h', en: 'Leaves 9am and 1pm, 3 hours' }, kw: 'voile sailing bateau',
    desc: { fr: 'Prends la barre d’un grand voilier de course et affronte un autre équipage dans la baie. Aucune expérience requise.',
      en: 'Take the helm of a big racing yacht and race another crew in the bay. No experience needed.' } },
  { id: 'kite', cat: 'trip', sub: 'sea', ph: 'kitesurf', name: { fr: 'Initiation kitesurf (2 h)', en: 'Kitesurf lesson (2 h)' }, short: 'Kitesurf', area: 'Orient Bay', lat: 18.0790, lng: -63.0150,
    price: 110, unit: 'pers', rating: 4.7, reviews: 41, langs: ['FR', 'EN'], hours: { fr: 'Selon le vent, 9 h – 16 h', en: 'Wind permitting, 9am – 4pm' }, kw: 'kite surf sport',
    desc: { fr: 'Cours avec moniteur diplômé dans le lagon du Galion, matériel et casque radio fournis.', en: 'Lesson with a qualified instructor in the Galion lagoon, gear and radio helmet provided.' } },
  { id: 'pic-guide', cat: 'trip', sub: 'land', ph: 'pic-paradis', name: { fr: 'Randonnée guidée au Pic Paradis', en: 'Guided hike up Pic Paradis' }, short: { fr: 'Rando Pic Paradis', en: 'Pic Paradis hike' }, area: 'Pic Paradis', lat: 18.0760, lng: -63.0480,
    price: 35, unit: 'pers', rating: 4.8, reviews: 96, featured: true, langs: ['FR', 'EN'], hours: { fr: 'Départ 7 h, durée 3 h', en: 'Starts 7am, 3 hours' }, kw: 'randonnée hike montagne',
    desc: { fr: "Montée avec un guide local : faune, plantes médicinales et histoire des habitations.",
      en: 'Climb with a local guide: wildlife, medicinal plants and plantation history.' } },
  { id: 'cheval', cat: 'trip', sub: 'land', ph: 'horse', name: { fr: 'Balade à cheval sur la plage', en: 'Horse ride on the beach' }, short: { fr: 'À cheval', en: 'Horse ride' }, area: 'Orient Bay', lat: 18.0745, lng: -63.0170,
    price: 70, unit: 'pers', rating: 4.8, reviews: 67, langs: ['FR', 'EN'], hours: { fr: '8 h 30 et 16 h, 1 h 30', en: '8:30am and 4pm, 1.5 hours' }, kw: 'cheval horse',
    desc: { fr: 'Promenade tranquille jusqu’à la plage et baignade avec les chevaux. Débutants bienvenus.', en: 'A gentle ride to the beach and a swim with the horses. Beginners welcome.' } },
  { id: 'arbres', cat: 'trip', sub: 'land', ph: 'zipline', name: { fr: 'Tyrolienne & parcours dans les arbres', en: 'Zip line & tree-top course' }, short: { fr: 'Tyrolienne', en: 'Zip line' }, area: 'Pic Paradis', lat: 18.0785, lng: -63.0545,
    price: 55, unit: 'pers', rating: 4.6, reviews: 83, langs: ['FR', 'EN'], hours: { fr: '9 h – 15 h', en: '9am – 3pm' }, kw: 'tyrolienne zipline aventure',
    desc: { fr: 'Parcours suspendu dans la forêt tropicale, avec une longue tyrolienne pour finir.', en: 'A tree-top course in the rainforest, ending with a long zip line.' } },
  { id: 'anguilla', cat: 'trip', sub: 'island', ph: 'anguilla', name: { fr: 'Journée à Anguilla', en: 'Day trip to Anguilla' }, short: 'Anguilla', area: 'Marigot', lat: 18.0690, lng: -63.0870,
    price: 75, unit: 'pers', rating: 4.7, reviews: 58, langs: ['FR', 'EN'], hours: { fr: 'Ferry 8 h 15, retour 17 h 30', en: 'Ferry 8:15am, back 5:30pm' }, kw: 'ferry île island passeport',
    desc: { fr: 'Ferry, taxi et plage de sable blanc sur l’île voisine. Passeport obligatoire.', en: 'Ferry, taxi and a white-sand beach on the neighbouring island. Passport required.' } },
  { id: 'stbarth', cat: 'trip', sub: 'island', ph: 'st-barth', name: { fr: 'Journée à Saint-Barth', en: 'Day trip to St Barts' }, short: 'Saint-Barth', area: 'Marigot', lat: 18.0688, lng: -63.0880,
    price: 120, unit: 'pers', rating: 4.6, reviews: 72, langs: ['FR', 'EN'], hours: { fr: 'Départ 9 h, retour 17 h 15', en: 'Leaves 9am, back 5:15pm' }, kw: 'ferry île island gustavia',
    desc: { fr: 'Traversée en ferry, port de Gustavia, plage de Shell Beach et temps libre.', en: 'Ferry crossing, Gustavia harbour, Shell Beach and free time.' } },

  /* ---------- Restos & lolos ---------- */
  { id: 'timano', cat: 'food', sub: 'lolo', ph: 'lolo', name: { fr: "Lolo « Chez Ti'Mano »", en: "“Chez Ti'Mano” lolo" }, short: "Ti'Mano", area: 'Grand Case', lat: 18.1022, lng: -63.0585,
    priceRange: [12, 18], rating: 4.8, reviews: 233, featured: true, langs: ['FR', 'EN', 'Kréyol'],
    hours: { fr: '11 h 30 – 22 h (fermé le lundi)', en: '11:30am – 10pm (closed Mondays)' }, tag: { fr: 'le meilleur poulet boucané', en: 'best smoked chicken' }, kw: 'manger eat accras bbq',
    desc: { fr: 'Petit lolo familial en bord de rue : accras, poulet boucané, ribs et jus de groseille pays.',
      en: 'Family-run roadside lolo: accras, smoked chicken, ribs and local sorrel juice.' } },
  { id: 'kaz-ribs', cat: 'food', sub: 'lolo', ph: 'bbq-ribs', name: { fr: 'Kaz à Ribs', en: 'Kaz à Ribs' }, area: 'Grand Case', lat: 18.1030, lng: -63.0570,
    priceRange: [10, 20], rating: 4.6, reviews: 150, langs: ['FR', 'EN'], hours: { fr: '17 h – 23 h', en: '5pm – 11pm' }, kw: 'ribs bbq grill langouste',
    desc: { fr: 'Grillades au feu de bois : ribs, langouste, maïs grillé et riz-pois.', en: 'Wood-fire grill: ribs, lobster, grilled corn and rice and peas.' } },
  { id: 'ti-coco', cat: 'food', sub: 'lolo', ph: 'accras', name: { fr: 'Lolo Ti Coco', en: 'Lolo Ti Coco' }, area: 'Marigot', lat: 18.0672, lng: -63.0848,
    priceRange: [9, 15], rating: 4.5, reviews: 98, langs: ['FR', 'Kréyol'], hours: { fr: '11 h – 15 h', en: '11am – 3pm' }, kw: 'colombo créole plat du jour',
    desc: { fr: 'Plat du jour créole servi généreusement : colombo, court-bouillon, gratin de christophine.', en: 'Generous Creole dish of the day: colombo, fish stew, christophene gratin.' } },
  { id: 'bokit', cat: 'food', sub: 'lolo', ph: 'johnny-cake', name: { fr: 'Johnny Cake Corner', en: 'Johnny Cake Corner' }, area: "Quartier d'Orléans", lat: 18.0575, lng: -63.0235,
    priceRange: [3, 9], rating: 4.7, reviews: 77, langs: ['FR', 'EN', 'Kréyol'], hours: { fr: '6 h – 13 h', en: '6am – 1pm' }, kw: 'johnny cake petit-déjeuner breakfast street food',
    desc: { fr: 'Johnny cakes tout chauds, garnis de saltfish ou de fromage, à emporter.', en: 'Hot johnny cakes filled with saltfish or cheese, to take away.' } },
  { id: 'table-gc', cat: 'food', sub: 'beach', ph: 'gc-beach', name: { fr: 'Le Ponton, dîner sur la plage', en: 'Le Ponton, beach dinner' }, short: 'Le Ponton', area: 'Grand Case', lat: 18.1038, lng: -63.0560,
    price: 45, unit: 'pers', rating: 4.6, reviews: 142, langs: ['FR', 'EN'], hours: { fr: '19 h – 22 h 30', en: '7pm – 10:30pm' }, kw: 'restaurant dîner dinner',
    desc: { fr: 'Menu créole en 3 plats face au coucher du soleil : velouté de giraumon, colombo de poisson, blanc-manger coco.',
      en: 'A 3-course Creole menu facing the sunset: pumpkin soup, fish colombo, coconut blancmange.' } },
  { id: 'langouste', cat: 'food', sub: 'beach', ph: 'lobster', name: { fr: 'La Langouste du Galion', en: 'La Langouste du Galion' }, short: { fr: 'Langouste', en: 'Lobster' }, area: 'Orient Bay', lat: 18.0855, lng: -63.0158,
    priceRange: [18, 45], rating: 4.5, reviews: 210, langs: ['FR', 'EN', 'ES'], hours: { fr: '12 h – 17 h', en: '12pm – 5pm' }, kw: 'langouste lobster plage',
    desc: { fr: 'Langouste grillée et poisson du jour, les pieds dans le sable de la Baie Orientale.', en: 'Grilled lobster and catch of the day, with your feet in the sand of Orient Bay.' } },
  { id: 'pecheur', cat: 'food', sub: 'beach', ph: 'fish-grill', name: { fr: 'Le Pêcheur de Friar’s', en: 'Le Pêcheur de Friar’s' }, short: { fr: 'Le Pêcheur', en: 'Le Pêcheur' }, area: 'Friar\'s Bay', lat: 18.0828, lng: -63.0950,
    priceRange: [14, 28], rating: 4.6, reviews: 126, langs: ['FR', 'EN'], hours: { fr: '11 h 30 – 18 h', en: '11:30am – 6pm' }, kw: 'poisson fish grill',
    desc: { fr: 'Poisson grillé, accras et ti-punch sous les raisiniers de Friar’s Bay.', en: 'Grilled fish, accras and ti-punch under the sea grapes of Friar’s Bay.' } },
  { id: 'marcel-gastro', cat: 'food', sub: 'gastro', ph: 'gastro', name: { fr: 'La Table de Marcel', en: 'La Table de Marcel' }, short: { fr: 'Table de Marcel', en: 'Table de Marcel' }, area: 'Anse Marcel', lat: 18.1130, lng: -63.0340,
    price: 65, unit: 'pers', rating: 4.8, reviews: 61, langs: ['FR', 'EN'], hours: { fr: '19 h 30 – 22 h, sur réservation', en: '7:30pm – 10pm, booking only' }, kw: 'gastronomique fine dining',
    desc: { fr: 'Menu dégustation en 5 temps autour des produits de la mer et des épices des Antilles.', en: 'A 5-course tasting menu built around seafood and Caribbean spices.' } },
  { id: 'cafe-port', cat: 'food', sub: 'cafe', ph: 'cafe', name: { fr: 'Café du Port', en: 'Café du Port' }, area: 'Marigot', lat: 18.0680, lng: -63.0858,
    priceRange: [6, 14], rating: 4.4, reviews: 175, langs: ['FR', 'EN'], hours: { fr: '6 h 30 – 15 h', en: '6:30am – 3pm' }, kw: 'café coffee petit-déjeuner breakfast',
    desc: { fr: 'Café, jus frais et viennoiseries face au marché de Marigot. Parfait avant le ferry.',
      en: 'Coffee, fresh juice and pastries facing Marigot market. Perfect before the ferry.' } },
  { id: 'boulangerie', cat: 'food', sub: 'cafe', ph: 'pastries', name: { fr: 'Boulangerie du Morne', en: 'Boulangerie du Morne' }, short: { fr: 'Boulangerie', en: 'Bakery' }, area: 'Concordia', lat: 18.0712, lng: -63.0752,
    priceRange: [2, 8], rating: 4.6, reviews: 140, langs: ['FR'], hours: { fr: '5 h 30 – 19 h 30', en: '5:30am – 7:30pm' }, kw: 'pain bread croissant',
    desc: { fr: 'Pain au feu de bois, pain au beurre et sandwichs. Paniers anti-gaspi le soir.', en: 'Wood-fired bread, butter bread and sandwiches. Anti-waste bags in the evening.' } },

  /* ---------- Bien-être ---------- */
  { id: 'massage', cat: 'wellness', ph: 'massage', name: { fr: 'Kreol Massage à domicile', en: 'Kreol Massage at home' }, area: 'Marigot', lat: 18.0660, lng: -63.0800,
    price: 70, unit: 'h', rating: 4.9, reviews: 64, featured: true, langs: ['FR', 'EN'], hours: { fr: '9 h – 20 h, 7 j/7', en: '9am – 8pm, 7 days' }, kw: 'massage spa',
    desc: { fr: 'Massage relaxant aux huiles locales (coco, vétiver), chez vous, à votre villa ou à votre hôtel.',
      en: 'Relaxing massage with local oils (coconut, vetiver) at your home, villa or hotel.' } },
  { id: 'yoga', cat: 'wellness', ph: 'yoga', name: { fr: 'Yoga au lever du soleil', en: 'Sunrise yoga' }, short: 'Yoga', area: 'Orient Bay', lat: 18.0845, lng: -63.0170,
    price: 15, unit: 'session', rating: 4.8, reviews: 51, langs: ['FR', 'EN'], hours: { fr: 'Mar., jeu., sam. à 6 h 30', en: 'Tue, Thu, Sat at 6:30am' }, kw: 'yoga sport',
    desc: { fr: "Séance d'une heure sur la plage, tous niveaux. Tapis fournis.", en: 'One-hour session on the beach, all levels. Mats provided.' } },

  /* ---------- Services maison ---------- */
  { id: 'jojo', cat: 'craft', name: { fr: 'Jojo Plomberie', en: 'Jojo Plumbing' }, area: "Quartier d'Orléans", lat: 18.0560, lng: -63.0230,
    price: 60, unit: 'job', fromPrice: true, rating: 4.7, reviews: 89, langs: ['FR', 'EN', 'Kréyol'],
    hours: { fr: 'Disponible demain dès 8 h', en: 'Available tomorrow from 8am' }, tag: { fr: 'dépannage rapide', en: 'fast call-out' }, kw: 'plombier plumber fuite leak eau water',
    desc: { fr: 'Fuites, chauffe-eau, citernes et pompes. Intervention dès 60 € (déplacement inclus), devis gratuit.',
      en: 'Leaks, water heaters, cisterns and pumps. Call-out from €60 (travel included), free quote.' } },
  { id: 'elec', cat: 'craft', ph: 'electrician', name: { fr: 'Lumière Caraïbe Électricité', en: 'Lumière Caraïbe Electrical' }, area: 'Concordia', lat: 18.0710, lng: -63.0760,
    price: 65, unit: 'job', fromPrice: true, rating: 4.6, reviews: 47, langs: ['FR', 'EN'], hours: { fr: 'Lun.–sam. 7 h – 18 h', en: 'Mon–Sat 7am – 6pm' }, kw: 'électricien electrician courant groupe',
    desc: { fr: 'Dépannage, installation, groupes électrogènes et protection contre les surtensions.',
      en: 'Repairs, installation, generators and surge protection.' } },
  { id: 'menage', cat: 'craft', name: { fr: 'Kaz Propre, ménage', en: 'Kaz Propre cleaning' }, area: 'Marigot', lat: 18.0690, lng: -63.0810,
    price: 25, unit: 'h', rating: 4.8, reviews: 120, langs: ['FR', 'EN', 'ES'], hours: { fr: '7 j/7', en: '7 days a week' }, kw: 'ménage cleaning villa',
    desc: { fr: 'Ménage régulier ou ponctuel, villas et locations saisonnières. Produits écologiques.',
      en: 'Regular or one-off cleaning for villas and holiday rentals. Eco-friendly products.' } },
  { id: 'coiffure', cat: 'craft', ph: 'braids', name: { fr: 'Studio Coiffure Tropic', en: 'Studio Coiffure Tropic' }, area: 'Marigot', lat: 18.0672, lng: -63.0838,
    price: 30, unit: 'session', rating: 4.5, reviews: 77, langs: ['FR', 'EN'], hours: { fr: 'Mar.–sam. 9 h – 19 h', en: 'Tue–Sat 9am – 7pm' }, kw: 'coiffeur hairdresser tresses braids',
    desc: { fr: 'Coupes, tresses et soins des cheveux bouclés. Sur rendez-vous.', en: 'Cuts, braids and curly-hair care. By appointment.' } },

  /* ---------- Événements (dates calculées à partir d'aujourd'hui) ---------- */
  { id: 'noel-marigot', cat: 'event', ph: 'christmas-market', name: { fr: 'Marché de Noël du front de mer', en: 'Waterfront Christmas market' }, area: 'Marigot', lat: 18.0683, lng: -63.0848,
    inDays: 3, free: true, hours: { fr: '17 h – 22 h', en: '5pm – 10pm' }, kw: 'noël christmas marché',
    desc: { fr: 'Artisans, douceurs de Noël, chanté Nwèl et steel band sur le front de mer.', en: 'Craft stalls, Christmas treats, carols and steel band on the waterfront.' } },
  { id: 'mardi-gc', cat: 'event', ph: 'grand-case', name: { fr: 'Les mardis de Grand Case', en: 'Grand Case Tuesdays' }, area: 'Grand Case', lat: 18.1030, lng: -63.0570,
    inDays: 'tue', free: true, hours: { fr: '18 h – 22 h', en: '6pm – 10pm' }, kw: 'fête party musique music',
    desc: { fr: 'Rue piétonne, stands de cuisine locale, musique live et artisans, tous les mardis soir.', en: 'Pedestrian street, local food stalls, live music and crafts every Tuesday night.' } },
  { id: 'steelband', cat: 'event', ph: 'steelband', name: { fr: 'Concert steel band au Fort Louis', en: 'Steel band concert at Fort Louis' }, area: 'Marigot', lat: 18.0718, lng: -63.0836,
    inDays: 10, free: true, hours: { fr: '18 h 30', en: '6:30pm' }, kw: 'concert musique music',
    desc: { fr: 'Coucher de soleil, steel band et vue sur la baie. Apporte ta lampe de poche pour la descente.', en: 'Sunset, steel band and bay views. Bring a torch for the walk down.' } },
  { id: 'reveillon', cat: 'event', name: { fr: 'Réveillon solidaire', en: 'Community New Year dinner' }, area: 'Sandy Ground', lat: 18.0695, lng: -63.0955,
    inDays: 22, free: true, hours: { fr: '20 h', en: '8pm' }, kw: 'solidarité entraide repas',
    desc: { fr: 'Repas partagé organisé par les associations du quartier. Chacun apporte un plat, personne ne reste seul.', en: 'Shared meal run by local associations. Everyone brings a dish, nobody is left alone.' } },
];

export const PLACES = [...BASE_PLACES, ...MORE_PLACES].map((p) => (BOOKING_EXTRAS[p.id] ? { ...p, ...BOOKING_EXTRAS[p.id] } : p));
export const byId = (id) => PLACES.find((p) => p.id === id);

// Réservation : formule choisie, prix unitaire, séjours et locations comptés en jours.
export const optOf = (p, id) => p.options?.find((o) => o.id === id);
export const unitPrice = (p, opt) => optOf(p, opt)?.price ?? p.price;
export const isStay = (p) => p.unit === 'night';
export const isSpan = (p) => p.unit === 'night' || p.unit === 'day';
export const takesTable = (p) => p.cat === 'food' && !!(p.table || p.slots);

// Passeport touriste : les défis à tamponner, par thème.
export const PASSPORT = [
  { id: 'beaches', icon: 'umbrella', label: { fr: 'Les plages', en: 'Beaches' }, cats: ['beach'], goal: 8 },
  { id: 'heritage', icon: 'fort', label: { fr: 'Histoire & nature', en: 'History & nature' }, cats: ['sight'], goal: 5 },
  { id: 'flavours', icon: 'food', label: { fr: 'Saveurs de l’île', en: 'Island flavours' }, cats: ['food'], goal: 5 },
  { id: 'adventure', icon: 'boat', label: { fr: 'Aventures', en: 'Adventures' }, cats: ['trip', 'water'], goal: 4 },
  { id: 'markets', icon: 'bag', label: { fr: 'Marchés', en: 'Markets' }, cats: ['shop'], goal: 2 },
];
export const LEVELS = [
  { min: 0, label: { fr: 'Curieux·se', en: 'Curious' } },
  { min: 5, label: { fr: 'Explorateur·rice', en: 'Explorer' } },
  { min: 12, label: { fr: 'Aventurier·ère', en: 'Adventurer' } },
  { min: 24, label: { fr: 'Ambassadeur·rice SXM', en: 'SXM Ambassador' } },
];
export const STAMP_RADIUS_KM = 0.4; // tampon « sur place » si on est à moins de 400 m

export const PHARMACIES = [
  { id: 'ph1', name: 'Pharmacie de la Baie', area: 'Marigot', lat: 18.0668, lng: -63.0815, onDuty: true, hours: { fr: "De garde jusqu'à 22 h", en: 'On duty until 10pm' } },
  { id: 'ph2', name: 'Pharmacie de Grand Case', area: 'Grand Case', lat: 18.1015, lng: -63.0590, hours: { fr: '8 h – 19 h', en: '8am – 7pm' } },
  { id: 'ph3', name: "Pharmacie d'Orléans", area: "Quartier d'Orléans", lat: 18.0575, lng: -63.0255, hours: { fr: '8 h – 19 h', en: '8am – 7pm' } },
  { id: 'ph4', name: 'Pharmacie de Sandy Ground', area: 'Sandy Ground', lat: 18.0690, lng: -63.0965, hours: { fr: '8 h – 19 h 30', en: '8am – 7:30pm' } },
];

// Entraide entre résidents. pts = points citoyens gagnés ; pay = aide rémunérée (en €).
export const POSTS = [
  { id: 'h1', type: 'need', title: { fr: 'Porter un frigo samedi matin', en: 'Carry a fridge on Saturday morning' }, area: 'Concordia', when: { fr: 'Samedi 9 h', en: 'Saturday 9am' }, author: 'Mireille', helpers: 3, pts: 60 },
  { id: 'h2', type: 'ride', title: { fr: "Covoiturage Quartier d'Orléans → Marigot", en: "Carpool Quartier d'Orléans → Marigot" }, area: "Quartier d'Orléans", when: { fr: 'Lun.–ven. 7 h 15', en: 'Mon–Fri 7:15am' }, author: 'Kévin', helpers: 1, pts: 20 },
  { id: 'h3', type: 'offer', title: { fr: 'Je prête ma tronçonneuse et mon taille-haie', en: 'Lending my chainsaw and hedge trimmer' }, area: 'Colombier', when: { fr: 'Le week-end', en: 'Weekends' }, author: 'Dédé', helpers: 5, pts: 0 },
  { id: 'h4', type: 'need', title: { fr: "Cours d'anglais pour mon fils (1 h / semaine)", en: 'English lessons for my son (1 h / week)' }, area: 'Sandy Ground', when: { fr: 'Mercredi après-midi', en: 'Wednesday afternoon' }, author: 'Nadia', helpers: 0, pay: 15 },
  { id: 'h5', type: 'offer', title: { fr: 'Courses pour les aînés du quartier', en: 'Grocery runs for elderly neighbours' }, area: 'Grand Case', when: { fr: 'Chaque mercredi', en: 'Every Wednesday' }, author: 'Asso Ti Kaz', helpers: 7, pts: 0 },
  { id: 'h6', type: 'need', title: { fr: 'Nettoyer le jardin après la tempête', en: 'Clear the garden after the storm' }, area: 'Marigot', when: { fr: 'Dimanche matin', en: 'Sunday morning' }, author: 'Lucien', helpers: 1, pts: 80 },
  { id: 'h7', type: 'need', title: { fr: 'Garder mon chien 3 jours', en: 'Look after my dog for 3 days' }, area: 'Baie Nettlé', when: { fr: 'Du 20 au 23', en: 'From the 20th to the 23rd' }, author: 'Steve', helpers: 0, pay: 45 },
  { id: 'h8', type: 'need', title: { fr: 'Aide pour remplir un dossier CAF', en: 'Help filling in a benefits form' }, area: "Quartier d'Orléans", when: { fr: 'Cette semaine', en: 'This week' }, author: 'Lucette', helpers: 0, pts: 50 },
  { id: 'h9', type: 'ride', title: { fr: 'Covoiturage Grand Case → Philipsburg', en: 'Carpool Grand Case → Philipsburg' }, area: 'Grand Case', when: { fr: 'Lun.–ven. 7 h 30', en: 'Mon–Fri 7:30am' }, author: 'Fabiola', helpers: 2, pts: 20 },
  { id: 'h10', type: 'need', title: { fr: 'Réparer une gouttière (matériel fourni)', en: 'Fix a gutter (materials provided)' }, area: 'Cul-de-Sac', when: { fr: 'Samedi', en: 'Saturday' }, author: 'Rose-Aimée', helpers: 0, pay: 30 },
];
export const HELP_PAID_PTS = 10; // une aide rémunérée rapporte aussi quelques points

// Anti-gaspi : invendus du jour à prix réduit, à récupérer sur place.
export const GASPI = [
  { id: 'g1', shop: 'Boulangerie du Morne', kind: { fr: 'Boulangerie', en: 'Bakery' }, ph: 'pastries', area: 'Concordia', lat: 18.0712, lng: -63.0752,
    title: { fr: 'Panier pain & viennoiseries', en: 'Bread & pastry bag' }, was: 12, price: 4, left: 3, pickup: '18:30 – 19:30' },
  { id: 'g2', shop: 'Lolo Ti Coco', kind: { fr: 'Lolo', en: 'Lolo' }, ph: 'accras', area: 'Marigot', lat: 18.0672, lng: -63.0848,
    title: { fr: 'Plat du jour créole', en: 'Creole dish of the day' }, was: 14, price: 5, left: 2, pickup: '14:30 – 15:00' },
  { id: 'g3', shop: 'Superette de Grand Case', kind: { fr: 'Épicerie', en: 'Grocery' }, area: 'Grand Case', lat: 18.1025, lng: -63.0580,
    title: { fr: 'Panier fruits & légumes', en: 'Fruit & veg bag' }, was: 15, price: 5, left: 4, pickup: '17:00 – 18:00' },
  { id: 'g4', shop: 'Pâtisserie Douceurs', kind: { fr: 'Pâtisserie', en: 'Pastry shop' }, ph: 'pastries', area: 'Marigot', lat: 18.0665, lng: -63.0835,
    title: { fr: 'Box pâtisseries du jour', en: "Today's pastry box" }, was: 18, price: 6, left: 1, pickup: '18:00 – 19:00' },
  { id: 'g5', shop: 'Supermarché du Port', kind: { fr: 'Supermarché', en: 'Supermarket' }, ph: 'supermarket', area: 'Sandy Ground', lat: 18.0700, lng: -63.0945,
    title: { fr: 'Panier épicerie date courte', en: 'Short-date grocery bag' }, was: 25, price: 8, left: 5, pickup: '19:00 – 20:00' },
  { id: 'g6', shop: 'Kaz à Ribs', kind: { fr: 'Grill', en: 'Grill' }, ph: 'bbq-ribs', area: 'Grand Case', lat: 18.1030, lng: -63.0570,
    title: { fr: 'Box grillades du soir', en: 'Evening BBQ box' }, was: 20, price: 7, left: 2, pickup: '22:30 – 23:00' },
  { id: 'g7', shop: 'Johnny Cake Corner', kind: { fr: 'Snack', en: 'Snack' }, ph: 'johnny-cake', area: "Quartier d'Orléans", lat: 18.0575, lng: -63.0235,
    title: { fr: 'Johnny cakes de la matinée', en: 'Morning johnny cakes' }, was: 8, price: 3, left: 6, pickup: '12:30 – 13:00' },
  { id: 'g8', shop: 'Ferme de Colombier', kind: { fr: 'Producteur', en: 'Farm' }, area: 'Colombier', lat: 18.0750, lng: -63.0660,
    title: { fr: 'Légumes moches mais bons', en: 'Ugly but tasty veg' }, was: 12, price: 4, left: 3, pickup: '16:00 – 18:00' },
];
export const GASPI_PTS = 15;     // points gagnés par panier sauvé
export const GASPI_KG = 1.2;     // kg de nourriture sauvés par panier (estimation)

// Points citoyens
export const PTS_EURO = 0.05;    // 1 point = 0,05 € (100 points = 5 €)
export const CASH_STEP = 100;    // conversion par tranche de 100 points
export const DONATE_STEP = 100;  // don de points par tranche de 100
export const REWARDS = [
  { id: 'r1', icon: 'leaf', cost: 120, title: { fr: 'Un panier anti-gaspi offert', en: 'A free anti-waste bag' } },
  { id: 'r2', icon: 'boat', cost: 200, title: { fr: 'Navette pour Pinel offerte', en: 'Free Pinel shuttle' } },
  { id: 'r3', icon: 'flower', cost: 250, title: { fr: 'Une séance de yoga offerte', en: 'A free yoga class' } },
  { id: 'r4', icon: 'wrench', cost: 450, title: { fr: '1 h de ménage offerte', en: '1 free hour of cleaning' } },
];
export const LEADERBOARD = [
  { name: 'Mireille B.', area: 'Concordia', pts: 1240 },
  { name: 'Dédé L.', area: 'Colombier', pts: 1105 },
  { name: 'Nadia R.', area: 'Sandy Ground', pts: 860 },
  { name: 'Kévin M.', area: "Quartier d'Orléans", pts: 720 },
  { name: 'Lucette P.', area: "Quartier d'Orléans", pts: 655 },
  { name: 'Lucien A.', area: 'Marigot', pts: 590 },
  { name: 'Steve H.', area: 'Baie Nettlé', pts: 540 },
  { name: 'Fabiola C.', area: 'Grand Case', pts: 470 },
  { name: 'Inès D.', area: 'Concordia', pts: 410 },
  { name: 'Marlène G.', area: "Quartier d'Orléans", pts: 365 },
  { name: 'Jordan F.', area: 'Marigot', pts: 290 },
  { name: 'Tony V.', area: 'Grand Case', pts: 185 },
  { name: 'Rose-Aimée J.', area: 'Cul-de-Sac', pts: 150 },
];

export const PRODUCTS = [
  { id: 'm1', art: 'market', ph: 'rum', name: { fr: 'Rhum arrangé goyave', en: 'Guava spiced rum' }, seller: 'Ti Punch Lab', area: 'Marigot', price: 25 },
  { id: 'm2', art: 'market', name: { fr: 'Panier de légumes pays', en: 'Local veggie basket' }, seller: 'Ferme de Colombier', area: 'Colombier', price: 15 },
  { id: 'm3', art: 'shell', name: { fr: 'Bijoux en coquillages', en: 'Seashell jewellery' }, seller: 'Atelier Lambi', area: 'Grand Case', price: 18 },
  { id: 'm4', art: 'market', name: { fr: 'Confiture de goyave maison', en: 'Homemade guava jam' }, seller: 'Tante Lucette', area: "Quartier d'Orléans", price: 7 },
];

export const ADS = [
  { id: 'a1', title: { fr: 'Kayak 2 places + pagaies', en: '2-seat kayak + paddles' }, area: 'Baie Nettlé', price: 250, author: 'Steve' },
  { id: 'a2', title: { fr: 'Groupe électrogène 3 kW, peu servi', en: '3 kW generator, barely used' }, area: "Quartier d'Orléans", price: 320, author: 'Marlène' },
  { id: 'a3', title: { fr: 'Vêtements bébé 0–6 mois', en: 'Baby clothes 0–6 months' }, area: 'Concordia', price: 0, author: 'Inès' },
  { id: 'a4', title: { fr: 'Citerne 1 000 L', en: '1,000 L water tank' }, area: 'Grand Case', price: 90, author: 'Tony' },
];

export const ASSOS = [
  { id: 's1', art: 'asso', name: 'Solidarité Sandy Ground', area: 'Sandy Ground', raised: 1240, target: 2000, unit: { fr: 'bouteilles', en: 'bottles' },
    goal: { fr: "Constituer un stock d'eau pour les familles avant la prochaine saison cyclonique.", en: 'Build a water reserve for families before the next hurricane season.' } },
  { id: 's2', art: 'turtle', name: 'Les Tortues de la Baie', area: 'Orient Bay', raised: 18, target: 30, unit: { fr: 'bénévoles', en: 'volunteers' },
    goal: { fr: 'Surveiller les nids de tortues marines sur les plages de la côte est.', en: 'Monitor sea-turtle nests on the east-coast beaches.' } },
  { id: 's3', art: 'asso', name: 'Ti Kaz Seniors', area: 'Grand Case', raised: 41, target: 60, unit: { fr: 'familles accompagnées', en: 'families supported' },
    goal: { fr: 'Visites, courses et aide administrative pour les personnes âgées isolées.', en: 'Visits, shopping and paperwork help for isolated elderly people.' } },
];
export const DONATION = 5; // € par don

// Actualités réelles et datées (affichées en tête d'« À la une » jusqu'à `until` inclus, puis masquées).
export const NEWS = [
  {
    id: 'visite-president', date: '2026-12-13', until: '2026-12-13', ph: 'marigot', area: 'Marigot',
    tag: { fr: 'Aujourd’hui', en: 'Today' },
    title: { fr: 'Le président de la République à Saint-Martin', en: 'The French President visits Saint-Martin' },
    short: { fr: 'Visite présidentielle', en: 'Presidential visit' },
    lead: {
      fr: 'Emmanuel Macron, accompagné de Brigitte Macron, termine aujourd’hui à Saint-Martin sa tournée aux Antilles (Martinique vendredi, Guadeloupe samedi), avant de rejoindre Miami pour le sommet du G20.',
      en: 'Emmanuel Macron, with Brigitte Macron, ends his Caribbean tour (Martinique on Friday, Guadeloupe on Saturday) in Saint-Martin today, before flying to Miami for the G20 summit.',
    },
    programme: [
      { fr: 'Inauguration du collège Soualiga, reconstruit après l’ouragan Irma (2017).', en: 'Opening of the Soualiga secondary school, rebuilt after Hurricane Irma (2017).' },
      { fr: 'Rencontre avec la population sur le front de mer de Marigot (accès libre).', en: 'Meeting the public on the Marigot waterfront (open access).' },
      { fr: 'Thèmes annoncés : bilan de la reconstruction, éducation, vie chère, sécurité et narcotrafic, sargasses.', en: 'Announced topics: rebuilding after Irma, education, cost of living, crime and drug trafficking, sargassum.' },
    ],
    traffic: [
      { fr: 'Bellevue ↔ la Savane : perturbations de 11 h à 12 h, puis de 13 h 15 à 14 h 30.', en: 'Bellevue ↔ La Savane: disruption 11am–12pm, then 1:15pm–2:30pm.' },
      { fr: 'Marigot ↔ Bellevue : perturbations de 13 h 15 à 17 h.', en: 'Marigot ↔ Bellevue: disruption 1:15pm–5pm.' },
      { fr: 'Marigot : stationnement interdit boulevard de France, place du Marché et rue de Saint-James.', en: 'Marigot: no parking on Boulevard de France, Place du Marché and Rue de Saint-James.' },
      { fr: 'Pour aller au front de mer : parkings du cimetière de Marigot, de la rue de la République et de Galisbay.', en: 'To reach the waterfront: car parks at Marigot cemetery, Rue de la République and Galisbay.' },
    ],
    tip: {
      fr: 'La préfecture conseille d’éviter la voiture du milieu de matinée à la fin d’après-midi : des reports de circulation sont attendus sur les axes secondaires.',
      en: 'The prefecture advises avoiding driving from mid-morning to late afternoon: knock-on traffic is expected on side roads.',
    },
    live: { fr: 'Édition spéciale et direct sur Outre-mer La 1ère, dès 11 h 45.', en: 'Special live coverage on Outre-mer La 1ère from 11:45am.' },
    sources: [
      { name: 'Élysée', url: 'https://www.elysee.fr/emmanuel-macron/deplacement-en-outre-mer' },
      { name: 'Outre-mer La 1ère', url: 'https://la1ere.franceinfo.fr/guadeloupe/visite-d-emmanuel-macron-circulation-et-stationnement-reglementes-en-guadeloupe-samedi-et-a-saint-martin-dimanche-1766621.html' },
      { name: 'Onews', url: 'https://www.outremernews.fr/macron-antilles-programme-11-13-decembre-2026/' },
    ],
  },
];

export const ALERTS = [
  { id: 'al-pr1', level: 'orange', until: '2026-12-13', news: 'visite-president', title: { fr: 'Visite présidentielle : circulation perturbée Marigot ↔ Bellevue ↔ la Savane', en: 'Presidential visit: traffic disruption Marigot ↔ Bellevue ↔ La Savane' }, when: { fr: 'Aujourd’hui, 11 h – 17 h', en: 'Today, 11am – 5pm' } },
  { id: 'al-pr2', level: 'info', until: '2026-12-13', news: 'visite-president', title: { fr: 'Marigot : stationnement interdit bd de France, place du Marché, rue de Saint-James', en: 'Marigot: no parking on Bd de France, Place du Marché, Rue de Saint-James' }, when: { fr: 'Aujourd’hui', en: 'Today' } },
  { id: 'al1', level: 'orange', title: { fr: 'Houle du nord : baignade déconseillée côté Atlantique', en: 'North swell: swimming not advised on the Atlantic side' }, when: { fr: 'Jeudi et vendredi', en: 'Thursday and Friday' } },
  { id: 'al2', level: 'info', title: { fr: "Coupure d'eau à Grand Case", en: 'Water cut in Grand Case' }, when: { fr: 'Demain, 9 h – 13 h', en: 'Tomorrow, 9am – 1pm' } },
  { id: 'al3', level: 'info', title: { fr: 'Travaux route de Cul-de-Sac : circulation alternée', en: 'Roadworks to Cul-de-Sac: single-lane traffic' }, when: { fr: 'Toute la semaine', en: 'All week' } },
  { id: 'al4', level: 'info', title: { fr: 'Sargasses signalées au Galion', en: 'Sargassum reported at Galion' }, when: { fr: "Aujourd'hui", en: 'Today' } },
];

// Masque automatiquement ce qui est périmé (comparaison de dates locales AAAA-MM-JJ).
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const live = (x) => !x.until || todayIso() <= x.until;
export const activeNews = () => NEWS.filter(live);
export const activeAlerts = () => ALERTS.filter(live);
export const newsById = (id) => NEWS.find((n) => n.id === id);

export const EMERGENCY = [
  { num: '15', label: { fr: 'SAMU', en: 'Ambulance' } },
  { num: '17', label: { fr: 'Police', en: 'Police' } },
  { num: '18', label: { fr: 'Pompiers', en: 'Fire brigade' } },
  { num: '112', label: { fr: 'Urgences (Europe)', en: 'Emergency (EU)' } },
];

export const FERRIES = [
  { from: 'Marigot', to: { fr: 'Anguilla (Blowing Point)', en: 'Anguilla (Blowing Point)' }, duration: '20 min', times: ['08:15', '10:30', '12:15', '15:00', '17:30'] },
  { from: 'Marigot', to: { fr: 'Saint-Barthélemy (Gustavia)', en: 'St Barts (Gustavia)' }, duration: '45 min', times: ['09:00', '17:15'] },
];

export const KIT = [
  { fr: 'Eau : 6 litres par personne (3 jours)', en: 'Water: 6 litres per person (3 days)' },
  { fr: 'Lampe torche et piles', en: 'Torch and batteries' },
  { fr: 'Radio à piles', en: 'Battery radio' },
  { fr: 'Trousse de premiers secours', en: 'First-aid kit' },
  { fr: 'Médicaments pour 7 jours', en: 'Medicine for 7 days' },
  { fr: 'Copies des papiers dans un sac étanche', en: 'Copies of documents in a waterproof bag' },
  { fr: 'Batterie externe chargée', en: 'Charged power bank' },
];
