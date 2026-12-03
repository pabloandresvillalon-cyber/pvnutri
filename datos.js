// PV NUTRI: datos de la pauta (5Componentes, creada 02-12-2026, vigente hasta 23-03-2027)
// Editar aquí si la nutricionista cambia la pauta.
(function (g) {
  // Listas completas de 5Componentes por grupo (generadas desde la web, 02-12-2026)
  const FOODS = {
    66: [ // Cereales
      {id:5065,n:"Arroz (cocido)",m1:100,u1:"g",q:0.75,u2:"taza"},
      {id:5051,n:"Arroz (crudo)",m1:40,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:24406,n:"Arroz Basmati Cocido",m1:120,u1:"g",q:0.75,u2:"taza"},
      {id:24405,n:"Arroz Basmati Crudo",m1:40,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:5052,n:"Arroz integral",m1:40,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:5066,n:"Arroz integral (cocido)",m1:120,u1:"g",q:0.75,u2:"taza"},
      {id:5090,n:"Arveja cruda o cocida",m1:190,u1:"g",q:1.5,u2:"taza"},
      {id:5091,n:"Arvejitas enlatadas",m1:190,u1:"g",q:1.5,u2:"taza"},
      {id:5053,n:"Avena (cruda)",m1:40,u1:"g",q:6,u2:"cucharada",a:[0.5,"taza"]},
      {id:5089,n:"Blevit (trigo, avena, 5 cereales, arroz, crecimiento, frutas)",m1:35,u1:"g",q:12,u2:"medida",a:[6,"cucharada"]},
      {id:5080,n:"Bocado champaña",m1:40,u1:"g",q:10,u2:"unidad"},
      {id:5092,n:"Camote",m1:120,u1:"g",q:0.5,u2:"taza"},
      {id:5093,n:"Castaña",m1:35,u1:"g",q:4,u2:"unidad"},
      {id:5086,n:"Cereales azucarados (estrellitas, crepitas, etc.)",m1:34,u1:"g",q:1,u2:"taza"},
      {id:5084,n:"Cerelac (trigo, 3 cereales, milo, 3 frutas)",m1:44,u1:"g",q:9,u2:"medida Nestlé"},
      {id:5081,n:"Champaña",m1:40,u1:"g",q:5,u2:"unidad"},
      {id:5094,n:"Choclo cocido",m1:160,u1:"g",q:1,u2:"taza"},
      {id:5096,n:"Choclo congelado",m1:150,u1:"g",q:1.25,u2:"taza"},
      {id:5095,n:"Choclo crudo",m1:120,u1:"g",q:1,u2:"taza"},
      {id:5054,n:"Chuchoca (cruda)",m1:40,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:5055,n:"Chuño (crudo)",m1:40,u1:"g",q:4,u2:"cucharada",a:[0.25,"taza"]},
      {id:5088,n:"Corn flakes",m1:40,u1:"g",q:1.5,u2:"taza"},
      {id:5067,n:"Fideos (cocidos)",m1:110,u1:"g",q:0.75,u2:"taza"},
      {id:5056,n:"Fideos (crudos)",m1:40,u1:"g",q:0.5,u2:"taza"},
      {id:25871,n:"Fideos cocidos sin gluten",m1:100,u1:"g",q:0.75,u2:"taza"},
      {id:24412,n:"Fideos de arroz cocidos",m1:120,u1:"g",q:0.75,u2:"taza"},
      {id:24411,n:"Fideos de arroz crudos",m1:40,u1:"g",q:null,u2:""},
      {id:5079,n:"Galletas de agua",m1:40,u1:"g",q:8,u2:"unidad"},
      {id:24407,n:"Galletas de Arroz",m1:35,u1:"g",q:5,u2:"unidad"},
      {id:24408,n:"Galletas de maíz",m1:35,u1:"g",q:5,u2:"unidad"},
      {id:25346,n:"Granola",m1:30,u1:"g",q:0.25,u2:"taza"},
      {id:5078,n:"Grisines",m1:45,u1:"g",q:5,u2:"unidad"},
      {id:5097,n:"Haba cocida",m1:150,u1:"g",q:1,u2:"taza"},
      {id:25347,n:"Harina de arroz",m1:38,u1:"g",q:3.5,u2:"cucharada"},
      {id:25348,n:"Harina de avena",m1:35,u1:"g",q:null,u2:""},
      {id:25345,n:"Harina de maíz",m1:38,u1:"g",q:3.5,u2:"cucharada"},
      {id:5057,n:"Harina tostada",m1:40,u1:"g",q:4,u2:"cucharada",a:[0.25,"taza"]},
      {id:5058,n:"Harina trigo (cruda)",m1:40,u1:"g",q:4,u2:"cucharada",a:[0.25,"taza"]},
      {id:5059,n:"Maicena (cruda)",m1:30,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:5068,n:"Maíz inflado (cabritas)",m1:35,u1:"g",q:1.5,u2:"taza"},
      {id:5060,n:"Mote maíz (crudo)",m1:120,u1:"g",q:0.75,u2:"taza"},
      {id:5061,n:"Mote trigo (crudo)",m1:100,u1:"g",q:0.75,u2:"taza"},
      {id:5087,n:"Natur (arroz, maíz, trigo)",m1:35,u1:"g",q:1,u2:"bolsa chica"},
      {id:5085,n:"Nestum (arroz, maíz, 3 cereales, miel, avena)",m1:35,u1:"g",q:12,u2:"medida",a:[10,"cucharadita"]},
      {id:5077,n:"Pan amasado",m1:50,u1:"g",q:0.25,u2:"unidad"},
      {id:25344,n:"Pan Baguette",m1:50,u1:"g",q:null,u2:""},
      {id:5074,n:"Pan centeno hallulla",m1:50,u1:"g",q:1,u2:"unidad"},
      {id:5073,n:"Pan centeno molde",m1:50,u1:"g",q:1.25,u2:"unidad"},
      {id:25332,n:"Pan Ciabatta",m1:60,u1:"g",q:0.5,u2:"unidad"},
      {id:5076,n:"Pan dulce (huevo)",m1:50,u1:"g",q:0.25,u2:"unidad"},
      {id:5075,n:"Pan germen trigo",m1:50,u1:"g",q:1.25,u2:"unidad"},
      {id:25336,n:"Pan hamburguesa",m1:60,u1:"g",q:null,u2:""},
      {id:25333,n:"Pan Hot Dog",m1:60,u1:"g",q:1,u2:"unidad"},
      {id:5072,n:"Pan integral hallulla",m1:40,u1:"g",q:1,u2:"unidad"},
      {id:5071,n:"Pan integral molde",m1:60,u1:"g",q:2,u2:"rebanada"},
      {id:5069,n:"Pan marraqueta o hallulla",m1:50,u1:"g",q:0.5,u2:"unidad"},
      {id:5070,n:"Pan molde ideal",m1:60,u1:"g",q:3,u2:"rebanada"},
      {id:25177,n:"Pan Pita",m1:60,u1:"g",q:1.5,u2:"rebanada"},
      {id:25176,n:"Pan Pita Integral",m1:60,u1:"g",q:1.5,u2:"rebanada"},
      {id:5098,n:"Papa cocida",m1:150,u1:"g",q:1,u2:"unidad regular"},
      {id:5099,n:"Papa cruda",m1:150,u1:"g",q:1,u2:"unidad regular"},
      {id:25467,n:"Papel de Arroz",m1:45,u1:"g",q:5,u2:"lámina"},
      {id:24437,n:"Pasta sin gluten Cocido",m1:100,u1:"g",q:3,u2:"cucharada"},
      {id:5100,n:"Piñón",m1:80,u1:"g",q:0.75,u2:"taza",a:[30,"unidad"]},
      {id:5101,n:"Poroto granado crudo",m1:120,u1:"g",q:0.75,u2:"taza"},
      {id:25359,n:"Puré de papa",m1:null,u1:"g",q:0.75,u2:"taza"},
      {id:5062,n:"Quinoa (cruda)",m1:40,u1:"g",q:4,u2:"cucharada",a:[0.25,"taza"]},
      {id:5063,n:"Sémola (cruda)",m1:40,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:5082,n:"Soda",m1:40,u1:"g",q:8,u2:"unidad"},
      {id:5083,n:"Soda integral",m1:40,u1:"g",q:7,u2:"unidad"},
      {id:5064,n:"Tapioca (cruda)",m1:35,u1:"g",q:3,u2:"cucharada",a:[0.25,"taza"]},
      {id:25039,n:"Tortilla Burrito Wrap Integral XL",m1:48,u1:"g",q:1,u2:"tortilla XL"},
      {id:25040,n:"Tortilla maíz",m1:90,u1:"g",q:3,u2:"tortilla"},
      {id:25042,n:"Tortilla para tacos M",m1:50,u1:"g",q:2,u2:"unidad"}],
    67: [ // Verduras en general
      {id:5117,n:"Acelga (cocida)",m1:110,u1:"g",q:0.5,u2:"taza"},
      {id:5118,n:"Alcachofa (cocida)",m1:50,u1:"g",q:1,u2:"unidad chica"},
      {id:5120,n:"Berenjena (cocida)",m1:100,u1:"g",q:0.5,u2:"taza"},
      {id:5119,n:"Betarraga (cocida)",m1:90,u1:"g",q:0.5,u2:"taza"},
      {id:5135,n:"Betarraga (cruda)",m1:130,u1:"g",q:1,u2:"taza"},
      {id:5121,n:"Brócoli (cocido)",m1:100,u1:"g",q:1,u2:"taza"},
      {id:5136,n:"Cebolla (cruda)",m1:60,u1:"g",q:0.75,u2:"taza"},
      {id:5122,n:"Champiñones (cocidos)",m1:100,u1:"g",q:0.75,u2:"taza"},
      {id:5137,n:"Champiñones (crudos)",m1:100,u1:"g",q:1.5,u2:"taza"},
      {id:5123,n:"Champiñones enlatados (cocidos)",m1:100,u1:"g",q:0.75,u2:"taza"},
      {id:5124,n:"Coliflor (cocida)",m1:110,u1:"g",q:1,u2:"taza"},
      {id:5125,n:"Espárrago (cocido)",m1:100,u1:"g",q:5,u2:"unidad regular"},
      {id:5126,n:"Espinaca (cocida)",m1:130,u1:"g",q:0.5,u2:"taza"},
      {id:5127,n:"Pickle (cocido)",m1:120,u1:"g",q:3,u2:"unidad regular"},
      {id:5128,n:"Poroto verde enlatado (cocido)",m1:110,u1:"g",q:0.5,u2:"taza"},
      {id:5129,n:"Porotos verdes (cocidos)",m1:70,u1:"g",q:0.75,u2:"taza"},
      {id:5130,n:"Repollitos de bruselas (cocidas)",m1:100,u1:"g",q:0.5,u2:"taza"},
      {id:5131,n:"Salsa de tomates o ketchup (cocido)",m1:30,u1:"g",q:2,u2:"cucharada"},
      {id:5138,n:"Tomate (crudo)",m1:120,u1:"g",q:1,u2:"unidad"},
      {id:5132,n:"Zanahoria (cocida)",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5139,n:"Zanahoria (cruda)",m1:50,u1:"g",q:0.5,u2:"taza"},
      {id:5133,n:"Zapallitos italianos (cocidos)",m1:150,u1:"g",q:1,u2:"taza"},
      {id:5134,n:"Zapallo (cocido)",m1:70,u1:"g",q:0.5,u2:"taza"}],
    68: [ // Verduras libre consumo
      {id:5140,n:"Acelga cruda",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5141,n:"Achicoria",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5142,n:"Ajo",m1:8,u1:"g",q:8,u2:"diente"},
      {id:5143,n:"Apio",m1:70,u1:"g",q:1,u2:"taza"},
      {id:5144,n:"Cochayuyo",m1:25,u1:"g",q:1,u2:"taza"},
      {id:5145,n:"Endivia",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5146,n:"Espinaca cruda",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5147,n:"Lechuga",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5148,n:"Penca",m1:50,u1:"g",q:0.5,u2:"taza"},
      {id:5149,n:"Pepino de ensalada",m1:100,u1:"g",q:1,u2:"taza"},
      {id:5151,n:"Pimentón verde",m1:60,u1:"g",q:0.5,u2:"taza"},
      {id:5150,n:"Pimentón rojo",m1:60,u1:"g",q:0.5,u2:"taza"},
      {id:5152,n:"Rabanito",m1:50,u1:"g",q:5,u2:"unidad"},
      {id:5153,n:"Repollo",m1:50,u1:"g",q:1,u2:"taza"},
      {id:5154,n:"Ulte",m1:25,u1:"g",q:1,u2:"taza"},
      {id:5155,n:"Zapallito italiano crudo",m1:100,u1:"g",q:1,u2:"taza"}],
    69: [ // Frutas
      {id:5157,n:"Caqui",m1:90,u1:"g",q:1,u2:"unidad chica"},
      {id:5158,n:"Cerezas",m1:90,u1:"g",q:15,u2:"unidad"},
      {id:5159,n:"Chirimoya",m1:90,u1:"g",q:0.25,u2:"unidad"},
      {id:5160,n:"Ciruelas",m1:110,u1:"g",q:3,u2:"unidad"},
      {id:5193,n:"Ciruelas secas",m1:25,u1:"g",q:2.5,u2:"unidad"},
      {id:25351,n:"Damasco seco",m1:27,u1:"g",q:null,u2:""},
      {id:5161,n:"Damasco",m1:120,u1:"g",q:3,u2:"unidad"},
      {id:25349,n:"Dátiles",m1:25,u1:"g",q:1,u2:"unidad"},
      {id:5162,n:"Durazno",m1:130,u1:"g",q:1,u2:"unidad regular"},
      {id:5163,n:"Duraznos en conserva",m1:80,u1:"g",q:1.5,u2:"unidad"},
      {id:5164,n:"Frambuesas",m1:130,u1:"g",q:1,u2:"taza"},
      {id:5165,n:"Frutillas",m1:200,u1:"g",q:1,u2:"taza"},
      {id:25350,n:"Goji",m1:18,u1:"g",q:null,u2:""},
      {id:5166,n:"Grosella",m1:120,u1:"g",q:0.5,u2:"taza"},
      {id:5167,n:"Higos",m1:80,u1:"g",q:2,u2:"unidad"},
      {id:5188,n:"Higos secos",m1:25,u1:"g",q:2,u2:"unidad"},
      {id:5192,n:"Huesillo",m1:25,u1:"g",q:2,u2:"unidad"},
      {id:5187,n:"Jugos de naranja/limón/pomelo",m1:150,u1:"g",q:0.75,u2:"taza"},
      {id:5168,n:"Kiwi",m1:100,u1:"g",q:2,u2:"unidad chicas"},
      {id:5169,n:"Limón fruto",m1:160,u1:"g",q:3,u2:"unidad"},
      {id:5170,n:"Lúcuma pasta",m1:50,u1:"g",q:2,u2:"cucharada"},
      {id:5171,n:"Manzana",m1:100,u1:"g",q:1,u2:"unidad chica"},
      {id:5191,n:"Manzana desecada",m1:25,u1:"g",q:7,u2:"rodela"},
      {id:5172,n:"Melón",m1:180,u1:"g",q:1,u2:"taza"},
      {id:5173,n:"Membrillo",m1:100,u1:"g",q:1,u2:"unidad chica"},
      {id:5174,n:"Mora",m1:120,u1:"g",q:0.5,u2:"taza"},
      {id:5175,n:"Naranja",m1:120,u1:"g",q:1,u2:"unidad regular"},
      {id:5176,n:"Níspero",m1:120,u1:"g",q:7,u2:"unidad"},
      {id:5178,n:"Papaya",m1:400,u1:"g",q:3,u2:"unidad"},
      {id:5189,n:"Pasas",m1:20,u1:"g",q:20,u2:"unidad"},
      {id:5179,n:"Pepino dulce",m1:240,u1:"g",q:1,u2:"unidad grande"},
      {id:5180,n:"Pera",m1:100,u1:"g",q:1,u2:"unidad chica"},
      {id:5190,n:"Pera desecada",m1:25,u1:"g",q:7,u2:"rodela"},
      {id:5181,n:"Piña",m1:120,u1:"g",q:0.75,u2:"taza",a:[1,"rodela 20×2 cm"]},
      {id:5183,n:"Plátano",m1:60,u1:"g",q:0.5,u2:"unidad"},
      {id:5182,n:"Piña enlatada",m1:80,u1:"g",q:1,u2:"rodela",a:[1,"rodela 20×2 cm"]},
      {id:5184,n:"Sandía",m1:200,u1:"g",q:1,u2:"taza"},
      {id:5185,n:"Tuna",m1:150,u1:"g",q:2,u2:"unidad regular"},
      {id:5186,n:"Uvas",m1:90,u1:"g",q:10,u2:"unidad"}],
    71: [ // Carnes bajas en grasa
      {id:5312,n:"Almejas",m1:60,u1:"g",q:6,u2:"unidad"},
      {id:5313,n:"Almejas conserva en agua",m1:60,u1:"g",q:5,u2:"unidad regular"},
      {id:5276,n:"Asiento picana",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5304,n:"Atún en agua",m1:60,u1:"g",q:0.3333,u2:"taza"},
      {id:5305,n:"Camarón todo tipo",m1:60,u1:"g",q:0.5,u2:"taza",a:[20,"unidad"]},
      {id:5290,n:"Carne de caballo cruda",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5281,n:"Carne molida (tártaro)",m1:50,u1:"g",q:2,u2:"cucharada"},
      {id:5299,n:"Carne vegetal",m1:25,u1:"g",q:5,u2:"cucharada",a:[0.25,"taza"]},
      {id:5301,n:"Carpa, corvina, congrio",m1:80,u1:"g",q:1,u2:"trozo de 10×6×1 cm"},
      {id:5292,n:"Charqui",m1:18,u1:"g",q:0.25,u2:"taza"},
      {id:5306,n:"Cholga",m1:60,u1:"g",q:1,u2:"unidad"},
      {id:5307,n:"Choritos",m1:60,u1:"g",q:6,u2:"unidad"},
      {id:5291,n:"Conejo crudo o cocido",m1:60,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:25341,n:"Congrio",m1:60,u1:"g",q:null,u2:""},
      {id:5297,n:"Contre de pollo cocido",m1:50,u1:"g",q:2.5,u2:"unidad"},
      {id:5296,n:"Corazón cocido",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:25342,n:"Corvina",m1:60,u1:"g",q:null,u2:""},
      {id:5293,n:"Criadillas",m1:100,u1:"g",q:2,u2:"unidad"},
      {id:5283,n:"Filete de cerdo",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5275,n:"Filete de vacuno",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5288,n:"Gallina pechuga",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5287,n:"Gallina pierna",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5294,n:"Guatita cruda",m1:60,u1:"g",q:0.75,u2:"taza"},
      {id:5316,n:"Huevo clara",m1:100,u1:"g",q:3,u2:"unidad"},
      {id:5318,n:"Huevo de codorniz",m1:25,u1:"g",q:2,u2:"unidad"},
      {id:5317,n:"Huevo entero",m1:50,u1:"g",q:1,u2:"unidad"},
      {id:5308,n:"Jaiba todo tipo",m1:60,u1:"g",q:0.3333,u2:"taza"},
      {id:5298,n:"Jamón pavo",m1:50,u1:"g",q:1,u2:"tajada"},
      {id:25343,n:"Jibia",m1:60,u1:"g",q:null,u2:""},
      {id:5302,n:"Jurel",m1:80,u1:"g",q:1,u2:"trozo de 10×6×1 cm"},
      {id:5303,n:"Lenguado, merluza, pejegallo, roncador, reineta",m1:80,u1:"g",q:1,u2:"trozo de 10×6×1 cm"},
      {id:25340,n:"Lenguas erizo",m1:50,u1:"g",q:null,u2:""},
      {id:5277,n:"Lomo liso",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5314,n:"Machas en conserva",m1:50,u1:"g",q:5,u2:"unidad"},
      {id:5309,n:"Navajuela",m1:60,u1:"g",q:6,u2:"unidad"},
      {id:25338,n:"Ostion carne con coral",m1:80,u1:"g",q:null,u2:""},
      {id:25337,n:"Ostion Media concha",m1:80,u1:"g",q:2,u2:"unidad"},
      {id:5310,n:"Ostra",m1:70,u1:"g",q:8,u2:"unidad"},
      {id:5311,n:"Ovas",m1:50,u1:"g",q:0.3333,u2:"taza"},
      {id:5289,n:"Pato cocido (sin piel)",m1:40,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5286,n:"Pavo pierna",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5300,n:"Pejerrey",m1:80,u1:"g",q:1,u2:"trozo de 10×6×1 cm"},
      {id:5315,n:"Piure",m1:100,u1:"g",q:6,u2:"lengua"},
      {id:5285,n:"Pollo cocido",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5278,n:"Pollo ganso",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5279,n:"Posta negra",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5280,n:"Posta rosada",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5284,n:"Pulpa de cerdo",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5282,n:"Pulpa de cordero",m1:50,u1:"g",q:1,u2:"trozo de 6×6×1 cm"},
      {id:5295,n:"Riñón cocido",m1:50,u1:"g",q:2,u2:"lóbulo"},
      {id:25339,n:"Tentáculos de Pulpo",m1:80,u1:"g",q:null,u2:""}],
    75: [ // Lácteos bajos en grasa
      {id:5219,n:"Leche cultivada descremada",m1:200,u1:"g",q:1,u2:"taza"},
      {id:5217,n:"Leches descremadas líquidas 0–2 %",m1:200,u1:"ml",q:1,u2:"taza"},
      {id:5218,n:"Leches en polvo descremadas 0–2 %",m1:20,u1:"g",q:1,u2:"cucharada colmada",a:[3,"cucharada rasa"]},
      {id:25854,n:"Yogurt light",m1:120,u1:"g",q:1,u2:"unidad"}],
    76: [ // Aceite y grasas
      {id:5340,n:"Aceite de canola",m1:20,u1:"g",q:4,u2:"cucharadita"},
      {id:5339,n:"Aceite de colza",m1:20,u1:"g",q:4,u2:"cucharadita"},
      {id:5336,n:"Aceite de maíz",m1:20,u1:"g",q:4,u2:"cucharadita"},
      {id:5335,n:"Aceite de maravilla",m1:20,u1:"g",q:4,u2:"cucharadita"},
      {id:5338,n:"Aceite de oliva",m1:20,u1:"g",q:4,u2:"cucharadita"},
      {id:5337,n:"Aceite de soya",m1:20,u1:"g",q:4,u2:"cucharadita"}],
    77: [ // Alimentos ricos en lípidos
      {id:5363,n:"Aceituna",m1:115,u1:"g",q:11,u2:"unidad"},
      {id:5356,n:"Almendra",m1:25,u1:"g",q:26,u2:"unidad"},
      {id:5357,n:"Almendras saladas",m1:25,u1:"g",q:26,u2:"unidad"},
      {id:5358,n:"Avellana",m1:30,u1:"g",q:50,u2:"unidad"},
      {id:24409,n:"Castañas de cajú sin sal",m1:30,u1:"g",q:15,u2:"unidad"},
      {id:25354,n:"Coco rallado",m1:25,u1:"g",q:1.5,u2:"cucharada"},
      {id:5350,n:"Crema ácida líquida",m1:100,u1:"g",q:0.5,u2:"taza"},
      {id:5351,n:"Crema chantilly",m1:50,u1:"g",q:4,u2:"cucharada"},
      {id:5349,n:"Crema espesa",m1:70,u1:"g",q:4,u2:"cucharada"},
      {id:5352,n:"Crema svelty",m1:90,u1:"g",q:0.5,u2:"taza",a:[4,"cucharada"]},
      {id:5341,n:"Grasa animal",m1:25,u1:"g",q:2,u2:"cucharada"},
      {id:25352,n:"Harina almendras",m1:30,u1:"g",q:3,u2:"cucharada sopera"},
      {id:25353,n:"Harina de coco",m1:45,u1:"g",q:4.5,u2:"cucharada"},
      {id:5359,n:"Maní",m1:30,u1:"g",q:30,u2:"unidad"},
      {id:5360,n:"Maní salado",m1:30,u1:"g",q:30,u2:"unidad"},
      {id:5342,n:"Manteca de cerdo /chicharrones",m1:20,u1:"g",q:2,u2:"cucharada"},
      {id:5343,n:"Manteca vegetal",m1:20,u1:"g",q:2,u2:"cucharada"},
      {id:5344,n:"Mantequilla",m1:24,u1:"g",q:4,u2:"cucharadita"},
      {id:24410,n:"Mantequilla de maní",m1:30,u1:"g",q:2,u2:"cucharadita"},
      {id:5345,n:"Margarina",m1:24,u1:"g",q:4,u2:"cucharadita"},
      {id:5346,n:"Margarina diet",m1:30,u1:"g",q:4,u2:"cucharadita"},
      {id:5347,n:"Mayonesa",m1:28,u1:"g",q:1,u2:"cucharada"},
      {id:25356,n:"Mayonesa vegana",m1:25,u1:"g",q:null,u2:""},
      {id:5348,n:"Mayonita",m1:55,u1:"g",q:2,u2:"cucharada"},
      {id:5361,n:"Nuez",m1:25,u1:"g",q:5,u2:"unidad"},
      {id:5364,n:"Palta",m1:90,u1:"g",q:3,u2:"cucharada"},
      {id:5354,n:"Paté",m1:40,u1:"g",q:2,u2:"cucharada"},
      {id:5355,n:"Paté la piara todo tipo",m1:40,u1:"g",q:2,u2:"cucharada"},
      {id:5362,n:"Pistacho",m1:30,u1:"g",q:40,u2:"unidad"},
      {id:25355,n:"Queso vegano",m1:60,u1:"g",q:null,u2:""},
      {id:5353,n:"Tocino",m1:30,u1:"g",q:1.5,u2:"tajada"}],
    300: [ // Lácteos altos en proteína
      {id:24432,n:"Jalea Lonco Protein",m1:100,u1:"g",q:1,u2:"unidad"},
      {id:24428,n:"Leche cultivada Loncoleche Protein",m1:200,u1:"ml",q:null,u2:""},
      {id:24434,n:"Leche cultivada Soprole Protein+",m1:200,u1:"ml",q:null,u2:""},
      {id:24422,n:"Leche Loncoleche Extra Proteína",m1:200,u1:"ml",q:null,u2:""},
      {id:24427,n:"Leche loncoleche Protein Full Pro",m1:250,u1:"ml",q:1,u2:"unidad"},
      {id:24419,n:"Leche Protein+ Nitro",m1:200,u1:"ml",q:null,u2:""},
      {id:24418,n:"Leche Soprole Protein+",m1:200,u1:"ml",q:null,u2:""},
      {id:24413,n:"Leche Surlat Descremada Proteina",m1:200,u1:"ml",q:null,u2:""},
      {id:24415,n:"Notshake Chocolate - NotCo",m1:250,u1:"ml",q:1,u2:"unidad"},
      {id:24426,n:"Postre Goodnes Protein",m1:115,u1:"g",q:1,u2:"unidad"},
      {id:24431,n:"Shakego Wild Protein",m1:330,u1:"ml",q:1,u2:"unidad"},
      {id:24435,n:"Yoghurt Protein con Granola Loncoleche",m1:142,u1:"g",q:1,u2:"unidad"},
      {id:24420,n:"Yoghurt Protein Nitro Trozos Soprole",m1:155,u1:"g",q:1,u2:"unidad"},
      {id:24424,n:"Yogurt Colun Protein Plus",m1:150,u1:"g",q:1,u2:"unidad"},
      {id:24425,n:"Yogurt Colun Protein Plus Frutilla",m1:190,u1:"g",q:1,u2:"unidad"},
      {id:24417,n:"Yogurt Griego Quillayes Proteína",m1:120,u1:"g",q:null,u2:""},
      {id:24421,n:"Yogurt Loncoleche Protein Natural",m1:140,u1:"g",q:1,u2:"unidad"},
      {id:24423,n:"Yogurt Nestlé Goodnes Protein",m1:140,u1:"g",q:1,u2:"unidad"},
      {id:24429,n:"Yogurt Protein Shot Loncoleche",m1:100,u1:"ml",q:1,u2:"unidad"},
      {id:24430,n:"Yogurt Skyr LightFree",m1:140,u1:"g",q:1,u2:"unidad"},
      {id:24416,n:"Yogurt Soprole Protein+",m1:155,u1:"g",q:1,u2:"unidad"},
      {id:24433,n:"Yogurt Soprole Protein+ con frutos secos",m1:150,u1:"g",q:1,u2:"unidad"}],
  };
  // Sugeridos por la nutricionista (★) por comida y grupo, en el orden de la web
  const SEL = {des:{66:[5071,5069],71:[5317,5298],77:[5364]},cam:{66:[5053],69:[5183],75:[25854,5219,5217]},alm:{66:[5065,5094,5067,5098],67:[5119,5121,5138,5139],68:[5143,5147,5149,5150],71:[5304,5283,5285,5280],76:[5338]},cpm:{69:[]},pre:{66:[5053,25346],69:[],300:[24422,24432,24421,24435]},cen:{66:[5065,5094,5098,25042],67:[],68:[],71:[5304,5285,5280],76:[5338]}};
  // Grupos sin sugeridos: opciones habituales que se muestran primero (sin ★)
  const COMMON = {67:[5119,5121,5138,5139,5124,5133],68:[5143,5147,5149,5150,5153,5146],69:[5183,5171,5175,5180,5168,5165,5186,5162,5172,5184]};

  // Productos que compras (no están en 5Componentes). Pan Castaño: 2 rebanadas (65 g) = 170 kcal, 25 g HC, 10 g proteína,
  // casi igual a 1 porción de cereales (140 kcal, 30 g HC): 2 rebanadas reemplazan la porción del desayuno.
  FOODS[66].unshift({ id: 900001, n: "Pan Castaño Multigrano Proteína", m1: 65, u1: "g", q: 2, u2: "rebanada" });

  // Lo que elegiste comer (03-12-2026), por comida y grupo: se muestra primero con la marca "Tu elección"
  const MINE = {des:{66:[900001],71:[5298],77:[5364,5356]},cam:{66:[5053,5086],69:[5183,5186],75:[25854,5219,5217]},
    alm:{66:[5065,5067],67:[5119,5121,5138,5139],68:[5147],71:[5285,5280],76:[5338]},cpm:{69:[5183,5186]},
    pre:{66:[5088],69:[5186,5183],300:[24422,24435,24432]},cen:{66:[5094],67:[5139,5132],68:[5147],71:[5304],76:[5338]}};
  // Opciones de una comida y grupo: tu elección (m) primero, luego sugeridos (s, ★), habituales (c) y el resto en orden alfabético
  function opts(mid, gid) {
    const mine = (MINE[mid] || {})[gid] || [], sel = SEL[mid][gid] || [], com = sel.length ? [] : COMMON[gid] || [];
    const rank = (o) => (mine.includes(o.id) ? mine.indexOf(o.id) : sel.includes(o.id) ? 50 + sel.indexOf(o.id) : com.includes(o.id) ? 100 + com.indexOf(o.id) : 1000);
    return FOODS[gid].map((o) => ({ ...o, m: mine.includes(o.id), s: sel.includes(o.id), c: com.includes(o.id) })).sort((x, y) => rank(x) - rank(y));
  }

  // Grupo: [nombre, porciones, opciones]
  const MEALS = [
    { id: "des", label: "2 rebanadas pan Castaño Multigrano Proteína + 3 tajadas jamón de pavo + palta o almendras", name: "Desayuno", time: "08:30", kcal: 597.5, pro: 43.5, lip: 29.5, cho: 40.5,
      groups: [["Carbohidratos (grupo cereales)", 1, opts("des", 66)], ["Proteína: carnes bajas en grasa", 3, opts("des", 71)],
        ["Grasas saludables", 1.5, opts("des", 77)]], supl: [] },
    { id: "cam", label: "3 cdas avena + 1 plátano o 20 uvas + 2 lácteos sin lactosa", name: "Colación A.M.", time: "10:30", kcal: 340, pro: 17.5, lip: 0.5, cho: 65,
      groups: [["Carbohidratos (grupo cereales)", 0.5, opts("cam", 66)], ["Frutas", 2, opts("cam", 69)], ["Lácteos bajos en grasa", 2, opts("cam", 75)]], supl: [],
      tip: "Tu nutricionista indica: elegir siempre lácteos sin lactosa." },
    { id: "alm", label: "¾ taza arroz o fideos + verdura + lechuga + 200 g pollo o posta + aceite de oliva", name: "Almuerzo", time: "13:30", kcal: 530, pro: 49, lip: 19, cho: 41.5,
      groups: [["Carbohidratos (grupo cereales)", 1, opts("alm", 66)], ["Verduras en general", 1, opts("alm", 67)], ["Verduras de libre consumo", 1, opts("alm", 68)],
        ["Proteína: carnes bajas en grasa", 4, opts("alm", 71)], ["Aceites y grasas", 0.5, opts("alm", 76)]], supl: [] },
    { id: "cpm", label: "½ plátano o 10 uvas + creatina 7 g con 350 ml de agua", name: "Colación P.M.", time: "15:30", kcal: 65, pro: 1, lip: 0, cho: 15,
      groups: [["Frutas", 1, opts("cpm", 69)]], supl: ["Creatina Primetech: 1 scoop colmado (≈7 g) + 350 ml de agua"] },
    { id: "pre", label: "1½ taza corn flakes + 10 uvas o ½ plátano + lácteo protein", name: "Pre-entrenamiento", time: "17:00", kcal: 314, pro: 16, lip: 3, cho: 55,
      groups: [["Carbohidratos (grupo cereales)", 1, opts("pre", 66)], ["Frutas", 1, opts("pre", 69)], ["Lácteos altos en proteína", 1, opts("pre", 300)]], supl: [],
      tip: "Durante el entrenamiento suma 700 a 1.500 ml de agua, aparte de los 2,5 L del día." },
    { id: "cen", label: "1 taza choclo + zanahoria + lechuga + 1 taza atún + aceite de oliva + 2 omega 3", name: "Cena", time: "21:00", kcal: 492, pro: 38, lip: 20, cho: 40.5,
      groups: [["Carbohidratos (grupo cereales)", 1, opts("cen", 66)], ["Verduras en general", 1, opts("cen", 67)], ["Verduras de libre consumo", 1, opts("cen", 68)],
        ["Proteína: carnes bajas en grasa", 3, opts("cen", 71)], ["Aceites y grasas", 0.5, opts("cen", 76)]], supl: ["Omega 3 Winkler: 2 cápsulas con un vaso de agua"] },
  ];

  const PLAN = { name: "Normal, Entrenamiento", created: "2026-12-02", ends: "2027-03-23", kcal: 2338.5, pro: 165, lip: 72, cho: 257.5, waterMl: 2500, trainMl: "700 a 1.500 ml" };

  // Tomas de agua: suman 2.500 ml
  const WATER = [["07:45", 300, "al despertar"], ["09:30", 300, ""], ["11:30", 300, ""], ["12:30", 300, "antes del almuerzo"],
    ["14:30", 300, ""], ["16:15", 300, "antes de entrenar"], ["18:30", 400, "después de entrenar"], ["20:00", 300, ""]];

  // Las medidas personales (evaluaciones 5Componentes) NO van aquí: se importan en la app desde mis-medidas.json
  // (carpeta pvnutri-privado), para que la app se pueda publicar sin exponerlas.

  // ---------- utilidades compartidas ----------
  const FR = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
  function frac(x) {
    const w = Math.floor(x + 1e-9), r = x - w;
    const near = (a) => Math.abs(r - a) < 0.02;
    let f = "";
    if (near(0)) f = "";
    else if (near(1 / 3)) f = "⅓";
    else if (near(2 / 3)) f = "⅔";
    else if (near(0.25) || near(0.5) || near(0.75)) f = FR[[0.25, 0.5, 0.75].find(near)];
    else return String(Math.round(x * 10) / 10).replace(".", ",");
    return (w ? String(w) + (f ? " " + f : "") : f) || "0";
  }
  function plural(unit, q) {
    if (!unit || q <= 1) return unit;
    const [first, ...rest] = unit.split(" ");
    const pl = (w) => (/[aeiouáéó]$/i.test(w) ? w + "s" : w + "es");
    const ADJ = ["regular", "chica", "grande", "colmada", "sopera", "rasa"];
    return [pl(first), ...rest.map((w) => (ADJ.includes(w) ? pl(w) : w))].join(" ");
  }
  function num(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }
  // Texto de cantidad: "150 g · 3 unidades"
  function amount(f, por) {
    const parts = [];
    if (f.m1 != null) parts.push(num(f.m1 * por) + " " + f.u1);
    if (f.q != null && f.u2) { const q = f.q * por; parts.push(frac(q) + " " + plural(f.u2, q) + (f.a ? " (o " + frac(f.a[0] * por) + " " + plural(f.a[1], f.a[0] * por) + ")" : "")); }
    return parts.join(" · ");
  }
  function portions(p) { return frac(p) + (p > 1 ? " porciones" : " porción"); }
  const SHORT = { "Cereales": ["cereal", "cereales"], "Frutas": ["fruta", "frutas"], "Lácteos bajos en grasa": ["lácteo", "lácteos"],
    "Lácteos altos en proteína": ["lácteo proteico", "lácteos proteicos"], "Verduras en general": ["verdura", "verduras"],
    "Verduras de libre consumo": ["verdura libre", "verduras libres"], "Carnes bajas en grasa": ["carne", "carnes"],
    "Aceites y grasas": ["aceite", "aceite"], "Alimentos ricos en lípidos": ["lípido", "lípidos"] };
  function shortName(n, p) { const s = SHORT[n]; return s ? s[p > 1 ? 1 : 0] : n.toLowerCase(); }
  function groupShort(gr) { return gr.map(([n, p]) => frac(p).replace(" ", "") + " " + shortName(n, p)).join(" + "); }

  // Alarmas del día: comidas + agua, ordenadas por hora
  function alarms() {
    const out = MEALS.map((m) => ({
      time: m.time, kind: "comida", id: m.id,
      title: m.name + " (" + Math.round(m.kcal) + " kcal)",
      label: m.name + ": " + m.label,
      detail: m.groups.map(([n, p, opts]) => {
        const mine = opts.filter((o) => o.m), sug = mine.length ? mine : opts.filter((o) => o.s), list = sug.length ? sug : opts.filter((o) => o.c).slice(0, 4);
        return "• " + n + " (" + portions(p) + ")" + (mine.length ? ", tu elección: " : sug.length ? ": " : ", a elección, por ejemplo: ") + list.map((o) => o.n + " " + amount(o, p)).join(" / ");
      }).join("\n")
        + (m.supl.length ? "\n• " + m.supl.join("\n• ") : "") + (m.tip ? "\nNota: " + m.tip : ""),
    }));
    WATER.forEach(([t, ml, note], i) => out.push({ time: t, kind: "agua", id: "agua" + i,
      title: "Agua " + ml + " ml", label: "Agua " + ml + " ml" + (note ? " (" + note + ")" : ""),
      detail: "Toma " + (i + 1) + " de " + WATER.length + ". Meta diaria: 2,5 L." }));
    return out.sort((a, b) => a.time.localeCompare(b.time));
  }

  // Calendario .ics con recordatorio a la hora exacta, todos los días hasta el fin de la pauta
  function buildICS(startISO) {
    const start = (startISO || "2026-12-03").replace(/-/g, "");
    const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const enc = new TextEncoder();
    const fold = (line) => {
      let out = "", cur = "", bytes = 0;
      for (const ch of line) {
        const b = enc.encode(ch).length;
        if (bytes + b > 73) { out += cur + "\r\n "; cur = ""; bytes = 1; }
        cur += ch; bytes += b;
      }
      return out + cur;
    };
    const addMin = (t, m) => { const [h, mi] = t.split(":").map(Number); const x = h * 60 + mi + m; return String(Math.floor(x / 60)).padStart(2, "0") + String(x % 60).padStart(2, "0"); };
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PV NUTRI//Pauta//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "X-WR-CALNAME:Pauta nutricional", "X-WR-TIMEZONE:America/Santiago"];
    alarms().forEach((a) => {
      const t = a.time.replace(":", "");
      L.push("BEGIN:VEVENT", "UID:pvnutri-" + a.id + "-" + start + "@pvnutri", "DTSTAMP:20261203T030000Z",
        "DTSTART;TZID=America/Santiago:" + start + "T" + t + "00",
        "DTEND;TZID=America/Santiago:" + start + "T" + addMin(a.time, a.kind === "agua" ? 5 : 20) + "00",
        "RRULE:FREQ=DAILY;UNTIL=20270324T025959Z",
        "SUMMARY:" + esc((a.kind === "agua" ? "💧 " : "🍽️ ") + a.title),
        "DESCRIPTION:" + esc(a.detail), "TRANSP:TRANSPARENT",
        "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(a.label), "TRIGGER:PT0M", "END:VALARM", "END:VEVENT");
    });
    L.push("END:VCALENDAR");
    return L.map(fold).join("\r\n") + "\r\n";
  }

  g.PV = { FOODS, MEALS, PLAN, WATER, frac, num, amount, portions, alarms, buildICS, shortName };
})(typeof window !== "undefined" ? window : globalThis);
