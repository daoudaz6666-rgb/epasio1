/* =========================================================
   EPASIO – Contenu du site
   Toute la donnée est centralisée ici : modifiez ce fichier
   pour changer les textes, images ou coordonnées.
   ========================================================= */
const IMG = "https://www.epasio.com/wp-content/uploads/2026/03/";

window.SITE = {
  brand: {
    name: "EPASIO",
    // Logo sans fond : version claire pour les fonds sombres (en-tête, pied de page)
    logo: "assets/img/logo-epasio-blanc.png",
    logoDark: "assets/img/logo-epasio.png",
    tagline: "Logistique · Mines · BTP",
  },

  contact: {
    phone: "+226 60 09 66 66",
    phoneHref: "tel:+22660096666",
    email: "info@epasio.com",
    location: "Ouaga 2000, Ouagadougou – Burkina Faso",
    lat: 12.34772,
    lng: -1.531705,
    facebook: "https://www.facebook.com/share/18R4FGx8fE/?mibextid=wwXIfr",
    // Lien repris du site actuel (c'est un lien vers une publication) :
    // à remplacer par l'URL de la page entreprise LinkedIn.
    linkedin: "https://www.linkedin.com/posts/epasio_formulaire-activity-7358880290976546816-xTTF",
  },

  nav: [
    { label: "Accueil", path: "/" },
    { label: "Qui sommes-nous ?", path: "/entreprise" },
    { label: "Nos services", path: "/services" },
    { label: "Réalisations", path: "/realisations" },
    { label: "Contacts", path: "/contact" },
  ],

  /* -------------------------------------------------------
     RÉALISATIONS
     ⚠ Données FICTIVES d'exemple. Tant que `realisationsDemo`
     vaut true, un badge « Exemple » s'affiche sur chaque projet.
     Remplacez par vos vrais chantiers puis passez-le à false.
     `category` = id d'un service : location | vente | minerais | materiaux
     ------------------------------------------------------- */
  realisationsDemo: true,
  realisations: [
    {
      title: "Transport de minerai aurifère",
      category: "minerais",
      client: "Société minière (exemple)",
      location: "Région du Centre-Nord",
      year: 2025,
      duration: "8 mois",
      image: IMG + "36bdce4a0ab5907b0bc4db4ab0883a14.jpg",
      summary: "Transport du minerai entre la fosse d'extraction et l'usine de traitement, en rotation continue.",
      details: "Mobilisation d'une flotte de dumpers avec chauffeurs qualifiés, organisation des rotations jour et nuit et suivi quotidien des tonnages transportés, dans le respect des règles de sécurité du site.",
      figures: [["12", "dumpers mobilisés"], ["24h/24", "rotations"], ["0", "accident"]],
    },
    {
      title: "Location d'engins pour terrassement routier",
      category: "location",
      client: "Entreprise de travaux publics (exemple)",
      location: "Région des Hauts-Bassins",
      year: 2025,
      duration: "5 mois",
      image: IMG + "509c393b1a1fa1c8c829ceed18b38909.jpg",
      summary: "Mise à disposition de bulldozers, niveleuses et compacteurs pour l'aménagement d'une route.",
      details: "Location avec opérateurs, maintenance assurée sur site et remplacement rapide des engins en cas de panne pour garantir la continuité du chantier.",
      figures: [["9", "engins loués"], ["35 km", "de piste"], ["100 %", "disponibilité"]],
    },
    {
      title: "Approvisionnement en sable et gravillons",
      category: "materiaux",
      client: "Promoteur immobilier (exemple)",
      location: "Ouagadougou",
      year: 2024,
      duration: "6 mois",
      image: IMG + "try-2.jpg",
      summary: "Livraison régulière de sable et de gravillons pour la construction d'un bâtiment de bureaux.",
      details: "Planification des livraisons selon l'avancement du gros œuvre, contrôle de la qualité des matériaux et livraisons directement sur le chantier.",
      figures: [["4 500 m³", "livrés"], ["3", "livraisons / jour"], ["0", "retard"]],
    },
    {
      title: "Fourniture d'engins pour une exploitation minière",
      category: "vente",
      client: "Exploitant minier (exemple)",
      location: "Région du Sahel",
      year: 2024,
      duration: "2 mois",
      image: "assets/img/hero-dumper-1280.jpg",
      summary: "Vente et livraison de dumpers et de chargeuses adaptés aux conditions du site.",
      details: "Conseil sur le choix des modèles, acheminement jusqu'au site, mise en service et formation des opérateurs.",
      figures: [["4", "engins livrés"], ["1", "formation"], ["48 h", "mise en service"]],
    },
    {
      title: "Aménagement de pistes minières",
      category: "location",
      client: "Société minière (exemple)",
      location: "Région du Centre-Ouest",
      year: 2024,
      duration: "3 mois",
      image: IMG + "HFJEJ.jpg",
      summary: "Location de pelles et de dumpers pour l'ouverture et l'entretien de pistes d'accès.",
      details: "Terrassement, chargement et évacuation des déblais, entretien des pistes pendant la saison des pluies.",
      figures: [["6", "engins"], ["12 km", "de pistes"], ["3 mois", "de mission"]],
    },
    {
      title: "Transport de minerai en carrière",
      category: "minerais",
      client: "Carrière (exemple)",
      location: "Région du Plateau-Central",
      year: 2023,
      duration: "1 an",
      image: IMG + "36bdce4a0ab5907b0bc4db4ab0883a14.jpg",
      summary: "Transport de matériaux extraits entre le front de taille et la zone de concassage.",
      details: "Contrat annuel avec mise à disposition de camions et de chauffeurs, suivi des volumes et reporting mensuel au client.",
      figures: [["8", "camions"], ["1 an", "de contrat"], ["Mensuel", "reporting"]],
    },
  ],

  hero: {
    kicker: "Bienvenue chez EPASIO",
    title: ["Des solutions", "solides pour vos", "chantiers & mines"],
    text: "Location d'engins de chantier, exploitation minière, transport de minerais et fourniture de matériaux : EPASIO met à votre disposition des solutions fiables et adaptées aux réalités du terrain.",
    // Diaporama : photos dans assets/img/accueil/ (version ordinateur + version mobile).
    // `pos` = cadrage (object-position) pour garder l'engin visible à droite du texte.
    slideTime: 6000, // durée d'affichage de chaque photo, en millisecondes
    slides: [
      { src: "assets/img/accueil/slide-1.jpg", mobile: "assets/img/accueil/slide-1-mobile.jpg", alt: "Dumper minier chargé de minerai", pos: "60% 55%" },
      { src: "assets/img/accueil/slide-2.jpg", mobile: "assets/img/accueil/slide-2-mobile.jpg", alt: "Pelle hydraulique chargeant un camion benne", pos: "70% 50%" },
      { src: "assets/img/accueil/slide-3.jpg", mobile: "assets/img/accueil/slide-3-mobile.jpg", alt: "Grand dumper sur une piste minière", pos: "65% 50%" },
      { src: "assets/img/accueil/slide-4.jpg", mobile: "assets/img/accueil/slide-4-mobile.jpg", alt: "Tombereau articulé chargé de terre", pos: "35% 50%" },
      { src: "assets/img/accueil/slide-5.jpg", mobile: "assets/img/accueil/slide-5-mobile.jpg", alt: "Dumper dans une carrière", pos: "50% 50%" },
      { src: "assets/img/accueil/slide-6.jpg", mobile: "assets/img/accueil/slide-6-mobile.jpg", alt: "Chargeuse dans une galerie de mine souterraine", pos: "70% 55%" },
      // ⚠ Photo Alamy (réf. A6112A) avec filigrane, non achetée : à remplacer par la version sous licence
      { src: "assets/img/accueil/slide-7.jpg", mobile: "assets/img/accueil/slide-7-mobile.jpg", alt: "Flotte de tombereaux articulés en file sur un chantier", pos: "60% 55%" },
    ],
  },

  // Bande de photos qui défile sous l'accueil (remplace les chiffres clés)
  gallery: [
    { src: "assets/img/accueil/engin-793f.jpg", caption: "Transport de minerai" },
    { src: "assets/img/accueil/slide-2-mobile.jpg", caption: "Chargement sur site" },
    { src: "assets/img/accueil/slide-4-mobile.jpg", caption: "Tombereaux articulés" },
    { src: "assets/img/accueil/slide-3-mobile.jpg", caption: "Engins de grande capacité" },
    { src: "assets/img/accueil/slide-6-mobile.jpg", caption: "Mines souterraines" },
    { src: "assets/img/accueil/slide-1-mobile.jpg", caption: "Pistes minières" },
    { src: "assets/img/accueil/slide-5-mobile.jpg", caption: "Carrières" },
    { src: "assets/img/accueil/slide-7-mobile.jpg", caption: "Flotte de tombereaux" },
  ],

  services: [
    {
      id: "location", label: "Location d'engins", tag: "Chantiers & génie civil",
      icon: "excavator",
      title: "Location d'engins et équipements de chantier",
      short: "Des engins et équipements adaptés à vos travaux de construction et de génie civil.",
      long: "Pelles, chargeuses, niveleuses, compacteurs, camions… Nous mettons à votre disposition un parc d'engins modernes et entretenus régulièrement, avec ou sans opérateur, pour des durées courtes ou longues.",
      points: ["Parc moderne et entretenu", "Avec ou sans opérateur", "Location courte ou longue durée"],
      image: "assets/img/accueil/slide-2-mobile.jpg",
    },
    {
      id: "vente", label: "Vente d'engins lourds", tag: "Mines, industrie & BTP",
      icon: "truck",
      title: "Vente d'engins lourds – Commerce général",
      short: "Engins lourds et fournitures pour les secteurs miniers, industriels et du BTP.",
      long: "Nous accompagnons les entreprises dans l'acquisition d'engins lourds et de fournitures, en sélectionnant des équipements robustes, performants et adaptés à leurs besoins opérationnels.",
      points: ["Conseil à l'achat", "Équipements robustes", "Commerce général"],
      image: "assets/img/accueil/engin-793f.jpg",
    },
    {
      id: "minerais", label: "Transport de minerais", tag: "Sur sites miniers",
      icon: "mine",
      title: "Transport de minerais sur les sites miniers",
      short: "Un transport de minerais sécurisé et efficace sur vos sites d'exploitation.",
      long: "Nos équipes assurent le transport de minerais dans le respect strict des normes de sécurité, avec une organisation logistique pensée pour garantir la continuité de votre production.",
      points: ["Sécurité avant tout", "Ponctualité", "Logistique maîtrisée"],
      image: "assets/img/accueil/slide-1-mobile.jpg",
    },
    {
      id: "materiaux", label: "Sable & gravillons", tag: "Livrés sur vos chantiers",
      icon: "sand",
      title: "Ramassage de sable et gravillons sur site BTP",
      short: "Collecte et approvisionnement en sable et gravillons pour vos chantiers.",
      long: "Nous assurons la collecte, le chargement et la livraison de sable et de gravillons directement sur vos chantiers, dans les délais convenus et en quantité adaptée à l'avancement de vos travaux.",
      points: ["Livraison sur site", "Délais respectés", "Volumes à la demande"],
      image: "assets/img/accueil/slide-4-mobile.jpg",
    },
  ],

  about: {
    title: "À propos de notre entreprise",
    text: "EPASIO est une entreprise spécialisée dans la location d'engins, l'exploitation minière et les services de travaux publics. Grâce à notre expertise, notre exigence de qualité, un parc d'équipements performant et une équipe expérimentée, nous accompagnons nos clients dans la réussite de leurs projets.",
  },

  why: [
    { title: "Expertise du secteur", text: "Une connaissance fine des réalités du terrain dans les secteurs minier et du BTP.", image: IMG + "HFJEJ.jpg" },
    { title: "Équipements performants", text: "Des équipements modernes pour plus d'efficacité et de productivité sur vos chantiers.", image: IMG + "509c393b1a1fa1c8c829ceed18b38909.jpg" },
    { title: "Fiabilité et professionnalisme", text: "Un service de qualité, un suivi rapproché et des délais respectés.", image: IMG + "try-2.jpg" },
    { title: "Solutions adaptées à vos besoins", text: "Des prestations flexibles et personnalisées selon chaque projet.", image: IMG + "36bdce4a0ab5907b0bc4db4ab0883a14.jpg" },
    { title: "Sécurité et respect des normes", text: "L'application rigoureuse des normes de sécurité et des bonnes pratiques.", image: IMG + "b58adce0e0d9085433bc3172ffbe2d16-1-1.jpg" },
    { title: "Partenaire de confiance", text: "Des relations durables fondées sur la transparence, la qualité et la satisfaction client.", image: IMG + "f46ae1eb2340462063b4d60ac20c789b.jpg" },
  ],

  values: {
    kicker: "Nos valeurs",
    title: "Agir avec intégrité et dévouement",
    items: [
      { icon: "handshake", title: "Confiance et relations authentiques", text: "La transparence et la confiance guident nos relations avec nos partenaires, nos clients et nos collaborateurs.", image: "assets/img/valeurs/confiance.jpg" },
      { icon: "star", title: "Excellence et dépassement des attentes", text: "Nous visons au-delà des standards du secteur pour offrir le meilleur à nos clients.", image: "assets/img/valeurs/excellence.jpg" },
      { icon: "users", title: "Valorisation des talents", text: "Nous valorisons nos collaborateurs et accompagnons le développement de leurs compétences.", image: "assets/img/valeurs/talents.jpg" },
      { icon: "home", title: "Équilibre travail et famille", text: "Un environnement de travail sain qui permet à chacun de concilier vie professionnelle et vie familiale.", image: "assets/img/valeurs/equilibre.jpg" },
    ],
  },

  // Logos stockés dans assets/img/partenaires/
  partners: [
    { name: "Coris Bank Burkina Faso", logo: "assets/img/partenaires/partenaire-1.png" },
    { name: "UBA – United Bank for Africa", logo: "assets/img/partenaires/partenaire-2.png" },
    { name: "YELO", logo: "assets/img/partenaires/partenaire-3.png" },
    { name: "ERO", logo: "assets/img/partenaires/partenaire-4.png" },
    { name: "WENEPUITE", logo: "assets/img/partenaires/partenaire-5.png" },
  ],

  testimonials: [
    { role: "Responsable Logistique", company: "Société Minière Régionale", text: "Le professionnalisme et la ponctualité d'EPASIO sur le transport de nos minerais font une vraie différence au quotidien.", image: IMG + "8e16a9bbe13e173b12f207a68958ecd1.jpg" },
    { role: "Coordinateur de Chantier", company: "Entreprise de Construction", text: "Les livraisons de sable et de gravillons arrivent toujours dans les délais. Un partenaire sur lequel on peut compter.", image: IMG + "e7e1cc9f0dbc6ba32bb3403bb5ccc3d8.jpg" },
    { role: "Direction des Opérations", company: "Partenaire du secteur minier", text: "Un partenaire sérieux, qui propose des solutions réellement adaptées aux réalités du terrain.", image: IMG + "046b59d1e5880147406b1c9890f63a09.jpg" },
  ],

  company: {
    intro: "EPASIO est une entreprise de logistique, d'exploitation minière et de BTP. Nous proposons le transport de minerais, la location d'engins de chantier, la vente d'engins lourds et la fourniture de matériaux de construction.",
    mission: "Accompagner les entreprises en mettant à leur disposition les moyens techniques, humains et logistiques nécessaires à la réalisation de leurs projets. Notre connaissance du terrain nous permet de proposer des solutions sur mesure aux secteurs minier et du BTP.",
    whyIntro: "Choisir EPASIO, c'est choisir un partenaire qui comprend les enjeux de vos projets et s'engage à vous offrir des solutions fiables et durables.",
    why: [
      { title: "Une expertise reconnue", text: "Une maîtrise des métiers de la mine et du BTP, acquise sur le terrain, au service de vos projets." },
      { title: "Des équipements performants", text: "Des engins et équipements modernes, robustes et régulièrement entretenus pour garantir continuité et efficacité." },
      { title: "Fiabilité et respect des engagements", text: "Une attention constante aux délais, à la qualité du service et à la satisfaction de nos partenaires." },
      { title: "Un accompagnement personnalisé", text: "Chaque projet est unique : nous analysons vos besoins pour vous proposer la solution la mieux adaptée." },
      { title: "Une vision basée sur la confiance", text: "Des relations durables, construites sur la transparence et le professionnalisme." },
    ],
    partnershipIntro: "Chaque partenariat est pour nous une collaboration stratégique fondée sur la confiance, la transparence et la performance.",
    partnership: [
      { title: "Analyse des besoins et des objectifs", text: "Nous prenons le temps de comprendre vos besoins, vos contraintes et vos objectifs avant toute collaboration." },
      { title: "Communication transparente et régulière", text: "Une communication claire et continue pour suivre l'avancement des projets et coordonner les équipes." },
      { title: "Engagement sur la qualité et les résultats", text: "Nous nous engageons sur la qualité du service, la sécurité et le respect des délais." },
      { title: "Approche gagnant-gagnant", text: "Chaque partie y trouve son intérêt : nous grandissons ensemble." },
      { title: "Suivi et amélioration continue", text: "Nous évaluons régulièrement nos collaborations pour identifier les axes d'amélioration." },
    ],
  },
};
