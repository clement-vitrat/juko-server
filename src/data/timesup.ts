/* ==================================================
   TIME'S UP - Fais deviner un mot en 30 secondes
   ==================================================
   Le joueur actif a le téléphone et doit faire deviner le mot affiché
   aux autres joueurs en parlant (sans dire le mot, ni de mots de la même famille).

   Format : [mot] - simple liste de mots à faire deviner.
   - easy   : mots du quotidien
   - medium : actions, métiers, célébrités
   - hard   : concepts abstraits, expressions
*/

import type { LocalizedSet } from './localized';

type TimesUpData = { easy: string[]; medium: string[]; hard: string[] };

export const TIMESUP_WORDS: LocalizedSet<TimesUpData> = {
    fr: {
        easy: [
            // Quotidien & objets
            "Téléphone", "Chaussure", "Pizza", "Voiture", "Banane",
            "Lunettes", "Ordinateur", "Brosse à dents", "Parapluie", "Casque audio",
            "Clé", "Vélo", "Ascenseur", "Frigo", "Couette",
            "Réveil", "Pull", "Lampe", "Stylo", "Fenêtre",
            "Sac à dos", "Chargeur", "Aspirateur", "Bouteille d'eau", "Sandwich",
            "Bougie", "Cadeau", "Miroir", "Doudou", "Casserole",
            "Sèche-cheveux", "Trottoir", "Tapis de course", "Balai", "Console de jeu",
            // Animaux
            "Chat", "Chien", "Lion", "Pingouin", "Girafe",
            "Éléphant", "Tigre", "Loup", "Crocodile", "Poulpe",
            "Singe", "Kangourou", "Panda", "Ours", "Renard",
            "Hibou", "Tortue", "Hérisson", "Lapin", "Cheval",
            // Nourriture
            "Croissant", "Sushi", "Burger", "Salade", "Glace",
            "Chocolat", "Fromage", "Soupe", "Crêpe", "Pain perdu",
            "Macaron", "Pop-corn", "Spaghetti", "Donut", "Kebab",
            // Lieux
            "Hôpital", "École", "Plage", "Montagne", "Aéroport",
            "Cinéma", "Supermarché", "Bibliothèque", "Salle de sport", "Parc d'attraction",
            "Restaurant", "Stade", "Maison hantée", "Boulangerie", "Coiffeur",
            // Verbes simples
            "Dormir", "Courir", "Manger", "Pleurer", "Rire",
            "Embrasser", "Danser", "Chanter", "Nager", "Voler",
            "Sauter", "Crier", "Bailler", "Éternuer", "Applaudir"
        ],
        medium: [
            // Personnages / métiers / célébrités
            "Astronaute", "Magicien", "Plombier", "Pirate", "Chef étoilé",
            "Dentiste", "Détective", "Animateur télé", "Chanteur d'opéra", "Footballeur pro",
            "DJ", "Influenceur", "Hacker", "Sommelier", "Politicien",
            "Boxeur", "Mime", "Tatoueur", "Chasseur de tête", "Vétérinaire",
            "Père Noël", "Sorcière", "Roi", "Reine d'Angleterre", "Bouddha",
            "Tony Stark", "Harry Potter", "Mickey Mouse", "Spiderman", "James Bond",
            // Actions cool
            "Faire du yoga", "Faire la grimace", "Faire semblant de dormir", "Imiter un robot", "Faire le poirier",
            "Mimer un télétravail", "Faire des pompes", "Imiter Jul", "Faire un dab", "Jouer aux échecs",
            "Conduire une moto", "Allumer un BBQ", "Bricoler", "Repasser des vêtements", "Faire un selfie",
            "Tenir un parapluie", "Manger des spaghettis", "Sauter à la corde", "Boxer un punching-bag", "Skier",
            // Sports & loisirs
            "Bowling", "Karaté", "Pétanque", "Mini-golf", "Pêche à la mouche",
            "Course de char", "Saut à l'élastique", "Plongée sous-marine", "Acrobatie", "Escalade",
            // Évènements
            "Mariage", "Examen oral", "Concert de rock", "Conférence ennuyeuse", "Soirée pyjama",
            "Réunion zoom catastrophe", "Match de foot", "Marathon", "Festival de musique", "Voyage en Inde",
            // Émotions/situations
            "Tomber amoureux", "Avoir le hoquet", "Être ivre", "Avoir froid", "Avoir un fou rire",
            "Être perdu en forêt", "Être attaqué par un moustique", "Être pris en photo par surprise",
            "Se faire larguer", "Recevoir un cadeau qu'on déteste",
            // === Ajouts ===
            "Jardinier", "Bibliothécaire", "Yogi", "Steward", "Mécanicien",
            "Patineur artistique", "Capitaine de pirate", "Pilote de course", "Sumo", "Aviatrice",
            "Faire le tango", "Plier des origamis", "Faire la cuisine sans regarder", "Lancer un disque",
            "Imiter Beyoncé", "Imiter Eminem", "Faire un Tiktok ridicule", "Présenter la météo",
            "Pleurer devant un film", "Survivre dans la jungle", "Caster un sort de magie", "Crier à l'aide",
            "Cuisiner sans recette", "Diriger un orchestre", "Conduire une bétaillère"
        ],
        hard: [
            // Concepts abstraits
            "Procrastination", "Démocratie", "Bonheur", "Jalousie", "Karma",
            "Bureaucratie", "Capitalisme", "Inflation", "Solitude", "Intuition",
            "Patience", "Nostalgie", "Liberté", "Mensonge", "Subconscient",
            "Conscience", "Rationalité", "Empathie", "Sérendipité", "Sacrifice",
            "Manipulation", "Hypocrisie", "Mépris", "Indulgence", "Sagesse",
            // Expressions imagées
            "Avoir un poil dans la main", "Tomber dans les pommes", "Avoir le cafard", "Être au taquet", "Avoir le coup de foudre",
            "Crier au loup", "Mettre les pieds dans le plat", "Avoir un coup de pompe", "Sauter du coq à l'âne", "Filer à l'anglaise",
            "Tirer la couverture à soi", "Donner sa langue au chat", "Casser sa pipe", "Dormir sur ses deux oreilles", "Manger les pissenlits par la racine",
            // Phénomènes / sciences / culture
            "Effet papillon", "Trou noir", "Réalité virtuelle", "Intelligence artificielle", "Trou de la couche d'ozone",
            "Réchauffement climatique", "Big Bang", "Théorie de la relativité", "Algorithme", "Métavers",
            "Cryptomonnaie", "Inflation cosmique", "Multivers", "Photosynthèse", "Évolution",
            // Œuvres / inventions / oeuvres d'art
            "La Joconde", "Le code Da Vinci", "Inception", "Le Seigneur des Anneaux", "Game of Thrones",
            "1984 d'Orwell", "L'Étranger de Camus", "Le Petit Prince", "Les Misérables", "Romeo et Juliette",
            // Concepts modernes
            "Burnout", "FOMO", "Cancel culture", "Slow life", "Greenwashing",
            "Networking", "Self-care", "Influence marketing", "Quiet quitting", "Meta-conversation",
            // Phénomènes sociaux
            "Effet placebo", "Syndrome de l'imposteur", "Effet boule de neige", "Loi de Murphy", "Paradoxe du choix",
            // === Ajouts ===
            "Procrastination active", "Sécurité psychologique", "Capital social", "Charisme",
            "Synchronicité", "Sympathie ironique", "Détermination silencieuse", "Anxiété sociale",
            "Influence positive", "Empathie cognitive", "Pensée latérale", "Crise existentielle",
            "Acceptation de soi", "Liberté de pensée", "Effet Mandela", "Boîte de Pandore",
            "Quart d'heure de gloire", "Romantisme absolu", "Course contre la montre",
            "Crise de la quarantaine", "Innovation disruptive", "Slow living", "Microgestion"
        ]
    },

    en: {
        easy: [
            // Daily life & objects
            "Phone", "Shoe", "Pizza", "Car", "Banana",
            "Glasses", "Computer", "Toothbrush", "Umbrella", "Headphones",
            "Key", "Bike", "Elevator", "Fridge", "Duvet",
            "Alarm clock", "Sweater", "Lamp", "Pen", "Window",
            "Backpack", "Charger", "Vacuum cleaner", "Water bottle", "Sandwich",
            "Candle", "Gift", "Mirror", "Teddy bear", "Cooking pot",
            "Hair dryer", "Sidewalk", "Treadmill", "Broom", "Game console",
            // Animals
            "Cat", "Dog", "Lion", "Penguin", "Giraffe",
            "Elephant", "Tiger", "Wolf", "Crocodile", "Octopus",
            "Monkey", "Kangaroo", "Panda", "Bear", "Fox",
            "Owl", "Turtle", "Hedgehog", "Rabbit", "Horse",
            // Food
            "Croissant", "Sushi", "Burger", "Salad", "Ice cream",
            "Chocolate", "Cheese", "Soup", "Pancake", "French toast",
            "Macaron", "Popcorn", "Spaghetti", "Donut", "Kebab",
            // Places
            "Hospital", "School", "Beach", "Mountain", "Airport",
            "Cinema", "Supermarket", "Library", "Gym", "Amusement park",
            "Restaurant", "Stadium", "Haunted house", "Bakery", "Hair salon",
            // Simple verbs
            "Sleep", "Run", "Eat", "Cry", "Laugh",
            "Kiss", "Dance", "Sing", "Swim", "Fly",
            "Jump", "Scream", "Yawn", "Sneeze", "Clap"
        ],
        medium: [
            // Characters / jobs / celebrities
            "Astronaut", "Magician", "Plumber", "Pirate", "Star chef",
            "Dentist", "Detective", "TV host", "Opera singer", "Pro footballer",
            "DJ", "Influencer", "Hacker", "Sommelier", "Politician",
            "Boxer", "Mime", "Tattoo artist", "Headhunter", "Veterinarian",
            "Santa Claus", "Witch", "King", "Queen of England", "Buddha",
            "Tony Stark", "Harry Potter", "Mickey Mouse", "Spiderman", "James Bond",
            // Cool actions
            "Doing yoga", "Making a funny face", "Pretending to sleep", "Imitating a robot", "Doing a handstand",
            "Miming working from home", "Doing push-ups", "Imitating Drake", "Doing a dab", "Playing chess",
            "Riding a motorcycle", "Lighting a BBQ", "Doing DIY", "Ironing clothes", "Taking a selfie",
            "Holding an umbrella", "Eating spaghetti", "Jumping rope", "Boxing a punching bag", "Skiing",
            // Sports & hobbies
            "Bowling", "Karate", "Lawn bowling", "Mini-golf", "Fly fishing",
            "Chariot race", "Bungee jumping", "Scuba diving", "Acrobatics", "Climbing",
            // Events
            "Wedding", "Oral exam", "Rock concert", "Boring conference", "Pajama party",
            "Disastrous Zoom meeting", "Football match", "Marathon", "Music festival", "Trip to India",
            // Emotions/situations
            "Falling in love", "Having hiccups", "Being drunk", "Being cold", "Having a laughing fit",
            "Being lost in the forest", "Being attacked by a mosquito", "Being photographed by surprise",
            "Getting dumped", "Receiving a gift you hate",
            // === Additions ===
            "Gardener", "Librarian", "Yogi", "Flight attendant", "Mechanic",
            "Figure skater", "Pirate captain", "Race driver", "Sumo wrestler", "Female pilot",
            "Dancing the tango", "Folding origami", "Cooking without looking", "Throwing a discus",
            "Imitating Beyoncé", "Imitating Eminem", "Making a ridiculous TikTok", "Presenting the weather",
            "Crying at a movie", "Surviving in the jungle", "Casting a magic spell", "Screaming for help",
            "Cooking without a recipe", "Conducting an orchestra", "Driving a cattle truck"
        ],
        hard: [
            // Abstract concepts
            "Procrastination", "Democracy", "Happiness", "Jealousy", "Karma",
            "Bureaucracy", "Capitalism", "Inflation", "Loneliness", "Intuition",
            "Patience", "Nostalgia", "Freedom", "Lie", "Subconscious",
            "Consciousness", "Rationality", "Empathy", "Serendipity", "Sacrifice",
            "Manipulation", "Hypocrisy", "Contempt", "Indulgence", "Wisdom",
            // Idioms
            "Being lazy", "Fainting", "Feeling down", "Being on edge", "Love at first sight",
            "Crying wolf", "Putting your foot in it", "Hitting the wall", "Jumping from topic to topic", "Slipping away unnoticed",
            "Hogging the credit", "Giving up on a riddle", "Kicking the bucket", "Sleeping like a baby", "Pushing daisies",
            // Phenomena / science / culture
            "Butterfly effect", "Black hole", "Virtual reality", "Artificial intelligence", "Ozone layer hole",
            "Global warming", "Big Bang", "Theory of relativity", "Algorithm", "Metaverse",
            "Cryptocurrency", "Cosmic inflation", "Multiverse", "Photosynthesis", "Evolution",
            // Works / inventions / art
            "Mona Lisa", "The Da Vinci Code", "Inception", "Lord of the Rings", "Game of Thrones",
            "Orwell's 1984", "The Stranger by Camus", "The Little Prince", "Les Misérables", "Romeo and Juliet",
            // Modern concepts
            "Burnout", "FOMO", "Cancel culture", "Slow life", "Greenwashing",
            "Networking", "Self-care", "Influencer marketing", "Quiet quitting", "Meta-conversation",
            // Social phenomena
            "Placebo effect", "Imposter syndrome", "Snowball effect", "Murphy's law", "Paradox of choice",
            // === Additions ===
            "Active procrastination", "Psychological safety", "Social capital", "Charisma",
            "Synchronicity", "Ironic sympathy", "Silent determination", "Social anxiety",
            "Positive influence", "Cognitive empathy", "Lateral thinking", "Existential crisis",
            "Self-acceptance", "Freedom of thought", "Mandela effect", "Pandora's box",
            "Fifteen minutes of fame", "Absolute romanticism", "Race against the clock",
            "Midlife crisis", "Disruptive innovation", "Slow living", "Micromanagement"
        ]
    },

    es: {
        easy: [
            // Cotidiano y objetos
            "Teléfono", "Zapato", "Pizza", "Coche", "Plátano",
            "Gafas", "Ordenador", "Cepillo de dientes", "Paraguas", "Auriculares",
            "Llave", "Bicicleta", "Ascensor", "Nevera", "Edredón",
            "Despertador", "Jersey", "Lámpara", "Bolígrafo", "Ventana",
            "Mochila", "Cargador", "Aspiradora", "Botella de agua", "Bocadillo",
            "Vela", "Regalo", "Espejo", "Peluche", "Olla",
            "Secador de pelo", "Acera", "Cinta de correr", "Escoba", "Consola de videojuegos",
            // Animales
            "Gato", "Perro", "León", "Pingüino", "Jirafa",
            "Elefante", "Tigre", "Lobo", "Cocodrilo", "Pulpo",
            "Mono", "Canguro", "Panda", "Oso", "Zorro",
            "Búho", "Tortuga", "Erizo", "Conejo", "Caballo",
            // Comida
            "Croissant", "Sushi", "Hamburguesa", "Ensalada", "Helado",
            "Chocolate", "Queso", "Sopa", "Crep", "Torrija",
            "Macaron", "Palomitas", "Espaguetis", "Donut", "Kebab",
            // Lugares
            "Hospital", "Escuela", "Playa", "Montaña", "Aeropuerto",
            "Cine", "Supermercado", "Biblioteca", "Gimnasio", "Parque de atracciones",
            "Restaurante", "Estadio", "Casa encantada", "Panadería", "Peluquería",
            // Verbos simples
            "Dormir", "Correr", "Comer", "Llorar", "Reír",
            "Besar", "Bailar", "Cantar", "Nadar", "Volar",
            "Saltar", "Gritar", "Bostezar", "Estornudar", "Aplaudir"
        ],
        medium: [
            // Personajes / oficios / famosos
            "Astronauta", "Mago", "Fontanero", "Pirata", "Chef con estrella",
            "Dentista", "Detective", "Presentador de TV", "Cantante de ópera", "Futbolista profesional",
            "DJ", "Influencer", "Hacker", "Sumiller", "Político",
            "Boxeador", "Mimo", "Tatuador", "Cazatalentos", "Veterinario",
            "Papá Noel", "Bruja", "Rey", "Reina de Inglaterra", "Buda",
            "Tony Stark", "Harry Potter", "Mickey Mouse", "Spiderman", "James Bond",
            // Acciones chulas
            "Hacer yoga", "Hacer una mueca", "Fingir dormir", "Imitar un robot", "Hacer el pino",
            "Mimar el teletrabajo", "Hacer flexiones", "Imitar a Bad Bunny", "Hacer un dab", "Jugar al ajedrez",
            "Conducir una moto", "Encender una barbacoa", "Hacer bricolaje", "Planchar ropa", "Hacerse un selfie",
            "Sostener un paraguas", "Comer espaguetis", "Saltar a la comba", "Boxear con un saco", "Esquiar",
            // Deportes y ocio
            "Bolos", "Karate", "Petanca", "Minigolf", "Pesca con mosca",
            "Carrera de carros", "Puenting", "Buceo", "Acrobacia", "Escalada",
            // Eventos
            "Boda", "Examen oral", "Concierto de rock", "Conferencia aburrida", "Fiesta de pijamas",
            "Reunión de Zoom desastrosa", "Partido de fútbol", "Maratón", "Festival de música", "Viaje a la India",
            // Emociones/situaciones
            "Enamorarse", "Tener hipo", "Estar borracho", "Tener frío", "Tener un ataque de risa",
            "Estar perdido en el bosque", "Ser atacado por un mosquito", "Ser fotografiado por sorpresa",
            "Que te dejen", "Recibir un regalo que odias",
            // === Añadidos ===
            "Jardinero", "Bibliotecario", "Yogui", "Auxiliar de vuelo", "Mecánico",
            "Patinador artístico", "Capitán pirata", "Piloto de carreras", "Luchador de sumo", "Aviadora",
            "Bailar tango", "Hacer origami", "Cocinar sin mirar", "Lanzar un disco",
            "Imitar a Beyoncé", "Imitar a Eminem", "Hacer un TikTok ridículo", "Presentar el tiempo",
            "Llorar viendo una película", "Sobrevivir en la jungla", "Lanzar un hechizo", "Gritar pidiendo ayuda",
            "Cocinar sin receta", "Dirigir una orquesta", "Conducir un camión de ganado"
        ],
        hard: [
            // Conceptos abstractos
            "Procrastinación", "Democracia", "Felicidad", "Celos", "Karma",
            "Burocracia", "Capitalismo", "Inflación", "Soledad", "Intuición",
            "Paciencia", "Nostalgia", "Libertad", "Mentira", "Subconsciente",
            "Conciencia", "Racionalidad", "Empatía", "Serendipia", "Sacrificio",
            "Manipulación", "Hipocresía", "Desprecio", "Indulgencia", "Sabiduría",
            // Expresiones
            "Ser un vago", "Desmayarse", "Estar de bajón", "Estar a tope", "Flechazo",
            "Llorar al lobo", "Meter la pata", "Quedarse sin pilas", "Saltar de tema en tema", "Despedirse a la francesa",
            "Llevarse el mérito", "Rendirse en una adivinanza", "Estirar la pata", "Dormir a pierna suelta", "Criar malvas",
            // Fenómenos / ciencia / cultura
            "Efecto mariposa", "Agujero negro", "Realidad virtual", "Inteligencia artificial", "Agujero de la capa de ozono",
            "Calentamiento global", "Big Bang", "Teoría de la relatividad", "Algoritmo", "Metaverso",
            "Criptomoneda", "Inflación cósmica", "Multiverso", "Fotosíntesis", "Evolución",
            // Obras / invenciones / arte
            "La Gioconda", "El código Da Vinci", "Origen", "El Señor de los Anillos", "Juego de Tronos",
            "1984 de Orwell", "El Extranjero de Camus", "El Principito", "Los Miserables", "Romeo y Julieta",
            // Conceptos modernos
            "Burnout", "FOMO", "Cultura de la cancelación", "Slow life", "Greenwashing",
            "Networking", "Autocuidado", "Marketing de influencia", "Renuncia silenciosa", "Metaconversación",
            // Fenómenos sociales
            "Efecto placebo", "Síndrome del impostor", "Efecto bola de nieve", "Ley de Murphy", "Paradoja de la elección",
            // === Añadidos ===
            "Procrastinación activa", "Seguridad psicológica", "Capital social", "Carisma",
            "Sincronicidad", "Simpatía irónica", "Determinación silenciosa", "Ansiedad social",
            "Influencia positiva", "Empatía cognitiva", "Pensamiento lateral", "Crisis existencial",
            "Aceptación de uno mismo", "Libertad de pensamiento", "Efecto Mandela", "Caja de Pandora",
            "Cuarto de hora de fama", "Romanticismo absoluto", "Carrera contrarreloj",
            "Crisis de los cuarenta", "Innovación disruptiva", "Slow living", "Microgestión"
        ]
    },

    de: {
        easy: [
            // Alltag & Gegenstände
            "Telefon", "Schuh", "Pizza", "Auto", "Banane",
            "Brille", "Computer", "Zahnbürste", "Regenschirm", "Kopfhörer",
            "Schlüssel", "Fahrrad", "Aufzug", "Kühlschrank", "Bettdecke",
            "Wecker", "Pullover", "Lampe", "Stift", "Fenster",
            "Rucksack", "Ladegerät", "Staubsauger", "Wasserflasche", "Sandwich",
            "Kerze", "Geschenk", "Spiegel", "Kuscheltier", "Kochtopf",
            "Föhn", "Bürgersteig", "Laufband", "Besen", "Spielkonsole",
            // Tiere
            "Katze", "Hund", "Löwe", "Pinguin", "Giraffe",
            "Elefant", "Tiger", "Wolf", "Krokodil", "Tintenfisch",
            "Affe", "Känguru", "Panda", "Bär", "Fuchs",
            "Eule", "Schildkröte", "Igel", "Hase", "Pferd",
            // Essen
            "Croissant", "Sushi", "Burger", "Salat", "Eis",
            "Schokolade", "Käse", "Suppe", "Pfannkuchen", "Arme Ritter",
            "Macaron", "Popcorn", "Spaghetti", "Donut", "Döner",
            // Orte
            "Krankenhaus", "Schule", "Strand", "Berg", "Flughafen",
            "Kino", "Supermarkt", "Bibliothek", "Fitnessstudio", "Vergnügungspark",
            "Restaurant", "Stadion", "Geisterhaus", "Bäckerei", "Friseur",
            // Einfache Verben
            "Schlafen", "Rennen", "Essen", "Weinen", "Lachen",
            "Küssen", "Tanzen", "Singen", "Schwimmen", "Fliegen",
            "Springen", "Schreien", "Gähnen", "Niesen", "Klatschen"
        ],
        medium: [
            // Charaktere / Berufe / Promis
            "Astronaut", "Zauberer", "Klempner", "Pirat", "Sternekoch",
            "Zahnarzt", "Detektiv", "Fernsehmoderator", "Opernsänger", "Profifußballer",
            "DJ", "Influencer", "Hacker", "Sommelier", "Politiker",
            "Boxer", "Pantomime", "Tätowierer", "Headhunter", "Tierarzt",
            "Weihnachtsmann", "Hexe", "König", "Königin von England", "Buddha",
            "Tony Stark", "Harry Potter", "Mickey Mouse", "Spiderman", "James Bond",
            // Coole Aktionen
            "Yoga machen", "Eine Grimasse schneiden", "Schlafen vortäuschen", "Einen Roboter imitieren", "Einen Handstand machen",
            "Homeoffice nachahmen", "Liegestütze machen", "Helene Fischer imitieren", "Einen Dab machen", "Schach spielen",
            "Motorrad fahren", "Grill anzünden", "Heimwerken", "Wäsche bügeln", "Ein Selfie machen",
            "Einen Regenschirm halten", "Spaghetti essen", "Seilspringen", "Boxsack schlagen", "Skifahren",
            // Sport & Hobbys
            "Bowling", "Karate", "Boule", "Minigolf", "Fliegenfischen",
            "Wagenrennen", "Bungee-Jumping", "Tauchen", "Akrobatik", "Klettern",
            // Ereignisse
            "Hochzeit", "Mündliche Prüfung", "Rockkonzert", "Langweiliger Vortrag", "Pyjamaparty",
            "Katastrophales Zoom-Meeting", "Fußballspiel", "Marathon", "Musikfestival", "Indien-Reise",
            // Emotionen/Situationen
            "Sich verlieben", "Schluckauf haben", "Betrunken sein", "Frieren", "Einen Lachanfall haben",
            "Im Wald verirrt sein", "Von einer Mücke angegriffen werden", "Überraschend fotografiert werden",
            "Abserviert werden", "Ein verhasstes Geschenk bekommen",
            // === Ergänzungen ===
            "Gärtner", "Bibliothekar", "Yogi", "Flugbegleiter", "Mechaniker",
            "Eiskunstläufer", "Piratenkapitän", "Rennfahrer", "Sumo-Ringer", "Pilotin",
            "Tango tanzen", "Origami falten", "Kochen ohne hinzusehen", "Diskuswerfen",
            "Beyoncé imitieren", "Eminem imitieren", "Lächerliches TikTok machen", "Wetter präsentieren",
            "Beim Film weinen", "Im Dschungel überleben", "Einen Zauber wirken", "Um Hilfe schreien",
            "Ohne Rezept kochen", "Ein Orchester dirigieren", "Einen Viehtransporter fahren"
        ],
        hard: [
            // Abstrakte Konzepte
            "Prokrastination", "Demokratie", "Glück", "Eifersucht", "Karma",
            "Bürokratie", "Kapitalismus", "Inflation", "Einsamkeit", "Intuition",
            "Geduld", "Nostalgie", "Freiheit", "Lüge", "Unterbewusstsein",
            "Bewusstsein", "Rationalität", "Empathie", "Serendipität", "Opfer",
            "Manipulation", "Heuchelei", "Verachtung", "Nachsicht", "Weisheit",
            // Redewendungen
            "Faul sein", "Ohnmächtig werden", "Niedergeschlagen sein", "Hochmotiviert sein", "Liebe auf den ersten Blick",
            "Falschen Alarm schlagen", "Ins Fettnäpfchen treten", "Einen Durchhänger haben", "Vom Hundertsten ins Tausendste kommen", "Sich auf französisch verabschieden",
            "Die Lorbeeren einheimsen", "Aufgeben bei einem Rätsel", "Ins Gras beißen", "Den Schlaf des Gerechten schlafen", "Die Radieschen von unten ansehen",
            // Phänomene / Wissenschaft / Kultur
            "Schmetterlingseffekt", "Schwarzes Loch", "Virtuelle Realität", "Künstliche Intelligenz", "Ozonloch",
            "Klimaerwärmung", "Urknall", "Relativitätstheorie", "Algorithmus", "Metaversum",
            "Kryptowährung", "Kosmische Inflation", "Multiversum", "Photosynthese", "Evolution",
            // Werke / Erfindungen / Kunst
            "Mona Lisa", "Der Da Vinci Code", "Inception", "Der Herr der Ringe", "Game of Thrones",
            "Orwells 1984", "Der Fremde von Camus", "Der kleine Prinz", "Les Misérables", "Romeo und Julia",
            // Moderne Konzepte
            "Burnout", "FOMO", "Cancel Culture", "Slow Life", "Greenwashing",
            "Networking", "Self-Care", "Influencer-Marketing", "Quiet Quitting", "Meta-Konversation",
            // Soziale Phänomene
            "Placebo-Effekt", "Imposter-Syndrom", "Schneeballeffekt", "Murphys Gesetz", "Paradox der Wahl",
            // === Ergänzungen ===
            "Aktive Prokrastination", "Psychologische Sicherheit", "Sozialkapital", "Charisma",
            "Synchronizität", "Ironische Sympathie", "Stille Entschlossenheit", "Soziale Angst",
            "Positiver Einfluss", "Kognitive Empathie", "Laterales Denken", "Existenzkrise",
            "Selbstakzeptanz", "Gedankenfreiheit", "Mandela-Effekt", "Büchse der Pandora",
            "Fünfzehn Minuten Ruhm", "Absolute Romantik", "Wettlauf gegen die Zeit",
            "Midlife-Crisis", "Disruptive Innovation", "Slow Living", "Mikromanagement"
        ]
    },

    pt: {
        easy: [
            // Quotidiano e objetos
            "Telefone", "Sapato", "Pizza", "Carro", "Banana",
            "Óculos", "Computador", "Escova de dentes", "Guarda-chuva", "Auscultadores",
            "Chave", "Bicicleta", "Elevador", "Frigorífico", "Edredão",
            "Despertador", "Camisola", "Candeeiro", "Caneta", "Janela",
            "Mochila", "Carregador", "Aspirador", "Garrafa de água", "Sanduíche",
            "Vela", "Presente", "Espelho", "Boneco de peluche", "Panela",
            "Secador de cabelo", "Passeio", "Passadeira", "Vassoura", "Consola de jogos",
            // Animais
            "Gato", "Cão", "Leão", "Pinguim", "Girafa",
            "Elefante", "Tigre", "Lobo", "Crocodilo", "Polvo",
            "Macaco", "Canguru", "Panda", "Urso", "Raposa",
            "Coruja", "Tartaruga", "Ouriço", "Coelho", "Cavalo",
            // Comida
            "Croissant", "Sushi", "Hambúrguer", "Salada", "Gelado",
            "Chocolate", "Queijo", "Sopa", "Crepe", "Rabanada",
            "Macaron", "Pipocas", "Esparguete", "Donut", "Kebab",
            // Lugares
            "Hospital", "Escola", "Praia", "Montanha", "Aeroporto",
            "Cinema", "Supermercado", "Biblioteca", "Ginásio", "Parque de diversões",
            "Restaurante", "Estádio", "Casa assombrada", "Padaria", "Cabeleireiro",
            // Verbos simples
            "Dormir", "Correr", "Comer", "Chorar", "Rir",
            "Beijar", "Dançar", "Cantar", "Nadar", "Voar",
            "Saltar", "Gritar", "Bocejar", "Espirrar", "Aplaudir"
        ],
        medium: [
            // Personagens / profissões / celebridades
            "Astronauta", "Mágico", "Canalizador", "Pirata", "Chef com estrela",
            "Dentista", "Detetive", "Apresentador de TV", "Cantor de ópera", "Futebolista profissional",
            "DJ", "Influencer", "Hacker", "Sommelier", "Político",
            "Pugilista", "Mímico", "Tatuador", "Caçador de talentos", "Veterinário",
            "Pai Natal", "Bruxa", "Rei", "Rainha de Inglaterra", "Buda",
            "Tony Stark", "Harry Potter", "Mickey Mouse", "Spiderman", "James Bond",
            // Ações fixes
            "Fazer yoga", "Fazer caretas", "Fingir dormir", "Imitar um robô", "Fazer o pino",
            "Mimar o teletrabalho", "Fazer flexões", "Imitar Cristiano Ronaldo", "Fazer um dab", "Jogar xadrez",
            "Conduzir uma mota", "Acender um churrasco", "Fazer bricolage", "Passar roupa a ferro", "Tirar uma selfie",
            "Segurar um guarda-chuva", "Comer esparguete", "Saltar à corda", "Lutar com saco de boxe", "Esquiar",
            // Desportos e lazer
            "Bowling", "Karaté", "Petanca", "Mini-golfe", "Pesca à mosca",
            "Corrida de bigas", "Bungee jumping", "Mergulho", "Acrobacia", "Escalada",
            // Eventos
            "Casamento", "Exame oral", "Concerto de rock", "Conferência aborrecida", "Festa do pijama",
            "Reunião Zoom desastrosa", "Jogo de futebol", "Maratona", "Festival de música", "Viagem à Índia",
            // Emoções/situações
            "Apaixonar-se", "Ter soluços", "Estar bêbado", "Ter frio", "Ter um ataque de riso",
            "Estar perdido na floresta", "Ser atacado por um mosquito", "Ser fotografado de surpresa",
            "Ser largado", "Receber um presente que se detesta",
            // === Adições ===
            "Jardineiro", "Bibliotecário", "Iogue", "Comissário de bordo", "Mecânico",
            "Patinador artístico", "Capitão pirata", "Piloto de corridas", "Lutador de sumo", "Aviadora",
            "Dançar tango", "Fazer origami", "Cozinhar sem olhar", "Lançar um disco",
            "Imitar Beyoncé", "Imitar Eminem", "Fazer um TikTok ridículo", "Apresentar o tempo",
            "Chorar a ver um filme", "Sobreviver na selva", "Lançar um feitiço", "Gritar por ajuda",
            "Cozinhar sem receita", "Reger uma orquestra", "Conduzir um camião de gado"
        ],
        hard: [
            // Conceitos abstratos
            "Procrastinação", "Democracia", "Felicidade", "Ciúme", "Karma",
            "Burocracia", "Capitalismo", "Inflação", "Solidão", "Intuição",
            "Paciência", "Nostalgia", "Liberdade", "Mentira", "Subconsciente",
            "Consciência", "Racionalidade", "Empatia", "Serendipidade", "Sacrifício",
            "Manipulação", "Hipocrisia", "Desprezo", "Indulgência", "Sabedoria",
            // Expressões
            "Ser preguiçoso", "Desmaiar", "Estar em baixo", "Estar a mil", "Amor à primeira vista",
            "Gritar lobo", "Meter o pé na poça", "Ficar sem pilhas", "Saltar de assunto em assunto", "Sair à francesa",
            "Levar os louros", "Desistir de um enigma", "Esticar o pernil", "Dormir descansado", "Criar malvas",
            // Fenómenos / ciência / cultura
            "Efeito borboleta", "Buraco negro", "Realidade virtual", "Inteligência artificial", "Buraco da camada de ozono",
            "Aquecimento global", "Big Bang", "Teoria da relatividade", "Algoritmo", "Metaverso",
            "Criptomoeda", "Inflação cósmica", "Multiverso", "Fotossíntese", "Evolução",
            // Obras / invenções / arte
            "Mona Lisa", "O Código Da Vinci", "Inception", "O Senhor dos Anéis", "A Guerra dos Tronos",
            "1984 de Orwell", "O Estrangeiro de Camus", "O Principezinho", "Os Miseráveis", "Romeu e Julieta",
            // Conceitos modernos
            "Burnout", "FOMO", "Cultura do cancelamento", "Slow life", "Greenwashing",
            "Networking", "Autocuidado", "Marketing de influência", "Demissão silenciosa", "Metaconversa",
            // Fenómenos sociais
            "Efeito placebo", "Síndrome do impostor", "Efeito bola de neve", "Lei de Murphy", "Paradoxo da escolha",
            // === Adições ===
            "Procrastinação ativa", "Segurança psicológica", "Capital social", "Carisma",
            "Sincronicidade", "Simpatia irónica", "Determinação silenciosa", "Ansiedade social",
            "Influência positiva", "Empatia cognitiva", "Pensamento lateral", "Crise existencial",
            "Aceitação de si próprio", "Liberdade de pensamento", "Efeito Mandela", "Caixa de Pandora",
            "Quarto de hora de fama", "Romantismo absoluto", "Corrida contra o tempo",
            "Crise dos quarenta", "Inovação disruptiva", "Slow living", "Microgestão"
        ]
    },

    it: {
        easy: [
            // Quotidiano e oggetti
            "Telefono", "Scarpa", "Pizza", "Macchina", "Banana",
            "Occhiali", "Computer", "Spazzolino", "Ombrello", "Cuffie",
            "Chiave", "Bicicletta", "Ascensore", "Frigorifero", "Piumone",
            "Sveglia", "Maglione", "Lampada", "Penna", "Finestra",
            "Zaino", "Caricabatterie", "Aspirapolvere", "Bottiglia d'acqua", "Panino",
            "Candela", "Regalo", "Specchio", "Peluche", "Pentola",
            "Asciugacapelli", "Marciapiede", "Tapis roulant", "Scopa", "Console di gioco",
            // Animali
            "Gatto", "Cane", "Leone", "Pinguino", "Giraffa",
            "Elefante", "Tigre", "Lupo", "Coccodrillo", "Polpo",
            "Scimmia", "Canguro", "Panda", "Orso", "Volpe",
            "Gufo", "Tartaruga", "Riccio", "Coniglio", "Cavallo",
            // Cibo
            "Cornetto", "Sushi", "Hamburger", "Insalata", "Gelato",
            "Cioccolato", "Formaggio", "Zuppa", "Crêpe", "Pane perduto",
            "Macaron", "Popcorn", "Spaghetti", "Ciambella", "Kebab",
            // Luoghi
            "Ospedale", "Scuola", "Spiaggia", "Montagna", "Aeroporto",
            "Cinema", "Supermercato", "Biblioteca", "Palestra", "Parco divertimenti",
            "Ristorante", "Stadio", "Casa stregata", "Panetteria", "Parrucchiere",
            // Verbi semplici
            "Dormire", "Correre", "Mangiare", "Piangere", "Ridere",
            "Baciare", "Ballare", "Cantare", "Nuotare", "Volare",
            "Saltare", "Urlare", "Sbadigliare", "Starnutire", "Applaudire"
        ],
        medium: [
            // Personaggi / mestieri / celebrità
            "Astronauta", "Mago", "Idraulico", "Pirata", "Chef stellato",
            "Dentista", "Detective", "Conduttore TV", "Cantante d'opera", "Calciatore professionista",
            "DJ", "Influencer", "Hacker", "Sommelier", "Politico",
            "Pugile", "Mimo", "Tatuatore", "Cacciatore di teste", "Veterinario",
            "Babbo Natale", "Strega", "Re", "Regina d'Inghilterra", "Buddha",
            "Tony Stark", "Harry Potter", "Mickey Mouse", "Spiderman", "James Bond",
            // Azioni cool
            "Fare yoga", "Fare una smorfia", "Fingere di dormire", "Imitare un robot", "Fare la verticale",
            "Mimare lo smart working", "Fare flessioni", "Imitare Vasco Rossi", "Fare un dab", "Giocare a scacchi",
            "Guidare una moto", "Accendere un barbecue", "Fare bricolage", "Stirare i vestiti", "Farsi un selfie",
            "Tenere un ombrello", "Mangiare spaghetti", "Saltare la corda", "Boxare un sacco", "Sciare",
            // Sport e tempo libero
            "Bowling", "Karate", "Bocce", "Minigolf", "Pesca a mosca",
            "Corsa con le bighe", "Bungee jumping", "Immersione subacquea", "Acrobazia", "Arrampicata",
            // Eventi
            "Matrimonio", "Esame orale", "Concerto rock", "Conferenza noiosa", "Festa in pigiama",
            "Riunione Zoom disastrosa", "Partita di calcio", "Maratona", "Festival musicale", "Viaggio in India",
            // Emozioni/situazioni
            "Innamorarsi", "Avere il singhiozzo", "Essere ubriaco", "Avere freddo", "Avere un attacco di risa",
            "Essere persi nel bosco", "Essere attaccati da una zanzara", "Essere fotografati di sorpresa",
            "Essere mollati", "Ricevere un regalo che si odia",
            // === Aggiunte ===
            "Giardiniere", "Bibliotecario", "Yogi", "Hostess", "Meccanico",
            "Pattinatore artistico", "Capitano pirata", "Pilota di corsa", "Lottatore di sumo", "Aviatrice",
            "Ballare il tango", "Piegare origami", "Cucinare senza guardare", "Lanciare il disco",
            "Imitare Beyoncé", "Imitare Eminem", "Fare un TikTok ridicolo", "Presentare il meteo",
            "Piangere davanti a un film", "Sopravvivere nella giungla", "Lanciare un incantesimo", "Urlare aiuto",
            "Cucinare senza ricetta", "Dirigere un'orchestra", "Guidare un camion bestiame"
        ],
        hard: [
            // Concetti astratti
            "Procrastinazione", "Democrazia", "Felicità", "Gelosia", "Karma",
            "Burocrazia", "Capitalismo", "Inflazione", "Solitudine", "Intuizione",
            "Pazienza", "Nostalgia", "Libertà", "Bugia", "Subconscio",
            "Coscienza", "Razionalità", "Empatia", "Serendipità", "Sacrificio",
            "Manipolazione", "Ipocrisia", "Disprezzo", "Indulgenza", "Saggezza",
            // Espressioni
            "Essere pigri", "Svenire", "Essere giù di morale", "Essere a mille", "Colpo di fulmine",
            "Gridare al lupo", "Fare una gaffe", "Avere un calo", "Saltare di palo in frasca", "Filarsela all'inglese",
            "Tirare l'acqua al proprio mulino", "Arrendersi a un indovinello", "Tirare le cuoia", "Dormire sonni tranquilli", "Mangiare le radici delle margherite",
            // Fenomeni / scienza / cultura
            "Effetto farfalla", "Buco nero", "Realtà virtuale", "Intelligenza artificiale", "Buco dell'ozono",
            "Riscaldamento globale", "Big Bang", "Teoria della relatività", "Algoritmo", "Metaverso",
            "Criptovaluta", "Inflazione cosmica", "Multiverso", "Fotosintesi", "Evoluzione",
            // Opere / invenzioni / arte
            "Monna Lisa", "Il Codice Da Vinci", "Inception", "Il Signore degli Anelli", "Il Trono di Spade",
            "1984 di Orwell", "Lo Straniero di Camus", "Il Piccolo Principe", "I Miserabili", "Romeo e Giulietta",
            // Concetti moderni
            "Burnout", "FOMO", "Cancel culture", "Slow life", "Greenwashing",
            "Networking", "Cura di sé", "Influencer marketing", "Quiet quitting", "Meta-conversazione",
            // Fenomeni sociali
            "Effetto placebo", "Sindrome dell'impostore", "Effetto valanga", "Legge di Murphy", "Paradosso della scelta",
            // === Aggiunte ===
            "Procrastinazione attiva", "Sicurezza psicologica", "Capitale sociale", "Carisma",
            "Sincronicità", "Simpatia ironica", "Determinazione silenziosa", "Ansia sociale",
            "Influenza positiva", "Empatia cognitiva", "Pensiero laterale", "Crisi esistenziale",
            "Accettazione di sé", "Libertà di pensiero", "Effetto Mandela", "Vaso di Pandora",
            "Quarto d'ora di gloria", "Romanticismo assoluto", "Corsa contro il tempo",
            "Crisi di mezza età", "Innovazione dirompente", "Slow living", "Microgestione"
        ]
    }
};
