// Tous les textes sont ici. Modifie entre les guillemets, enregistre, recharge la page.
const CONTENU = {
 nom: "Miryam Gakosso",
 accroche: "Bienvenue dans mon univers : mes défis relevés, et ceux que je rêve de relever avec vous.",
 recherche: "Stage de 8 semaines minimum à partir du 26 avril 2027",
 photo: "photo.png",
 voix: "voix.mp3", // dépose ton enregistrement sous ce nom dans le dossier
 email: "miryammantseke@gmail.com",
 linkedin: "https://www.linkedin.com/in/miryam-gakosso",
 github: "https://github.com/mimy-GMC",
 parties: [
 { nom: "Qui je suis", fond: "#d9b5a0", encre: "#000", intro: "La personne derrière le CV : mon histoire, mes valeurs et mes passions.", diapos: [
  { titre: "Mon histoire", sous: "Du Congo-Brazzaville à Toulouse", blocs: [
   ["Qui suis-je ?", "Je suis Miryam, originaire du Congo. Mes proches me décrivent comme respectueuse, authentique, dynamique et bienveillante. Je sais travailler en équipe comme en autonomie."],
   ["Mon chemin", "Un BTS SNIR à Bar-le-Duc, deux Bachelors à Bordeaux, puis l’université à Toulouse. Ce parcours m’a appris à m’adapter, à persévérer et à tirer parti de chaque expérience."],
   ["Pourquoi MIASHS ?", "Pour allier la technique à une approche humaine et sociale, et concevoir des solutions centrées sur les personnes."]] },
  { titre: "Mes valeurs", sous: "Ce qui guide ma façon de travailler", blocs: [
   ["Respect et reconnaissance", "Ils guident mes relations, au travail comme ailleurs."],
   ["Entraide et bienveillance", "Je suis engagée comme bénévole aux Restos du Cœur et à la Croix-Rouge."],
   ["Rigueur et persévérance", "Je ne me contente pas d’apprendre, je cherche à maîtriser."],
   ["Créativité", "Imaginer des interfaces simples et des solutions utiles."]] },
  { titre: "Mes passions", sous: "Ce qui me nourrit hors de l’écran", blocs: [
   ["L’écriture", "Elle donne une voix à mes idées et à mes émotions, et me rapproche de la logique des langages."],
   ["Le chant", "Une autre façon de m’exprimer."],
   ["Le dessin", "Il nourrit ma créativité et mon regard sur le design des interfaces."],
   ["La recherche culinaire", "Explorer saveurs et techniques : de la science, du partage et de l’innovation."]] }]},
 { nom: "Mon parcours", fond: "#14244a", encre: "#eadfce", intro: "Mes études et mes expériences professionnelles.", diapos: [
  { titre: "Mes formations", sous: "De 2021 à aujourd’hui", blocs: [
   ["2025 à 2027", "Licence MIASHS parcours Informatique, Université Toulouse Jean Jaurès"],
   ["2024 à 2025", "Bachelor Développement Web, Ynov Campus Bordeaux"],
   ["2023 à 2024", "Bachelor Développement Informatique, Sup de Vinci Bordeaux"],
   ["2021 à 2023", "BTS Systèmes Numériques, Informatique et Réseaux, lycée Raymond Poincaré, Bar-le-Duc"]] },
  { titre: "Maintenance informatique", sous: "Stage au lycée Ligier Richier, mai à juillet 2022", blocs: [
   ["Mes missions", ["Créer et déployer des images système avec Rufus et Clonezilla", "Dépanner ordinateurs, imprimantes et borne de cantine", "Administrer le réseau local et pédagogique", "Installer des logiciels", "Programmer l’allumage de LED en C++ avec Arduino"]],
   ["Ce que j’en retiens", "Résoudre des problèmes concrets, au service des utilisateurs."]] },
  { titre: "McDonald’s", sous: "Équipière polyvalente à Bordeaux, 2023 à 2025", blocs: [
   ["Mes missions", ["Préparer les commandes dans le respect de l’hygiène", "Accueillir, servir et encaisser les clients", "Gérer les stocks et les livraisons", "Entretenir la cuisine"]],
   ["Ce que j’en retiens", "Deux années à travailler en équipe et à soutenir mes collègues, en parallèle de mes études."]] },
  { titre: "Logistique", sous: "RentreeDiscount à Toulouse, août 2026", blocs: [
   ["Mes missions", ["Préparer les commandes scolaires des clients", "Réaliser des inventaires", "Organiser les espaces de stockage"]],
   ["Ce que j’en retiens", "Rigueur, sécurité, ponctualité et sens de l’organisation."]] }]},
 { nom: "Mes compétences", fond: "#a7a19b", encre: "#000", intro: "Ce que je sais faire, avec les outils comme avec les autres.", diapos: [
  { titre: "Compétences techniques", sous: "Mes outils", blocs: [
   ["Développement", "HTML, CSS, JavaScript, TypeScript, PHP, Python, Java, Rust, OCaml"],
   ["Bibliothèques et frameworks", "React, Django, Laravel, Bootstrap, Tailwind CSS, Tkinter, PyQt"],
   ["Données", "SQL, MySQL, MariaDB, SQLite, MongoDB, modélisation UML"],
   ["Systèmes et réseaux", "Linux, Shell, TCP/IP, adressage IP, Raspberry Pi"],
   ["Outils", "Git, GitHub, GitLab, Postman, Figma, Canva"]] },
  { titre: "Savoir-être et organisation", sous: "Ma façon de collaborer", blocs: [
   ["En équipe", "Écoute attentive, communication sincère, respect des différences."],
   ["Organisation", "Rigueur, attention aux détails, autonomie. J’utilise Jira, Trello, Notion, Miro et ClickUp."],
   ["Langues", "Français, langue maternelle. Anglais à l’écrit."],
   ["En progression", "L’anglais oral et la présentation de sujets techniques à un public non spécialiste."]] }]},
 { nom: "Mes réalisations", fond: "#000", encre: "#eadfce", intro: "Six projets, du web à la santé en passant par les réseaux.", diapos: [
  { titre: "AsthmaCare", sous: "Projet personnel de santé, 2024 à 2025", blocs: [
   ["Le besoin", "Aider les personnes asthmatiques à suivre leurs symptômes et à anticiper la pollution."],
   ["Ce que j’ai fait", ["Journal des symptômes, historique des crises, tableau de bord et carte", "Connexion classique ou Google", "Alertes par email et SMS", "Exports PDF, CSV et FHIR, interface en français et anglais"]],
   ["Technologies", "Laravel 11, Blade, Tailwind CSS, Leaflet, SQLite, IQAir, Twilio"]] },
  { titre: "African Hair Salon", sous: "Un site pour mes amies coiffeuses", blocs: [
   ["Le besoin", "Un site professionnel, gérable depuis un téléphone, sans connaissances techniques."],
   ["Ce que j’ai fait", ["Galerie des coiffures et administration sécurisée", "Commande WhatsApp préremplie", "Formulaire de contact et mentions légales"]],
   ["Technologies", "Django 4, Python, Bootstrap 5, Pillow. Publié sous licence MIT."]] },
  { titre: "Maison connectée", sous: "Licence MIASHS, février à avril 2026", blocs: [
   ["Le besoin", "Piloter la lumière, la température et les volets de chaque pièce."],
   ["Ce que j’ai fait", ["Code organisé en modules", "Authentification des utilisateurs", "Menus, curseurs et retours visuels"]],
   ["Technologies", "Python, Tkinter, JSON"]] },
  { titre: "Contrôle d’accès", sous: "Déchetterie, projet de groupe en BTS, 2022 à 2023", blocs: [
   ["Le besoin", "Autoriser les accès par badge et compter les passages."],
   ["La réalisation", ["Lecture des badges et collecte des données", "Affichage sur écran LCD avec Raspberry Pi", "Interface web de gestion"]],
   ["Technologies", "Python, C++, PHP, SQL, HTML, CSS, JavaScript"]] },
  { titre: "Lignes Tisséo", sous: "Projet à quatre en Licence 2", blocs: [
   ["Le besoin", "Afficher les lignes et les arrêts du réseau de transport toulousain."],
   ["La réalisation", ["Interrogation de l’API", "Affichage des arrêts au clic", "Suppression des doublons"]],
   ["Technologies", "HTML, CSS, JavaScript, API REST, open data"]] },
  { titre: "API Ping sous Docker", sous: "TP à Ynov, 2024 à 2025", blocs: [
   ["Le besoin", "Comprendre la conteneurisation et la répartition de charge."],
   ["Ce que j’ai fait", ["Quatre répliques d’une API derrière Nginx", "Trois variantes de Dockerfile", "Bonus : une architecture WordPress à trois niveaux"]],
   ["Technologies", "Docker Compose, Nginx, TypeScript, Ubuntu"]] }]},
 { nom: "Mon avenir", fond: "#14244a", encre: "#fff", intro: "Mon projet professionnel et ce que je souhaite construire avec vous.", diapos: [
  { titre: "Mon projet", sous: "La technologie au service de la santé", blocs: [
   ["Maintenant", "Un stage en développement web, bases de données ou administration système."],
   ["Ensuite", "Un Master informatique pour me spécialiser."],
   ["Plus tard", "Devenir ingénieure et concevoir des outils utiles aux patients et aux soignants."]] },
  { titre: "Travailler ensemble", sous: "Ce que je cherche et ce que j’apporte", blocs: [
   ["Ce que je cherche", "Une équipe bienveillante où l’on ose poser des questions, avec des retours réguliers."],
   ["Ce que j’apporte", "De la rigueur, de l’autonomie, de l’adaptation et une réelle envie d’apprendre."],
   ["Où", "Toulouse, Tours ou Bordeaux."]] }]}
]};
