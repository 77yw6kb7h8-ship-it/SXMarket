// Données 100 % fictives pour le premier jet. Aucun lien avec de vraies entreprises.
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
  'Pic Paradis': [18.0765, -63.0465],
  'Philipsburg': [18.0255, -63.0455],
  'Simpson Bay': [18.0335, -63.0965],
};

export const RUBRICS = [
  { id: 'beach', icon: 'umbrella', label: { fr: 'Plages & sites', en: 'Beaches & sights' } },
  { id: 'trip', icon: 'boat', label: { fr: 'Excursions', en: 'Trips & tours' } },
  { id: 'food', icon: 'food', label: { fr: 'Restos & lolos', en: 'Food & lolos' } },
  { id: 'wellness', icon: 'flower', label: { fr: 'Bien-être', en: 'Wellness' } },
  { id: 'craft', icon: 'wrench', label: { fr: 'Artisans & services', en: 'Home services' } },
  { id: 'event', icon: 'calendar', label: { fr: 'Événements', en: 'Events' } },
];

export const UNITS = {
  pers: { per: { fr: '/ pers.', en: '/ person' }, qty: { fr: 'Nombre de personnes', en: 'Number of people' } },
  h: { per: { fr: '/ heure', en: '/ hour' }, qty: { fr: "Nombre d'heures", en: 'Number of hours' } },
  job: { per: { fr: '/ intervention', en: '/ call-out' }, qty: { fr: "Nombre d'interventions", en: 'Number of call-outs' } },
  session: { per: { fr: '/ séance', en: '/ session' }, qty: { fr: 'Nombre de places', en: 'Number of spots' } },
};

