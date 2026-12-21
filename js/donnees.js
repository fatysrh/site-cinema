/*
 * Données centralisées du site Big Screen.
 * Chargé via <script src="js/donnees.js"> pour fonctionner sans serveur (file://).
 *
 * Bandes-annonces :
 * Chaque propriété `bandeAnnonce` utilise l'URL d'intégration YouTube officielle.
 * En mode hors ligne, vous pouvez la remplacer par "bande-annonce.html?film=<id>".
 */

const CINEMA_DATA = {
  nom: "Big Screen",
  slogan: "Le grand écran comme vous l'aimez.",
  tarifs: {
    normal: 70,
    etudiant: 45,
    enfant: 35
  },
  salles: ["Salle 1", "Salle 2 (3D)", "IMAX"],
  jours: [
    { id: "lundi", label: "Lundi", date: "21 déc." },
    { id: "mardi", label: "Mardi", date: "22 déc." },
    { id: "mercredi", label: "Mercredi", date: "23 déc." },
    { id: "jeudi", label: "Jeudi", date: "24 déc." },
    { id: "vendredi", label: "Vendredi", date: "25 déc." },
    { id: "samedi", label: "Samedi", date: "26 déc." },
    { id: "dimanche", label: "Dimanche", date: "27 déc." }
  ],
  films: [
    {
      id: "dune-2",
      titre: "Dune : Deuxième Partie",
      realisateur: "Denis Villeneuve",
      acteurs: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler"],
      dateSortie: "28 février 2024",
      genre: "Science-Fiction",
      duree: "2h46",
      dureeMinutes: 166,
      classification: "-12",
      synopsis:
        "Paul Atreides s'unit à Chani et aux Fremen pour préparer la revanche contre les conspirateurs qui ont détruit sa famille, face à un choix déchirant entre son amour et le destin de l'univers.",
      affiche: "images/dune-2.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/Way9Dexny3w",
      phare: true
    },
    {
      id: "interstellar",
      titre: "Interstellar",
      realisateur: "Christopher Nolan",
      acteurs: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
      dateSortie: "5 novembre 2014",
      genre: "Science-Fiction",
      duree: "2h49",
      dureeMinutes: 169,
      classification: "Tout public",
      synopsis:
        "Alors que la Terre devient peu à peu inhabitable, un ancien pilote et une équipe de chercheurs traversent un trou de ver dans l'espace pour trouver une nouvelle planète capable d'accueillir l'humanité.",
      affiche: "images/interstellar.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/zSWdZVtXT7E",
      phare: false
    },
    {
      id: "oppenheimer",
      titre: "Oppenheimer",
      realisateur: "Christopher Nolan",
      acteurs: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."],
      dateSortie: "19 juillet 2023",
      genre: "Drame",
      duree: "3h00",
      dureeMinutes: 180,
      classification: "-12",
      synopsis:
        "Le parcours du physicien théoricien J. Robert Oppenheimer, chargé de diriger le projet Manhattan, qui conduit à la création de la première arme nucléaire et bouleverse l'histoire moderne.",
      affiche: "images/oppenheimer.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/uYPbbksJxIg",
      phare: false
    },
    {
      id: "parasite",
      titre: "Parasite",
      realisateur: "Bong Joon-ho",
      acteurs: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
      dateSortie: "5 juin 2019",
      genre: "Thriller",
      duree: "2h12",
      dureeMinutes: 132,
      classification: "-12",
      synopsis:
        "Une famille sans emploi parvient, par ruse, à se faire embaucher au service d'une riche famille séoulienne. Cette cohabitation fragile déclenche bientôt une série d'événements incontrôlables.",
      affiche: "images/parasite.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/5xH0HfJHsaY",
      phare: false
    },
    {
      id: "the-dark-knight",
      titre: "The Dark Knight",
      realisateur: "Christopher Nolan",
      acteurs: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
      dateSortie: "13 août 2008",
      genre: "Action",
      duree: "2h32",
      dureeMinutes: 152,
      classification: "-12",
      synopsis:
        "Avec l'aide du lieutenant Jim Gordon et du procureur Harvey Dent, Batman affronte le Joker, un criminel imprévisible déterminé à plonger Gotham City dans le chaos.",
      affiche: "images/the-dark-knight.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/EXeTwQWrcwY",
      phare: false
    },
    {
      id: "mad-max-fury-road",
      titre: "Mad Max : Fury Road",
      realisateur: "George Miller",
      acteurs: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult", "Hugh Keays-Byrne"],
      dateSortie: "14 mai 2015",
      genre: "Action",
      duree: "2h00",
      dureeMinutes: 120,
      classification: "-12",
      synopsis:
        "Dans un désert post-apocalyptique, Max s'associe malgré lui à l'impératrice Furiosa pour échapper à un tyran et traverser la route de la fureur à bord d'un camion blindé.",
      affiche: "images/mad-max-fury-road.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/hEJnMQG9ev8",
      phare: false
    },
    {
      id: "intouchables",
      titre: "Intouchables",
      realisateur: "Olivier Nakache & Éric Toledano",
      acteurs: ["François Cluzet", "Omar Sy", "Anne Le Ny", "Audrey Fleurot"],
      dateSortie: "2 novembre 2011",
      genre: "Comédie",
      duree: "1h52",
      dureeMinutes: 112,
      classification: "Tout public",
      synopsis:
        "À la suite d'un accident de parapente, Philippe, riche aristocrate tétraplégique, engage comme aide à domicile Driss, un jeune homme de banlieue qui bouscule toutes ses habitudes.",
      affiche: "images/intouchables.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/34WIbmXkewU",
      phare: false
    },
    {
      id: "voyage-de-chihiro",
      titre: "Le Voyage de Chihiro",
      realisateur: "Hayao Miyazaki",
      acteurs: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Bunta Sugawara"],
      dateSortie: "10 avril 2002",
      genre: "Animation",
      duree: "2h04",
      dureeMinutes: 124,
      classification: "Tout public",
      synopsis:
        "Égarée dans un monde peuplé d'esprits et de divinités, la jeune Chihiro doit faire preuve de courage et travailler dans un établissement de bains pour libérer ses parents.",
      affiche: "images/voyage-de-chihiro.jpg",
      bandeAnnonce: "https://www.youtube.com/embed/ByXuk9QqQkk",
      phare: false
    }
  ],
  aVenir: [
    {
      id: "spider-man-beyond",
      titre: "Spider-Man : Beyond the Spider-Verse",
      dateSortie: "16 juin 2027",
      genre: "Animation",
      duree: "Prochainement",
      affiche: "images/spider-man-beyond.jpg",
      synopsis:
        "Conclusion de la trilogie animée consacrée à Miles Morales, qui doit retrouver son univers et affronter les conséquences de son passage à travers le multivers."
    },
    {
      id: "hunt-for-gollum",
      titre: "The Lord of the Rings : The Hunt for Gollum",
      dateSortie: "15 décembre 2027",
      genre: "Action",
      duree: "Prochainement",
      affiche: "images/hunt-for-gollum.svg",
      synopsis:
        "Nouveau chapitre en Terre du Milieu centré sur la traque de Gollum avant les événements de la Communauté de l'Anneau."
    },
    {
      id: "avengers-secret-wars",
      titre: "Avengers : Secret Wars",
      dateSortie: "17 décembre 2027",
      genre: "Science-Fiction",
      duree: "Prochainement",
      affiche: "images/avengers-secret-wars.jpg",
      synopsis:
        "Final de la saga du multivers, réunissant les héros Marvel face à une menace qui dépasse les frontières de leurs réalités."
    }
  ],
  /*
   * Grille hebdomadaire des séances.
   * Chaque code dans `occupees` respecte le plan de salle : rangées A-H, colonnes 1-10.
   */
  horaires: {
    lundi: [
      { filmId: "dune-2", salle: "IMAX", heure: "14:00", version: "VF", occupees: ["B4", "B5", "C5", "C6", "D5", "E4", "E5"] },
      { filmId: "voyage-de-chihiro", salle: "Salle 1", heure: "14:30", version: "VF", occupees: ["A3", "A4", "B6", "C3", "C4", "D6"] },
      { filmId: "intouchables", salle: "Salle 2 (3D)", heure: "16:15", version: "VF", occupees: ["B2", "B3", "D4", "D5", "E7", "F4"] },
      { filmId: "interstellar", salle: "IMAX", heure: "17:30", version: "VOSTFR", occupees: ["C4", "C5", "C6", "D4", "D5", "D6", "E5", "E6", "F5"] },
      { filmId: "oppenheimer", salle: "Salle 1", heure: "19:00", version: "VOSTFR", occupees: ["A5", "B5", "B6", "D3", "E8", "G4"] },
      { filmId: "mad-max-fury-road", salle: "Salle 2 (3D)", heure: "20:00", version: "VOSTFR", occupees: ["C3", "C4", "D7", "E3", "E4", "F6", "F7"] },
      { filmId: "parasite", salle: "IMAX", heure: "21:30", version: "VOSTFR", occupees: ["D5", "D6", "E5", "E6", "F4", "G5", "G6", "H2"] }
    ],
    mardi: [
      { filmId: "oppenheimer", salle: "Salle 1", heure: "14:15", version: "VOSTFR", occupees: ["B4", "C5", "C6", "D5", "E4"] },
      { filmId: "interstellar", salle: "IMAX", heure: "15:00", version: "VOSTFR", occupees: ["C5", "C6", "D4", "D5", "D6", "E5", "F5", "F6"] },
      { filmId: "voyage-de-chihiro", salle: "Salle 2 (3D)", heure: "16:30", version: "VF", occupees: ["A2", "A3", "B5", "C4", "C5", "D3"] },
      { filmId: "dune-2", salle: "IMAX", heure: "18:00", version: "VF", occupees: ["B4", "B5", "C4", "C5", "D5", "D6", "E6", "G3"] },
      { filmId: "intouchables", salle: "Salle 1", heure: "19:30", version: "VF", occupees: ["B6", "B7", "C3", "D4", "E5", "F4"] },
      { filmId: "the-dark-knight", salle: "Salle 2 (3D)", heure: "20:30", version: "VOSTFR", occupees: ["C5", "D5", "D6", "E4", "E5", "F6", "G5"] },
      { filmId: "parasite", salle: "IMAX", heure: "21:45", version: "VOSTFR", occupees: ["D3", "D4", "E5", "E6", "F5", "H4", "H5"] }
    ],
    mercredi: [
      { filmId: "voyage-de-chihiro", salle: "Salle 1", heure: "13:30", version: "VF", occupees: ["A4", "A5", "B3", "B4", "B5", "C4", "C5", "D4", "D5"] },
      { filmId: "intouchables", salle: "Salle 2 (3D)", heure: "14:45", version: "VF", occupees: ["B2", "C6", "C7", "D5", "E4", "F5"] },
      { filmId: "dune-2", salle: "IMAX", heure: "16:00", version: "VF", occupees: ["C4", "C5", "C6", "D4", "D5", "E5", "E6", "F4"] },
      { filmId: "oppenheimer", salle: "Salle 1", heure: "17:45", version: "VOSTFR", occupees: ["B5", "B6", "D3", "D4", "E5", "G6"] },
      { filmId: "mad-max-fury-road", salle: "Salle 2 (3D)", heure: "19:15", version: "VF", occupees: ["C3", "C4", "D5", "D6", "E6", "E7", "F5"] },
      { filmId: "the-dark-knight", salle: "IMAX", heure: "20:00", version: "VOSTFR", occupees: ["B5", "C5", "C6", "D5", "D6", "D7", "E4", "E5", "F6", "G5"] },
      { filmId: "parasite", salle: "Salle 1", heure: "21:15", version: "VOSTFR", occupees: ["B3", "C4", "D4", "E3", "F6", "G4"] }
    ],
    jeudi: [
      { filmId: "intouchables", salle: "Salle 1", heure: "14:00", version: "VF", occupees: ["A4", "B4", "C5", "D5", "E4"] },
      { filmId: "mad-max-fury-road", salle: "Salle 2 (3D)", heure: "15:30", version: "VOSTFR", occupees: ["C4", "C5", "D6", "E5", "E6", "F4"] },
      { filmId: "oppenheimer", salle: "Salle 1", heure: "17:00", version: "VF", occupees: ["B5", "C4", "C5", "D5", "E6", "F5"] },
      { filmId: "dune-2", salle: "IMAX", heure: "18:15", version: "VF", occupees: ["B4", "B5", "C5", "C6", "D4", "D5", "E5", "F3", "G4"] },
      { filmId: "the-dark-knight", salle: "Salle 2 (3D)", heure: "19:30", version: "VOSTFR", occupees: ["A6", "B3", "C6", "D4", "E5", "E6"] },
      { filmId: "parasite", salle: "Salle 1", heure: "20:45", version: "VOSTFR", occupees: ["C3", "C4", "D5", "E4", "E5", "F6", "G5"] },
      { filmId: "interstellar", salle: "IMAX", heure: "21:30", version: "VOSTFR", occupees: ["C4", "C5", "D4", "D5", "D6", "E5", "E6", "F4", "F5"] }
    ],
    vendredi: [
      { filmId: "voyage-de-chihiro", salle: "Salle 1", heure: "14:30", version: "VF", occupees: ["A3", "A4", "B5", "B6", "C4", "D5"] },
      { filmId: "intouchables", salle: "Salle 2 (3D)", heure: "16:00", version: "VF", occupees: ["B4", "C5", "C6", "D4", "D5", "E6", "F5"] },
      { filmId: "dune-2", salle: "IMAX", heure: "17:30", version: "VOSTFR", occupees: ["B5", "B6", "C4", "C5", "C6", "D5", "D6", "E4", "E5", "F5"] },
      { filmId: "oppenheimer", salle: "Salle 1", heure: "18:45", version: "VOSTFR", occupees: ["C3", "C4", "D5", "E3", "E4", "F6"] },
      { filmId: "the-dark-knight", salle: "Salle 2 (3D)", heure: "19:45", version: "VOSTFR", occupees: ["B4", "B5", "C5", "D4", "D5", "D6", "E5", "F6", "G5"] },
      { filmId: "interstellar", salle: "IMAX", heure: "20:30", version: "VOSTFR", occupees: ["B3", "B4", "C4", "C5", "C6", "D4", "D5", "D6", "E5", "E6", "F5", "G4"] },
      { filmId: "mad-max-fury-road", salle: "Salle 2 (3D)", heure: "22:00", version: "VOSTFR", occupees: ["C5", "C6", "D5", "E4", "E5", "F5", "F6", "G6"] }
    ],
    samedi: [
      { filmId: "voyage-de-chihiro", salle: "Salle 1", heure: "13:00", version: "VF", occupees: ["A2", "A3", "A4", "B4", "B5", "B6", "C4", "C5", "D5"] },
      { filmId: "intouchables", salle: "Salle 2 (3D)", heure: "14:15", version: "VF", occupees: ["B3", "B4", "C5", "D4", "D5", "E5", "F4"] },
      { filmId: "interstellar", salle: "IMAX", heure: "15:30", version: "VOSTFR", occupees: ["C3", "C4", "C5", "C6", "D4", "D5", "D6", "E5", "E6", "F5"] },
      { filmId: "mad-max-fury-road", salle: "Salle 1", heure: "16:45", version: "VF", occupees: ["B5", "B6", "C4", "C5", "D5", "D6", "E4", "F6"] },
      { filmId: "dune-2", salle: "IMAX", heure: "18:30", version: "VOSTFR", occupees: ["B4", "B5", "C4", "C5", "C6", "D4", "D5", "D6", "E5", "E6", "F4", "F5"] },
      { filmId: "the-dark-knight", salle: "Salle 2 (3D)", heure: "19:30", version: "VOSTFR", occupees: ["C4", "C5", "D5", "D6", "E4", "E5", "E6", "F5", "G5"] },
      { filmId: "oppenheimer", salle: "Salle 1", heure: "20:45", version: "VOSTFR", occupees: ["B4", "C4", "C5", "D5", "E5", "F4", "G4"] },
      { filmId: "parasite", salle: "IMAX", heure: "21:45", version: "VOSTFR", occupees: ["C5", "C6", "D4", "D5", "D6", "E5", "E6", "F6", "G5", "H5"] }
    ],
    dimanche: [
      { filmId: "voyage-de-chihiro", salle: "Salle 1", heure: "13:30", version: "VF", occupees: ["A4", "A5", "B3", "B4", "B5", "C5", "C6", "D4", "D5"] },
      { filmId: "intouchables", salle: "Salle 2 (3D)", heure: "15:00", version: "VF", occupees: ["B4", "B5", "C4", "C5", "D5", "E4", "F5"] },
      { filmId: "dune-2", salle: "IMAX", heure: "16:15", version: "VF", occupees: ["C4", "C5", "C6", "D4", "D5", "D6", "E5", "E6", "F5"] },
      { filmId: "the-dark-knight", salle: "Salle 1", heure: "17:30", version: "VF", occupees: ["B5", "C4", "C5", "D4", "D5", "E6", "F4"] },
      { filmId: "oppenheimer", salle: "Salle 2 (3D)", heure: "18:45", version: "VOSTFR", occupees: ["B3", "C5", "D4", "D5", "E5", "G5"] },
      { filmId: "interstellar", salle: "IMAX", heure: "19:30", version: "VOSTFR", occupees: ["B5", "C4", "C5", "C6", "D5", "D6", "E4", "E5", "F6"] },
      { filmId: "parasite", salle: "Salle 2 (3D)", heure: "21:00", version: "VOSTFR", occupees: ["C3", "C4", "D5", "D6", "E5", "F5", "G4"] }
    ]
  },
  evenements: [
    {
      titre: "Avant-première : Spider-Man : Beyond the Spider-Verse",
      categorie: "Avant-première",
      date: "16 juin 2027",
      heure: "20:00",
      salle: "IMAX",
      tarif: "70 DH",
      description:
        "Projection événement en grand format IMAX suivie d'un échange avec des passionnés d'animation dans le foyer."
    },
    {
      titre: "Marathon Christopher Nolan",
      categorie: "Marathon",
      date: "23 janvier 2027",
      heure: "17:00",
      salle: "IMAX",
      tarif: "120 DH",
      description:
        "The Dark Knight, Interstellar et Oppenheimer projetés à la suite avec pauses thématiques et rafraîchissement offert."
    },
    {
      titre: "Soirée Palmes et Chefs-d'œuvre",
      categorie: "Soirée spéciale",
      date: "30 janvier 2027",
      heure: "19:30",
      salle: "Salle 1",
      tarif: "50 DH",
      description:
        "Projection de Parasite en version originale sous-titrée accompagnée d'une présentation du cinéma de Bong Joon-ho."
    },
    {
      titre: "Mardi des Étudiants",
      categorie: "Tarif étudiant",
      date: "Tous les mardis",
      heure: "Toutes les séances",
      salle: "Toutes les salles",
      tarif: "45 DH",
      description:
        "Sur présentation d'une carte étudiante valide, profitez de toutes les projections de la journée à tarif réduit."
    },
    {
      titre: "Matinée Famille du Dimanche",
      categorie: "Promotion",
      date: "Tous les dimanches",
      heure: "13:30",
      salle: "Salle 1",
      tarif: "35 DH / enfant",
      description:
        "Séance dédiée au Voyage de Chihiro et aux films tout public avec tarif enfant jusqu'à 14 ans."
    }
  ],
  prochaineAvantPremiere: {
    titre: "Avant-première : Spider-Man : Beyond the Spider-Verse",
    dateIso: "2027-06-16T20:00:00",
    salle: "IMAX"
  }
};
