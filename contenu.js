// Tous les textes du site sont ici. Modifie ce qui est entre guillemets, enregistre, recharge la page.
const CONTENU = {
  nom: "Miryam Gakosso",
  accroche: "Bienvenue dans mon univers. Ce portfolio raconte les défis que j’ai relevés et ceux que je rêve de relever avec vous.",
  recherche: "Stage de 8 semaines minimum à partir du 26 avril 2027",
  photo: "photo.png",
  voix: "", // pour ajouter ta voix : dépose voix.mp3 dans le dossier et écris "voix.mp3"
  email: "miryammantseke@gmail.com",
  linkedin: "https://www.linkedin.com/in/miryam-gakosso",
  github: "https://github.com/mimy-GMC",

  // Une piste = une diapositive. fond : "beige", "nude", "bleu", "noir" ou "blanc".
  pistes: [
    { titre: "Qui je suis", fond: "beige", note: "originaire du Congo-Brazzaville",
      texte: ["Étudiante en Licence MIASHS parcours Informatique à l’Université Toulouse Jean Jaurès, après un BTS SNIR et deux Bachelors. Ce chemin m’a appris à m’adapter et à persévérer.",
              "L’écriture, le chant, le dessin et la cuisine m’accompagnent. Le dessin nourrit mon regard sur l’interface, la cuisine mon goût pour la méthode."] },
    { titre: "Là où je vais", fond: "bleu", note: "la santé avant tout",
      texte: ["Je veux concevoir des outils qui améliorent la vie des patients et facilitent le travail des soignants."],
      liste: ["Maintenant : un stage pour pratiquer le web, les bases de données ou l’administration système.", "Ensuite : un Master informatique.", "Plus tard : ingénieure en informatique au service de la santé."] },
    { titre: "Mes instruments", fond: "nude", note: "je continue mes gammes",
      liste: ["Web : HTML, CSS, JavaScript, TypeScript, React, Bootstrap, Tailwind CSS, PHP", "Programmation : Python, OCaml, Rust, Tkinter, PyQt", "Données : SQL, MySQL, MariaDB", "Systèmes et design : Linux, réseaux, Figma, Canva", "J’approfondis : Node.js, Laravel, Django, NoSQL, l’anglais oral"] },

    { titre: "AsthmaCare", fond: "blanc", note: "je suis asthmatique, je sais pourquoi ce projet compte",
      ingredients: ["Laravel 11", "Blade", "Tailwind CSS", "Leaflet.js", "API IQAir", "Twilio", "SQLite"],
      preparation: ["Définir le journal des symptômes, l’historique des crises et les alertes.", "Ajouter la connexion classique et Google.", "Mettre en cache les données de qualité de l’air.", "Proposer les exports PDF, CSV, FHIR et une interface français et anglais."],
      resultat: "Une application qui aide à suivre ses crises et prévient lors des pics de pollution." },
    { titre: "African Hair Salon", fond: "nude", note: "pour mes amies coiffeuses",
      ingredients: ["Django 4", "Python", "Bootstrap 5", "Pillow", "WhatsApp"],
      preparation: ["Penser l’administration pour un téléphone.", "Créer la galerie des coiffures.", "Préremplir la commande WhatsApp avec le modèle et le prix."],
      resultat: "Un site qu’une coiffeuse peut gérer sans connaissances techniques, publié sous licence MIT." },
    { titre: "Maison connectée", fond: "beige", note: "lumière, chaleur, volets",
      ingredients: ["Python", "Tkinter", "JSON"],
      preparation: ["Séparer le code en modules.", "Créer la connexion des utilisateurs.", "Donner un retour visuel à chaque action."],
      resultat: "Une interface pour piloter chaque pièce d’une maison." },
    { titre: "Lignes Tisséo", fond: "bleu", note: "projet à quatre",
      ingredients: ["HTML", "CSS", "JavaScript", "API REST", "Open data"],
      preparation: ["Interroger l’API en AJAX.", "Afficher les lignes puis leurs arrêts.", "Retirer les doublons avec Set."],
      resultat: "Une application fonctionnelle et un travail d’équipe documenté." },
    { titre: "API Ping sous Docker", fond: "blanc", note: "quatre voix en canon",
      ingredients: ["Docker Compose", "Nginx", "TypeScript", "Ubuntu"],
      preparation: ["Conteneuriser l’API.", "Lancer quatre répliques derrière Nginx.", "Vérifier la répartition dans les logs."],
      resultat: "Une charge répartie entre les répliques, et un README pour relancer le projet." },

    { titre: "Hors de l’écran", fond: "nude", note: "l’entraide",
      liste: ["Bénévolat aux Restos du Cœur et à la Croix-Rouge", "McDonald’s à Bordeaux, 2023 à 2025 : équipe, clients, rythme", "RentreeDiscount à Toulouse, 2026 : logistique et rigueur", "Lycée Ligier Richier, 2022 : maintenance informatique"] }
  ]
};