export const PLACES = [
  // Plages & sites
  { id: 'pinel', cat: 'beach', art: 'beach', name: { fr: 'Îlet Pinel', en: 'Pinel Island' }, short: 'Pinel', area: 'Cul-de-Sac', lat: 18.1080, lng: -63.0155,
    rating: 4.8, reviews: 312, free: true, featured: true, langs: ['FR', 'EN'],
    hours: { fr: 'Navette 9 h – 17 h', en: 'Shuttle 9am – 5pm' }, tag: { fr: 'eau turquoise !', en: 'turquoise water!' },
    desc: { fr: "Petit îlet protégé, eau calme et peu profonde, idéal pour nager avec les enfants. Navette depuis Cul-de-Sac en 10 minutes.",
      en: 'A small protected islet with calm, shallow water, perfect for swimming with kids. 10-minute shuttle from Cul-de-Sac.' } },
  { id: 'orient', cat: 'beach', art: 'beach', name: { fr: 'Baie Orientale', en: 'Orient Bay' }, short: { fr: 'Baie Orientale', en: 'Orient Bay' }, area: 'Orient Bay', lat: 18.0860, lng: -63.0165,
    rating: 4.6, reviews: 540, free: true, langs: ['FR', 'EN', 'ES'],
    hours: { fr: 'Accès libre', en: 'Open access' },
    desc: { fr: 'La grande plage de sable blanc de la côte est : transats, sports nautiques et restaurants les pieds dans le sable.',
      en: 'The long white-sand beach of the east coast: sunbeds, water sports and beach restaurants.' } },
  { id: 'baie-rouge', cat: 'beach', art: 'beach', name: { fr: 'Baie Rouge', en: 'Baie Rouge' }, short: 'Baie Rouge', area: 'Terres Basses', lat: 18.0700, lng: -63.1190,
    rating: 4.7, reviews: 205, free: true, langs: ['FR', 'EN'],
    hours: { fr: 'Accès libre', en: 'Open access' }, kw: 'snorkeling',
    desc: { fr: 'Sable doré et falaises rouges. Le snorkeling est superbe le long des rochers, côté ouest.',
      en: 'Golden sand and red cliffs. Great snorkelling along the rocks on the west side.' } },
  { id: 'fort-louis', cat: 'beach', art: 'fort', name: { fr: 'Fort Louis', en: 'Fort Louis' }, short: 'Fort Louis', area: 'Marigot', lat: 18.0722, lng: -63.0840,
    rating: 4.5, reviews: 390, free: true, langs: ['FR', 'EN'],
    hours: { fr: '8 h – 18 h', en: '8am – 6pm' }, kw: 'histoire history vue view',
    desc: { fr: "Fort du XVIIIe siècle qui domine Marigot. Courte montée, vue à 360° sur la baie et sur Anguilla.",
      en: '18th-century fort overlooking Marigot. A short climb for a 360° view of the bay and Anguilla.' } },
  { id: 'loterie', cat: 'beach', art: 'mountain', name: { fr: 'Loterie Farm (forêt tropicale)', en: 'Loterie Farm (rainforest)' }, short: 'Loterie Farm', area: 'Pic Paradis', lat: 18.0780, lng: -63.0530,
    rating: 4.6, reviews: 260, free: true, langs: ['FR', 'EN'],
    hours: { fr: '9 h – 17 h', en: '9am – 5pm' }, kw: 'randonnée hike forêt',
    desc: { fr: 'Forêt tropicale au pied du Pic Paradis : sentiers ombragés, tyroliennes et piscine naturelle.',
      en: 'Rainforest at the foot of Pic Paradis: shady trails, zip lines and a natural pool.' } },

  // Excursions
  { id: 'tintamarre', cat: 'trip', art: 'boat', name: { fr: 'Catamaran Tintamarre, journée', en: 'Tintamarre catamaran day trip' }, short: 'Tintamarre', area: 'Orient Bay', lat: 18.0875, lng: -63.0140,
    price: 95, unit: 'pers', rating: 4.9, reviews: 128, featured: true, langs: ['FR', 'EN', 'ES'],
    hours: { fr: 'Départ 9 h, retour 16 h 30', en: 'Leaves 9am, back 4:30pm' }, tag: { fr: 'coup de cœur !', en: 'our favourite!' }, kw: 'bateau boat tortues turtles snorkeling',
    desc: { fr: "Journée en catamaran vers l'îlet Tintamarre : snorkeling avec les tortues, déjeuner créole à bord et boissons comprises.",
      en: 'A day on a catamaran to Tintamarre islet: snorkelling with turtles, Creole lunch on board, drinks included.' } },
  { id: 'navette-pinel', cat: 'trip', art: 'boat', name: { fr: 'Navette pour Pinel (aller-retour)', en: 'Pinel shuttle (return)' }, area: 'Cul-de-Sac', lat: 18.0975, lng: -63.0275,
    price: 12, unit: 'pers', rating: 4.7, reviews: 410, langs: ['FR', 'EN'],
    hours: { fr: 'Toutes les 30 min, 9 h – 16 h 30', en: 'Every 30 min, 9am – 4:30pm' }, kw: 'bateau boat ferry',
    desc: { fr: 'Petite navette traditionnelle qui traverse la baie de Cul-de-Sac en 10 minutes. Billet valable toute la journée.',
      en: 'A small traditional shuttle across Cul-de-Sac bay in 10 minutes. Ticket valid all day.' } },
  { id: 'pic-guide', cat: 'trip', art: 'mountain', name: { fr: 'Randonnée guidée au Pic Paradis', en: 'Guided hike up Pic Paradis' }, short: 'Pic Paradis', area: 'Pic Paradis', lat: 18.0768, lng: -63.0468,
    price: 35, unit: 'pers', rating: 4.8, reviews: 96, featured: true, langs: ['FR', 'EN'],
    hours: { fr: 'Départ 7 h, durée 3 h', en: 'Starts 7am, 3 hours' }, kw: 'randonnée hike montagne',
    desc: { fr: "Montée jusqu'au point culminant de l'île (424 m) avec un guide local : faune, plantes médicinales et histoire des habitations.",
      en: "Climb to the island's highest point (424 m) with a local guide: wildlife, medicinal plants and plantation history." } },
  { id: 'kayak', cat: 'trip', art: 'boat', name: { fr: 'Kayak & paddle dans la mangrove', en: 'Kayak & paddle in the mangrove' }, short: { fr: 'Mangrove', en: 'Mangrove' }, area: 'Cul-de-Sac', lat: 18.0990, lng: -63.0300,
    price: 40, unit: 'pers', rating: 4.7, reviews: 88, langs: ['FR', 'EN'],
    hours: { fr: 'Départs 8 h, 10 h, 15 h', en: 'Departures 8am, 10am, 3pm' }, kw: 'kayak paddle nature',
    desc: { fr: 'Balade guidée en kayak transparent dans la réserve naturelle, avec observation des oiseaux et des jeunes poissons.',
      en: 'Guided clear-kayak tour of the nature reserve, spotting birds and baby fish.' } },

  // Restos & lolos
  { id: 'timano', cat: 'food', art: 'food', name: { fr: "Lolo « Chez Ti'Mano »", en: "“Chez Ti'Mano” lolo" }, short: "Ti'Mano", area: 'Grand Case', lat: 18.1022, lng: -63.0585,
    priceRange: [12, 18], rating: 4.8, reviews: 233, featured: true, langs: ['FR', 'EN', 'Kréyol'],
    hours: { fr: '11 h 30 – 22 h (fermé le lundi)', en: '11:30am – 10pm (closed Mondays)' }, tag: { fr: 'le meilleur poulet boucané', en: 'best smoked chicken' }, kw: 'manger eat accras bbq',
    desc: { fr: 'Petit lolo familial en bord de rue : accras, poulet boucané, ribs et jus de groseille pays. Ambiance garantie le mardi soir.',
      en: 'Family-run roadside lolo: accras, smoked chicken, ribs and local sorrel juice. Lively on Tuesday nights.' } },
  { id: 'table-gc', cat: 'food', art: 'food', name: { fr: 'Dîner les pieds dans le sable', en: 'Dinner with your feet in the sand' }, short: 'Grand Case', area: 'Grand Case', lat: 18.1035, lng: -63.0560,
    price: 45, unit: 'pers', rating: 4.6, reviews: 142, langs: ['FR', 'EN'],
    hours: { fr: '19 h – 22 h 30', en: '7pm – 10:30pm' }, kw: 'restaurant dîner dinner',
    desc: { fr: 'Menu créole en 3 plats face au coucher du soleil : velouté de giraumon, colombo de poisson, blanc-manger coco.',
      en: 'A 3-course Creole menu facing the sunset: pumpkin soup, fish colombo, coconut blancmange.' } },
  { id: 'cafe-port', cat: 'food', art: 'food', name: { fr: 'Café du Port', en: 'Café du Port' }, short: 'Café du Port', area: 'Marigot', lat: 18.0680, lng: -63.0858,
    priceRange: [6, 14], rating: 4.4, reviews: 175, langs: ['FR', 'EN'],
    hours: { fr: '6 h 30 – 15 h', en: '6:30am – 3pm' }, kw: 'café coffee petit-déjeuner breakfast',
    desc: { fr: 'Café, jus frais et johnny cakes face au marché de Marigot. Parfait pour un petit-déjeuner avant le ferry.',
      en: 'Coffee, fresh juice and johnny cakes facing Marigot market. Perfect breakfast before the ferry.' } },

  // Bien-être
  { id: 'massage', cat: 'wellness', art: 'flower', name: { fr: 'Kreol Massage à domicile', en: 'Kreol Massage at home' }, area: 'Marigot', lat: 18.0660, lng: -63.0800,
    price: 70, unit: 'h', rating: 4.9, reviews: 64, featured: true, langs: ['FR', 'EN'],
    hours: { fr: '9 h – 20 h, 7 j/7', en: '9am – 8pm, 7 days' }, kw: 'massage spa',
    desc: { fr: 'Massage relaxant aux huiles locales (coco, vétiver), chez vous, à votre villa ou à votre hôtel, partout côté français.',
      en: 'Relaxing massage with local oils (coconut, vetiver) at your home, villa or hotel, anywhere on the French side.' } },
  { id: 'yoga', cat: 'wellness', art: 'flower', name: { fr: 'Yoga au lever du soleil', en: 'Sunrise yoga' }, short: 'Yoga', area: 'Orient Bay', lat: 18.0845, lng: -63.0170,
    price: 15, unit: 'session', rating: 4.8, reviews: 51, langs: ['FR', 'EN'],
    hours: { fr: 'Mar., jeu., sam. à 6 h 30', en: 'Tue, Thu, Sat at 6:30am' }, kw: 'yoga sport',
    desc: { fr: "Séance d'une heure sur la plage, tous niveaux. Tapis fournis.", en: 'One-hour session on the beach, all levels. Mats provided.' } },

  // Artisans & services
  { id: 'jojo', cat: 'craft', art: 'kaz', name: { fr: 'Jojo Plomberie', en: 'Jojo Plumbing' }, area: "Quartier d'Orléans", lat: 18.0560, lng: -63.0230,
    price: 60, unit: 'job', fromPrice: true, rating: 4.7, reviews: 89, langs: ['FR', 'EN', 'Kréyol'],
    hours: { fr: 'Disponible demain dès 8 h', en: 'Available tomorrow from 8am' }, tag: { fr: 'dépannage rapide', en: 'fast call-out' }, kw: 'plombier plumber fuite leak eau water',
    desc: { fr: 'Fuites, chauffe-eau, citernes et pompes. Intervention dès 60 € (déplacement inclus), devis gratuit.',
      en: 'Leaks, water heaters, cisterns and pumps. Call-out from €60 (travel included), free quote.' } },
  { id: 'elec', cat: 'craft', art: 'kaz', name: { fr: 'Lumière Caraïbe Électricité', en: 'Lumière Caraïbe Electrical' }, area: 'Concordia', lat: 18.0710, lng: -63.0760,
    price: 65, unit: 'job', fromPrice: true, rating: 4.6, reviews: 47, langs: ['FR', 'EN'],
    hours: { fr: 'Lun.–sam. 7 h – 18 h', en: 'Mon–Sat 7am – 6pm' }, kw: 'électricien electrician courant groupe',
    desc: { fr: 'Dépannage, installation, groupes électrogènes et protection contre les surtensions après une coupure.',
      en: 'Repairs, installation, generators and surge protection after power cuts.' } },
  { id: 'menage', cat: 'craft', art: 'kaz', name: { fr: 'Kaz Propre, ménage', en: 'Kaz Propre cleaning' }, area: 'Marigot', lat: 18.0690, lng: -63.0810,
    price: 25, unit: 'h', rating: 4.8, reviews: 120, langs: ['FR', 'EN', 'ES'],
    hours: { fr: '7 j/7', en: '7 days a week' }, kw: 'ménage cleaning villa',
    desc: { fr: 'Ménage régulier ou ponctuel, villas et locations saisonnières. Produits écologiques.',
      en: 'Regular or one-off cleaning for villas and holiday rentals. Eco-friendly products.' } },
  { id: 'coiffure', cat: 'craft', art: 'flower', name: { fr: 'Studio Coiffure Tropic', en: 'Studio Coiffure Tropic' }, area: 'Marigot', lat: 18.0672, lng: -63.0838,
    price: 30, unit: 'session', rating: 4.5, reviews: 77, langs: ['FR', 'EN'],
    hours: { fr: 'Mar.–sam. 9 h – 19 h', en: 'Tue–Sat 9am – 7pm' }, kw: 'coiffeur hairdresser tresses braids',
    desc: { fr: 'Coupes, tresses et soins des cheveux bouclés. Sur rendez-vous.', en: 'Cuts, braids and curly-hair care. By appointment.' } },

  // Événements (dates calculées à partir d'aujourd'hui)
  { id: 'noel-marigot', cat: 'event', art: 'event', name: { fr: 'Marché de Noël du front de mer', en: 'Waterfront Christmas market' }, area: 'Marigot', lat: 18.0683, lng: -63.0848,
    inDays: 3, free: true, hours: { fr: '17 h – 22 h', en: '5pm – 10pm' }, kw: 'noël christmas marché',
    desc: { fr: 'Artisans, douceurs de Noël, chanté Nwèl et steel band sur le front de mer.', en: 'Craft stalls, Christmas treats, carols and steel band on the waterfront.' } },
  { id: 'mardi-gc', cat: 'event', art: 'event', name: { fr: 'Les mardis de Grand Case', en: 'Grand Case Tuesdays' }, area: 'Grand Case', lat: 18.1030, lng: -63.0570,
    inDays: 'tue', free: true, hours: { fr: '18 h – 22 h', en: '6pm – 10pm' }, kw: 'fête party musique music',
    desc: { fr: 'Rue piétonne, stands de cuisine locale, musique live et artisans, tous les mardis soir.', en: 'Pedestrian street, local food stalls, live music and crafts every Tuesday night.' } },
  { id: 'steelband', cat: 'event', art: 'event', name: { fr: 'Concert steel band au Fort Louis', en: 'Steel band concert at Fort Louis' }, area: 'Marigot', lat: 18.0718, lng: -63.0836,
    inDays: 10, free: true, hours: { fr: '18 h 30', en: '6:30pm' }, kw: 'concert musique music',
    desc: { fr: 'Coucher de soleil, steel band et vue sur la baie. Apporte ta lampe de poche pour la descente.', en: 'Sunset, steel band and bay views. Bring a torch for the walk down.' } },
  { id: 'reveillon', cat: 'event', art: 'event', name: { fr: 'Réveillon solidaire', en: 'Community New Year dinner' }, area: 'Sandy Ground', lat: 18.0695, lng: -63.0955,
    inDays: 22, free: true, hours: { fr: '20 h', en: '8pm' }, kw: 'solidarité entraide repas',
    desc: { fr: 'Repas partagé organisé par les associations du quartier. Chacun apporte un plat, personne ne reste seul.', en: 'Shared meal run by local associations. Everyone brings a dish, nobody is left alone.' } },
];

