/* ==================================================
   COCKTAIL FOU — Ingrédients pour cocktails délirants
   ==================================================
   Format : { classic: string[], wild: string[] }
   - classic : ingrédients normaux (vodka, citron, glace, menthe…)
   - wild    : ingrédients absurdes (vinaigre, jambon, dentifrice…)
   Le mode "FOLIE" mixe classic + wild pour garantir l'absurde.
*/

import type { LocalizedSet } from './localized';

export type CocktailFouData = { classic: string[]; wild: string[] };

export const COCKTAIL_DATA: LocalizedSet<CocktailFouData> = {
    fr: {
        classic: [
            "Vodka", "Rhum", "Tequila", "Gin", "Whisky", "Champagne",
            "Citron", "Citron vert", "Orange", "Ananas", "Fraise", "Framboise",
            "Menthe", "Basilic", "Gingembre", "Cannelle", "Vanille", "Sucre",
            "Miel", "Sirop d'érable", "Lait de coco", "Crème", "Glace pilée",
            "Eau gazeuse", "Tonic", "Cola", "Jus de pomme", "Jus de tomate",
            "Sirop de grenadine", "Curaçao bleu", "Sirop de menthe",
            "Pomme", "Banane", "Mangue", "Pastèque", "Pêche", "Concombre",
            "Café", "Chocolat", "Yaourt", "Lait"
        ],
        wild: [
            "Vinaigre balsamique", "Jambon cru", "Dentifrice", "Ketchup",
            "Moutarde forte", "Mayonnaise", "Cornichons", "Sardines à l'huile",
            "Lessive (juste l'odeur)", "Bave d'escargot", "Bière périmée",
            "Croquettes pour chat", "Sauce soja", "Wasabi", "Roquefort",
            "Œuf cru", "Sang de chorizo", "Eau de mer", "Eau de pluie",
            "Beurre de cacahuète", "Bonbon Haribo écrasé", "Eau de chaussette",
            "Sirop pour la toux", "Bonbon mentholé fondu", "Anchois",
            "Foie gras", "Algues séchées", "Café froid de la veille",
            "Chips broyées", "Nutella", "Pâté de campagne", "Choucroute",
            "Pickles aigres", "Bonbon Carambar fondu", "Tabasco", "Curry en poudre",
            "Cumin", "Bouillon de cube", "Eau de cuisson des pâtes", "Marmite (la pâte)"
        ]
    },
    en: {
        classic: [
            "Vodka", "Rum", "Tequila", "Gin", "Whisky", "Champagne",
            "Lemon", "Lime", "Orange", "Pineapple", "Strawberry", "Raspberry",
            "Mint", "Basil", "Ginger", "Cinnamon", "Vanilla", "Sugar",
            "Honey", "Maple syrup", "Coconut milk", "Cream", "Crushed ice",
            "Sparkling water", "Tonic", "Cola", "Apple juice", "Tomato juice",
            "Grenadine syrup", "Blue curaçao", "Mint syrup",
            "Apple", "Banana", "Mango", "Watermelon", "Peach", "Cucumber",
            "Coffee", "Chocolate", "Yogurt", "Milk"
        ],
        wild: [
            "Balsamic vinegar", "Cured ham", "Toothpaste", "Ketchup",
            "Strong mustard", "Mayonnaise", "Pickles", "Sardines in oil",
            "Laundry detergent (just the smell)", "Snail slime", "Expired beer",
            "Cat kibble", "Soy sauce", "Wasabi", "Blue cheese",
            "Raw egg", "Chorizo blood", "Seawater", "Rainwater",
            "Peanut butter", "Crushed Haribo candy", "Sock water",
            "Cough syrup", "Melted mint candy", "Anchovies",
            "Foie gras", "Dried seaweed", "Yesterday's cold coffee",
            "Crushed chips", "Nutella", "Country pâté", "Sauerkraut",
            "Sour pickles", "Melted Carambar", "Tabasco", "Curry powder",
            "Cumin", "Stock cube", "Pasta cooking water", "Marmite (the paste)"
        ]
    },
    es: {
        classic: [
            "Vodka", "Ron", "Tequila", "Ginebra", "Whisky", "Champán",
            "Limón", "Lima", "Naranja", "Piña", "Fresa", "Frambuesa",
            "Menta", "Albahaca", "Jengibre", "Canela", "Vainilla", "Azúcar",
            "Miel", "Sirope de arce", "Leche de coco", "Nata", "Hielo picado",
            "Agua con gas", "Tónica", "Cola", "Zumo de manzana", "Zumo de tomate",
            "Sirope de granadina", "Curaçao azul", "Sirope de menta",
            "Manzana", "Plátano", "Mango", "Sandía", "Melocotón", "Pepino",
            "Café", "Chocolate", "Yogur", "Leche"
        ],
        wild: [
            "Vinagre balsámico", "Jamón serrano", "Pasta de dientes", "Ketchup",
            "Mostaza fuerte", "Mayonesa", "Pepinillos", "Sardinas en aceite",
            "Detergente (solo el olor)", "Baba de caracol", "Cerveza caducada",
            "Pienso para gatos", "Salsa de soja", "Wasabi", "Queso azul",
            "Huevo crudo", "Sangre de chorizo", "Agua de mar", "Agua de lluvia",
            "Mantequilla de cacahuete", "Caramelo Haribo aplastado", "Agua de calcetín",
            "Jarabe para la tos", "Caramelo de menta derretido", "Anchoas",
            "Foie gras", "Algas secas", "Café frío de ayer",
            "Patatas fritas trituradas", "Nutella", "Paté de campaña", "Chucrut",
            "Pepinillos agrios", "Caramelo Carambar derretido", "Tabasco", "Curry en polvo",
            "Comino", "Cubo de caldo", "Agua de cocción de la pasta", "Marmite (la pasta)"
        ]
    },
    de: {
        classic: [
            "Wodka", "Rum", "Tequila", "Gin", "Whisky", "Champagner",
            "Zitrone", "Limette", "Orange", "Ananas", "Erdbeere", "Himbeere",
            "Minze", "Basilikum", "Ingwer", "Zimt", "Vanille", "Zucker",
            "Honig", "Ahornsirup", "Kokosmilch", "Sahne", "Crushed Ice",
            "Sprudelwasser", "Tonic", "Cola", "Apfelsaft", "Tomatensaft",
            "Grenadinensirup", "Blue Curaçao", "Minzsirup",
            "Apfel", "Banane", "Mango", "Wassermelone", "Pfirsich", "Gurke",
            "Kaffee", "Schokolade", "Joghurt", "Milch"
        ],
        wild: [
            "Balsamicoessig", "Roher Schinken", "Zahnpasta", "Ketchup",
            "Scharfer Senf", "Mayonnaise", "Cornichons", "Sardinen in Öl",
            "Waschmittel (nur der Geruch)", "Schneckenschleim", "Abgelaufenes Bier",
            "Katzenfutter", "Sojasoße", "Wasabi", "Blauschimmelkäse",
            "Rohes Ei", "Chorizo-Blut", "Meerwasser", "Regenwasser",
            "Erdnussbutter", "Zerquetschtes Haribo-Bonbon", "Sockenwasser",
            "Hustensaft", "Geschmolzenes Minzbonbon", "Anchovis",
            "Foie Gras", "Getrocknete Algen", "Kalter Kaffee von gestern",
            "Zerstoßene Chips", "Nutella", "Landpastete", "Sauerkraut",
            "Saure Gurken", "Geschmolzenes Carambar", "Tabasco", "Currypulver",
            "Kreuzkümmel", "Brühwürfel", "Nudelkochwasser", "Marmite (die Paste)"
        ]
    },
    pt: {
        classic: [
            "Vodka", "Rum", "Tequila", "Gin", "Whisky", "Champanhe",
            "Limão", "Lima", "Laranja", "Ananás", "Morango", "Framboesa",
            "Menta", "Manjericão", "Gengibre", "Canela", "Baunilha", "Açúcar",
            "Mel", "Xarope de bordo", "Leite de coco", "Natas", "Gelo picado",
            "Água com gás", "Tónica", "Cola", "Sumo de maçã", "Sumo de tomate",
            "Xarope de groselha", "Curaçau azul", "Xarope de menta",
            "Maçã", "Banana", "Manga", "Melancia", "Pêssego", "Pepino",
            "Café", "Chocolate", "Iogurte", "Leite"
        ],
        wild: [
            "Vinagre balsâmico", "Presunto cru", "Pasta de dentes", "Ketchup",
            "Mostarda forte", "Maionese", "Picles", "Sardinhas em óleo",
            "Detergente (só o cheiro)", "Baba de caracol", "Cerveja fora do prazo",
            "Ração para gato", "Molho de soja", "Wasabi", "Queijo azul",
            "Ovo cru", "Sangue de chouriço", "Água do mar", "Água da chuva",
            "Manteiga de amendoim", "Rebuçado Haribo esmagado", "Água de meia",
            "Xarope para a tosse", "Rebuçado de menta derretido", "Anchovas",
            "Foie gras", "Algas secas", "Café frio de ontem",
            "Batatas fritas esmagadas", "Nutella", "Paté camponês", "Chucrute",
            "Picles azedos", "Carambar derretido", "Tabasco", "Caril em pó",
            "Cominho", "Cubo de caldo", "Água de cozedura da massa", "Marmite (a pasta)"
        ]
    },
    it: {
        classic: [
            "Vodka", "Rum", "Tequila", "Gin", "Whisky", "Champagne",
            "Limone", "Lime", "Arancia", "Ananas", "Fragola", "Lampone",
            "Menta", "Basilico", "Zenzero", "Cannella", "Vaniglia", "Zucchero",
            "Miele", "Sciroppo d'acero", "Latte di cocco", "Panna", "Ghiaccio tritato",
            "Acqua frizzante", "Tonica", "Cola", "Succo di mela", "Succo di pomodoro",
            "Sciroppo di granatina", "Curaçao blu", "Sciroppo di menta",
            "Mela", "Banana", "Mango", "Anguria", "Pesca", "Cetriolo",
            "Caffè", "Cioccolato", "Yogurt", "Latte"
        ],
        wild: [
            "Aceto balsamico", "Prosciutto crudo", "Dentifricio", "Ketchup",
            "Senape forte", "Maionese", "Cetriolini", "Sardine sott'olio",
            "Detersivo (solo l'odore)", "Bava di lumaca", "Birra scaduta",
            "Crocchette per gatti", "Salsa di soia", "Wasabi", "Gorgonzola",
            "Uovo crudo", "Sangue di chorizo", "Acqua di mare", "Acqua piovana",
            "Burro di arachidi", "Caramella Haribo schiacciata", "Acqua di calzino",
            "Sciroppo per la tosse", "Caramella alla menta sciolta", "Acciughe",
            "Foie gras", "Alghe secche", "Caffè freddo di ieri",
            "Patatine sbriciolate", "Nutella", "Paté di campagna", "Crauti",
            "Cetriolini aspri", "Carambar sciolto", "Tabasco", "Curry in polvere",
            "Cumino", "Dado da brodo", "Acqua di cottura della pasta", "Marmite (la pasta)"
        ]
    }
};
