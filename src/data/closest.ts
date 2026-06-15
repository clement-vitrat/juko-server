// ==========================================
// LE JUSTE PIF - Banque de questions
// ==========================================
// Chaque question : { question, answer, unit }
// - `question` : libellé propre, sans mention d'unité
// - `answer`   : valeur numérique attendue
// - `unit`     : unité affichée comme badge dans l'UI
//                (ex: "m", "km", "années", "€", "kg", "%", "joueurs"...)
//                Mettre "" si pas d'unité (ex: nombre brut)

export interface ClosestQuestion {
    question: string;
    answer: number;
    unit: string;
}

export const CLOSEST_DATA: { general: ClosestQuestion[]; fun: ClosestQuestion[] } = {
    general: [
        // === Géographie & Monuments ===
        { question: "Hauteur de la Tour Eiffel", answer: 330, unit: "m" },
        { question: "Nombre de marches pour monter au sommet de la Tour Eiffel (à pied)", answer: 1665, unit: "marches" },
        { question: "Longueur de la Muraille de Chine (chiffre officiel)", answer: 21196, unit: "km" },
        { question: "Hauteur du Mont Everest", answer: 8848, unit: "m" },
        { question: "Nombre de pays dans le monde (reconnus ONU)", answer: 195, unit: "pays" },
        { question: "Profondeur maximale de l'océan (Fosse des Mariannes)", answer: 11034, unit: "m" },
        { question: "Nombre d'États aux États-Unis", answer: 50, unit: "états" },

        // === Histoire & Culture ===
        { question: "Année de la chute du Mur de Berlin", answer: 1989, unit: "" },
        { question: "Année du premier pas de l'homme sur la Lune", answer: 1969, unit: "" },
        { question: "Nombre de films 'Harry Potter' sortis au cinéma", answer: 8, unit: "films" },
        { question: "Année de sortie du premier iPhone", answer: 2007, unit: "" },
        { question: "Durée de la Guerre de Cent Ans", answer: 116, unit: "années" },
        { question: "Nombre de touches sur un piano standard", answer: 88, unit: "touches" },
        { question: "Nombre de cases sur un jeu d'échecs", answer: 64, unit: "cases" },

        // === Sciences & Nature ===
        { question: "Nombre d'os dans le corps humain adulte", answer: 206, unit: "os" },
        { question: "Distance Terre-Lune", answer: 384, unit: "milliers de km" },
        { question: "Vitesse maximale d'un guépard", answer: 110, unit: "km/h" },
        { question: "Durée de gestation d'un éléphant", answer: 22, unit: "mois" },
        { question: "Record du monde d'apnée statique (arrondi)", answer: 11, unit: "min" },
        { question: "Poids moyen d'un nuage", answer: 500, unit: "tonnes" },
        { question: "Nombre de dents d'un requin blanc (au cours de sa vie)", answer: 30000, unit: "dents" },
        { question: "Nombre de cœurs d'une pieuvre", answer: 3, unit: "cœurs" },
        { question: "Température de surface du Soleil", answer: 5500, unit: "°C" },
        { question: "Pourcentage d'eau dans le corps humain adulte", answer: 65, unit: "%" },

        // === Ajouts v1.0.1 ===
        // Géographie & Monuments
        { question: "Hauteur de la Statue de la Liberté (socle inclus)", answer: 93, unit: "m" },
        { question: "Longueur du fleuve Amazone", answer: 6992, unit: "km" },
        { question: "Surface de la France métropolitaine", answer: 552000, unit: "km²" },
        { question: "Population de la Chine", answer: 1411, unit: "millions" },
        { question: "Profondeur du Grand Canyon (maximum)", answer: 1800, unit: "m" },
        { question: "Hauteur du Burj Khalifa (Dubaï)", answer: 828, unit: "m" },
        { question: "Nombre d'îles dans l'archipel des Philippines", answer: 7641, unit: "îles" },
        { question: "Population mondiale actuelle estimée", answer: 8100, unit: "millions" },
        { question: "Longueur du Tunnel sous la Manche", answer: 50, unit: "km" },
        { question: "Année de la construction de la Tour Eiffel", answer: 1889, unit: "" },

        // Histoire & Culture
        { question: "Année de la Révolution française", answer: 1789, unit: "" },
        { question: "Année de la Première Coupe du Monde de football", answer: 1930, unit: "" },
        { question: "Nombre d'œuvres dans la collection du Louvre", answer: 480000, unit: "œuvres" },
        { question: "Nombre de morceaux dans l'album Abbey Road des Beatles", answer: 17, unit: "morceaux" },
        { question: "Année de sortie de Star Wars : Un nouvel espoir", answer: 1977, unit: "" },
        { question: "Nombre de pages dans Harry Potter et l'Ordre du Phénix", answer: 870, unit: "pages" },
        { question: "Année de fondation de Google", answer: 1998, unit: "" },
        { question: "Nombre de plats au menu d'un McDo classique en France", answer: 90, unit: "plats" },
        { question: "Durée de mandat d'un Président français", answer: 5, unit: "ans" },
        { question: "Nombre de couleurs sur le drapeau arc-en-ciel LGBT", answer: 6, unit: "couleurs" },

        // Sciences & Nature
        { question: "Vitesse de la lumière dans le vide", answer: 299792, unit: "km/s" },
        { question: "Âge approximatif de l'univers", answer: 13800, unit: "millions d'années" },
        { question: "Espérance de vie d'un poisson rouge en aquarium", answer: 25, unit: "ans" },
        { question: "Poids d'un cerveau humain adulte", answer: 1400, unit: "g" },
        { question: "Distance Terre-Soleil", answer: 150, unit: "millions de km" },
        { question: "Battements cardiaques moyens par minute (adulte au repos)", answer: 72, unit: "bpm" },
        { question: "Nombre de muscles dans le corps humain", answer: 650, unit: "muscles" },
        { question: "Vitesse maximale d'un faucon pèlerin en piqué", answer: 389, unit: "km/h" },
        { question: "Durée de vie d'une cellule humaine en moyenne", answer: 7, unit: "jours" },
        { question: "Pourcentage d'oxygène dans l'atmosphère terrestre", answer: 21, unit: "%" }
    ],

    fun: [
        // === Stats folles & Records ===
        { question: "Nombre de burgers vendus par McDo par seconde", answer: 75, unit: "burgers/s" },
        { question: "Nombre de fois qu'on cligne des yeux par jour (moyenne)", answer: 28000, unit: "fois" },
        { question: "Nombre de fourmis pour chaque humain sur Terre", answer: 2.5, unit: "millions" },
        { question: "Record du monde de hot-dogs mangés en 10 min", answer: 76, unit: "hot-dogs" },
        { question: "Nombre de Lego produits par an", answer: 75, unit: "milliards" },
        { question: "Âge du plus vieux chat du monde (Creme Puff)", answer: 38, unit: "ans" },
        { question: "Nombre de calories dans un Big Mac (France)", answer: 504, unit: "kcal" },
        { question: "Taille du plus grand homme de l'histoire", answer: 272, unit: "cm" },
        { question: "Nombre de pièces dans la Maison Blanche", answer: 132, unit: "pièces" },
        { question: "Nombre de litres de salive produits dans une vie", answer: 25000, unit: "L" },

        // === Insolite & Quotidien ===
        { question: "Nombre d'alvéoles sur une balle de golf standard", answer: 336, unit: "alvéoles" },
        { question: "Nombre de mots dans un livre de poche moyen", answer: 80000, unit: "mots" },
        { question: "Temps passé à dormir dans une vie", answer: 25, unit: "années" },
        { question: "Nombre de cheveux moyens sur une tête humaine", answer: 100000, unit: "cheveux" },
        { question: "Nombre de caractères maximum dans un Tweet (actuel)", answer: 280, unit: "caractères" },
        { question: "Nombre de bulles dans une coupe de champagne (estimation)", answer: 1, unit: "million" },
        { question: "Poids total des bactéries dans le corps humain", answer: 2, unit: "kg" },
        { question: "Nombre d'odeurs que le nez humain peut distinguer", answer: 1000, unit: "milliers" },
        { question: "Nombre de muscles utilisés pour sourire", answer: 17, unit: "muscles" },
        { question: "Nombre de minutes passées aux toilettes par semaine (moyenne)", answer: 150, unit: "min" },
        { question: "Vitesse d'un éternuement", answer: 160, unit: "km/h" },

        // === Ajouts v1.0.1 — Fun ===
        // Stats culturelles
        { question: "Nombre de followers Instagram de Cristiano Ronaldo", answer: 615, unit: "millions" },
        { question: "Nombre d'épisodes des Simpson (saison 35 incluse)", answer: 768, unit: "épisodes" },
        { question: "Nombre de Spotify streams pour 'Bad Bunny' en 2023", answer: 23, unit: "milliards" },
        { question: "Nombre de pays où McDonald's est implanté", answer: 119, unit: "pays" },
        { question: "Nombre d'utilisateurs actifs TikTok par mois", answer: 1500, unit: "millions" },
        { question: "Record du monde du marathon (hommes, en minutes)", answer: 120, unit: "min" },
        { question: "Prix moyen d'une Ferrari neuve", answer: 250000, unit: "€" },
        { question: "Nombre de victoires de Roger Federer en Grand Chelem", answer: 20, unit: "titres" },
        { question: "Année où Bitcoin a atteint son record absolu (en USD)", answer: 2021, unit: "" },
        { question: "Durée d'une saison NBA régulière", answer: 82, unit: "matchs" },

        // Insolite & fun facts
        { question: "Nombre de grains de sable dans un sac de plage de 25kg (environ)", answer: 5, unit: "millions" },
        { question: "Vitesse moyenne d'une tortue géante des Galapagos", answer: 270, unit: "m/h" },
        { question: "Espérance de vie d'une libellule adulte", answer: 30, unit: "jours" },
        { question: "Nombre de bactéries sur un smartphone moyen", answer: 17000, unit: "/cm²" },
        { question: "Poids d'une langue de baleine bleue", answer: 3, unit: "tonnes" },
        { question: "Nombre de battements d'ailes d'un colibri par seconde", answer: 80, unit: "battements" },
        { question: "Durée du plus long hoquet enregistré", answer: 68, unit: "années" },
        { question: "Quantité de chocolat consommée par Suisse par an", answer: 11, unit: "kg" },
        { question: "Nombre de globules rouges produits par seconde", answer: 2, unit: "millions" },
        { question: "Nombre de saveurs distinctes que peut percevoir la langue", answer: 5, unit: "saveurs" },

        // Records & superlatifs
        { question: "Plus grosse pizza jamais cuisinée (diamètre)", answer: 40, unit: "m" },
        { question: "Vitesse d'un coup de tennis pro (service max)", answer: 263, unit: "km/h" },
        { question: "Plus grosse pépite d'or jamais trouvée (en kg)", answer: 78, unit: "kg" },
        { question: "Plus longue série Netflix par nombre de minutes (Friends)", answer: 5160, unit: "min" },
        { question: "Plus haute température jamais enregistrée sur Terre", answer: 56, unit: "°C" },
        { question: "Plus petite distance entre 2 capitales européennes (Rome-Vatican)", answer: 2, unit: "km" },
        { question: "Plus vieux arbre vivant connu (en années)", answer: 5400, unit: "ans" },
        { question: "Plus longue chaîne YouTube par durée totale uploadée", answer: 6000, unit: "heures" },
        { question: "Plus gros billet jamais imprimé (Zimbabwe, en milliards $)", answer: 100, unit: "milliards" },
        { question: "Vitesse de pointe d'un éléphant qui charge", answer: 40, unit: "km/h" }
    ]
};