// Les 12 « tampons » du carnet
export const MUST = ['pinel', 'orient', 'baie-rouge', 'fort-louis', 'loterie', 'tintamarre', 'pic-guide', 'kayak', 'timano', 'table-gc', 'cafe-port', 'yoga'];

export const PHARMACIES = [
  { id: 'ph1', name: 'Pharmacie de la Baie', area: 'Marigot', lat: 18.0668, lng: -63.0815, onDuty: true, hours: { fr: "De garde jusqu'à 22 h", en: 'On duty until 10pm' } },
  { id: 'ph2', name: 'Pharmacie de Grand Case', area: 'Grand Case', lat: 18.1015, lng: -63.0590, hours: { fr: '8 h – 19 h', en: '8am – 7pm' } },
  { id: 'ph3', name: "Pharmacie d'Orléans", area: "Quartier d'Orléans", lat: 18.0575, lng: -63.0255, hours: { fr: '8 h – 19 h', en: '8am – 7pm' } },
];

export const POSTS = [
  { id: 'h1', type: 'need', title: { fr: 'Porter un frigo samedi matin', en: 'Carry a fridge on Saturday morning' }, area: 'Concordia', when: { fr: 'Samedi 9 h', en: 'Saturday 9am' }, author: 'Mireille', helpers: 3 },
  { id: 'h2', type: 'ride', title: { fr: "Covoiturage Quartier d'Orléans → Marigot", en: "Carpool Quartier d'Orléans → Marigot" }, area: "Quartier d'Orléans", when: { fr: 'Lun.–ven. 7 h 15', en: 'Mon–Fri 7:15am' }, author: 'Kévin', helpers: 1 },
  { id: 'h3', type: 'offer', title: { fr: 'Je prête ma tronçonneuse et mon taille-haie', en: 'Lending my chainsaw and hedge trimmer' }, area: 'Colombier', when: { fr: 'Le week-end', en: 'Weekends' }, author: 'Dédé', helpers: 5 },
  { id: 'h4', type: 'need', timebank: true, title: { fr: "Cours d'anglais pour mon fils, contre du jardinage", en: 'English lessons for my son, in exchange for gardening' }, area: 'Sandy Ground', when: { fr: 'Mercredi après-midi', en: 'Wednesday afternoon' }, author: 'Nadia', helpers: 0 },
  { id: 'h5', type: 'offer', title: { fr: 'Courses pour les aînés du quartier', en: 'Grocery runs for elderly neighbours' }, area: 'Grand Case', when: { fr: 'Chaque mercredi', en: 'Every Wednesday' }, author: 'Asso Ti Kaz', helpers: 7 },
];

export const PRODUCTS = [
  { id: 'm1', art: 'market', name: { fr: 'Rhum arrangé goyave', en: 'Guava spiced rum' }, seller: 'Ti Punch Lab', area: 'Marigot', price: 25 },
  { id: 'm2', art: 'market', name: { fr: 'Panier de légumes pays', en: 'Local veggie basket' }, seller: 'Ferme de Colombier', area: 'Colombier', price: 15 },
  { id: 'm3', art: 'shell', name: { fr: 'Bijoux en coquillages', en: 'Seashell jewellery' }, seller: 'Atelier Lambi', area: 'Grand Case', price: 18 },
  { id: 'm4', art: 'market', name: { fr: 'Confiture de goyave maison', en: 'Homemade guava jam' }, seller: 'Tante Lucette', area: "Quartier d'Orléans", price: 7 },
];

export const ADS = [
  { id: 'a1', title: { fr: 'Kayak 2 places + pagaies', en: '2-seat kayak + paddles' }, area: 'Baie Nettlé', price: 250, author: 'Steve' },
  { id: 'a2', title: { fr: 'Groupe électrogène 3 kW, peu servi', en: '3 kW generator, barely used' }, area: "Quartier d'Orléans", price: 320, author: 'Marlène' },
  { id: 'a3', title: { fr: 'Vêtements bébé 0–6 mois', en: 'Baby clothes 0–6 months' }, area: 'Concordia', price: 0, author: 'Inès' },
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

export const ALERTS = [
  { id: 'al1', level: 'orange', title: { fr: 'Houle du nord : baignade déconseillée côté Atlantique', en: 'North swell: swimming not advised on the Atlantic side' }, when: { fr: 'Jeudi et vendredi', en: 'Thursday and Friday' } },
  { id: 'al2', level: 'info', title: { fr: "Coupure d'eau à Grand Case", en: 'Water cut in Grand Case' }, when: { fr: 'Demain, 9 h – 13 h', en: 'Tomorrow, 9am – 1pm' } },
  { id: 'al3', level: 'info', title: { fr: 'Travaux route de Cul-de-Sac : circulation alternée', en: 'Roadworks to Cul-de-Sac: single-lane traffic' }, when: { fr: 'Toute la semaine', en: 'All week' } },
];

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

export const byId = (id) => PLACES.find((p) => p.id === id);
