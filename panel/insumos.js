// TODO DE EJEMPLO: cantidades, mínimos, proveedores y recetas se cargan con los datos reales del café.
// hay = lo que queda · min = avisar cuando llegue acá · ideal = hasta dónde reponer · pack = de a cuánto se compra · paso = de a cuánto suman los botones · c = lo que cuesta cada unidad, kilo, litro o gramo
const INSUMOS = [
  { id: "leche", n: "Leche", u: "L", hay: 14, min: 20, ideal: 60, pack: 12, paso: 1, prov: "Lácteos", c: 1700 },
  { id: "almendras", n: "Leche de almendras", u: "L", hay: 6, min: 3, ideal: 10, pack: 1, paso: 1, prov: "Lácteos", c: 4500 },
  { id: "queso", n: "Queso", u: "kg", hay: 2.4, min: 1.5, ideal: 5, pack: 0.5, paso: 0.5, prov: "Fiambres", c: 11000 },
  { id: "jamon", n: "Jamón", u: "kg", hay: 1.2, min: 1.5, ideal: 4, pack: 0.5, paso: 0.5, prov: "Fiambres", c: 13000 },
  { id: "cafe", n: "Café en grano", u: "kg", hay: 6.5, min: 4, ideal: 12, pack: 1, paso: 0.5, prov: "Café", c: 42000 },
  { id: "bolsas", n: "Café tostado 250 g", u: "u", hay: 4, min: 5, ideal: 20, pack: 5, paso: 1, prov: "Café", c: 11000 },
  { id: "matcha", n: "Matcha", u: "g", hay: 220, min: 100, ideal: 400, pack: 100, paso: 50, prov: "Café", c: 130 },
  { id: "palta", n: "Paltas", u: "u", hay: 6, min: 8, ideal: 24, pack: 6, paso: 1, prov: "Verdulería", c: 1400 },
  { id: "naranja", n: "Naranja", u: "kg", hay: 9, min: 4, ideal: 15, pack: 5, paso: 1, prov: "Verdulería", c: 1800 },
  { id: "fruta", n: "Fruta congelada", u: "kg", hay: 3.5, min: 1.5, ideal: 6, pack: 1, paso: 0.5, prov: "Verdulería", c: 9000 },
  { id: "huevos", n: "Huevos", u: "u", hay: 38, min: 24, ideal: 90, pack: 30, paso: 1, prov: "Verdulería", c: 250 },
  { id: "croissants", n: "Croissants", u: "u", hay: 17, min: 10, ideal: 40, pack: 10, paso: 1, prov: "Panadería", c: 2200 },
  { id: "medialunas", n: "Medialunas", u: "u", hay: 30, min: 18, ideal: 60, pack: 12, paso: 1, prov: "Panadería", c: 550 },
  { id: "pan", n: "Panes para sándwich", u: "u", hay: 26, min: 12, ideal: 48, pack: 12, paso: 1, prov: "Panadería", c: 1100 },
  { id: "rellenas", n: "Cookies rellenas", u: "u", hay: 7, min: 8, ideal: 24, pack: 12, paso: 1, prov: "Pastelería", c: 3400 },
  { id: "clasicas", n: "Cookies clásicas", u: "u", hay: 15, min: 6, ideal: 24, pack: 12, paso: 1, prov: "Pastelería", c: 2600 },
  { id: "minicakes", n: "Minicakes", u: "u", hay: 9, min: 4, ideal: 16, pack: 4, paso: 1, prov: "Pastelería", c: 3600 },
  { id: "vasos", n: "Vasos para llevar", u: "u", hay: 240, min: 100, ideal: 500, pack: 100, paso: 10, prov: "Descartables", c: 220 },
  { id: "remeras", n: "Remeras", u: "u", hay: 14, min: 4, ideal: 20, pack: 5, paso: 1, prov: "Merch", c: 13500 },
  { id: "tazas", n: "Tazas del gato", u: "u", hay: 0, min: 3, ideal: 12, pack: 6, paso: 1, prov: "Merch", c: 7000 },
  { id: "tote", n: "Bolsas de tela", u: "u", hay: 11, min: 4, ideal: 20, pack: 10, paso: 1, prov: "Merch", c: 5500 }
];
// qué gasta cada producto. Se fija en el nombre; los combos suman sus partes. Usa todas las reglas que coinciden.
const RECETAS = [
  [/^(Café Pocillo|Americano|Cortado|Flat|Latte|Lágrima|Cappuccino|Iced|Spanish|Orange Espresso|Cold Brew|Affogato|Frappe)/, { cafe: 0.018 }],
  [/^(Cortado|Flat|Latte|Lágrima|Cappuccino|Iced Latte|Spanish|Banana Matcha|Matcha|Frappe)/, { leche: 0.25 }],
  [/Matcha/, { matcha: 4 }], [/^Jugo/, { naranja: 0.5 }], [/^Licuado|^Banana Matcha/, { fruta: 0.2 }],
  [/^Avocado/, { palta: 0.5, huevos: 1, pan: 1 }], [/^Omelette/, { huevos: 3, queso: 0.05 }], [/^Omelette (Completo|Simple|JYQ)/, { jamon: 0.05 }],
  [/^(Bagel|Árabe|Tostado|Sándwich|JYQ|Ciabatta)/, { pan: 1, queso: 0.05 }], [/^(Bagel|Árabe|Tostado|Sándwich de JYQ|JYQ|Ciabatta|Croissant JYQ|Croissant Choi)/, { jamon: 0.06 }],
  [/^Tostadas/, { pan: 1 }], [/^Croissant/, { croissants: 1 }], [/^Medialunas \(2\)/, { medialunas: 2 }], [/^Medialuna(?!s)/, { medialunas: 1 }],
  [/^Cookie Rellena/, { rellenas: 1 }], [/^Cookie Clásica/, { clasicas: 1 }], [/^(Minicake|Cheesecake)/, { minicakes: 1 }],
  [/^Café tostado/, { bolsas: 1 }], [/^Remera/, { remeras: 1 }], [/^Taza/, { tazas: 1 }], [/^Bolsa de tela/, { tote: 1 }]
];
// pedidos con los que arranca la demo: hace = minutos desde que entró, en = minutos hasta que pasa a buscarlo
const PEDIDOS = [
  { nom: "Sofía", modo: "retira", hace: 2, en: 15, estado: "nuevo", l: [["Iced Latte Especial", "Caramel", 1], ["Croissant Relleno", "Avellana", 1]] },
  { nom: "Tomás", modo: "aca", mesa: 7, hace: 4, en: 25, estado: "nuevo", nota: "Sin rúcula, gracias", l: [["Avocado Americano + Latte Doble", "", 2]] },
  { nom: "Lucía", modo: "retira", hace: 9, en: 40, estado: "nuevo", l: [["Café tostado 250 g", "En grano", 1], ["Remera Haters", "M", 1]] },
  { nom: "Martín", modo: "aca", hace: 12, en: 5, estado: "haciendo", l: [["Cappuccino", "", 1], ["Medialuna", "", 2]] },
  { nom: "Camila", modo: "aca", mesa: 4, hace: 15, en: 3, estado: "haciendo", nota: "Un solo sobre de azúcar", l: [["Matcha", "Frío", 1], ["Cookie Rellena", "Pistachio", 1]] },
  { nom: "Julián", modo: "retira", hace: 24, en: -2, estado: "listo", l: [["Croissant JYQ + Latte Regular", "", 1]] }
];
// los que entran con "Simular un pedido"
const LLEGAN = [
  { nom: "Valentina", modo: "aca", l: [["Spanish Latte", "", 1], ["Cookie Clásica", "Vainilla con chips", 2]] },
  { nom: "Bruno", modo: "retira", nota: "Bien caliente", l: [["Latte Doble", "", 1], ["Sándwich de JYQ", "Miga", 1]] },
  { nom: "Paula", tel: "11 5555-0109", modo: "aca", l: [["Iced Latte", "", 2], ["Minicake", "Red velvet", 1]] },
  { nom: "Nico", tel: "11 5555-0110", modo: "retira", l: [["Americano", "", 1], ["Medialuna", "", 3]] }
];
// cuánto se vende cada cosa en las ventas inventadas
const PESOS = { "Latte Regular": 13, "Latte Doble": 12, "Flat White": 9, "Americano": 9, "Cappuccino": 8, "Medialuna": 14, "Iced Latte": 10, "Latte Especial": 7, "Cortado Jarrito": 7, "Croissant Relleno": 7, "Cookie Rellena": 8, "Matcha": 5, "Avocado Americano + Latte Doble": 5, "Croissant JYQ + Latte Regular": 6, "Bagel Americano + Latte Regular": 4, "Spanish Latte": 4, "Jugo": 3, "Minicake": 3, "Sándwich de JYQ": 3, "Avocado Americano": 3, "Café tostado 250 g": 1, "Remera Haters": 0.4 };

// lo que cuesta cada uno de los que se compran hechos y no están en el stock
const COSTOS = { "Scon de Queso": 2400, "Panchito": 1900, "Agua": 900, "Gaseosa": 1100 };
// gastos fijos del mes y lo que se queda el medio de cobro, en %
const FIJOS = [["Alquiler", 2600000], ["Luz, gas, agua e internet", 850000], ["Impuestos", 1300000], ["Limpieza y arreglos", 450000]];
const COMISION = 4;
// cuánto quiere ganar por mes, para la proyección
const META = 8000000;
// clientes de ejemplo: [nombre, teléfono, sellos, días desde la última compra, compras, gastado]
const CLIENTES = [["Sofía", "11 5555-0101", 9, 2, 19, 231400], ["Tomás", "11 5555-0102", 4, 1, 4, 61800], ["Lucía", "11 5555-0103", 7, 5, 7, 88200], ["Martín", "11 5555-0104", 10, 0, 30, 342600], ["Camila", "11 5555-0105", 2, 3, 12, 139900], ["Julián", "11 5555-0106", 6, 1, 6, 79300], ["Valentina", "11 5555-0107", 8, 9, 8, 97500], ["Bruno", "11 5555-0108", 1, 14, 1, 13700]];
// usuarios de la demo: [nombre, huella de la contraseña, contraseña a mostrar si se equivoca]. No es seguridad de verdad: eso va en el servidor
const USUARIOS = {
  manu: ['Manu', '8d826e5e78aa87ec76577bb0eb75d68eb9c22c0b3d2a334a4879fd9d2b14b17c'],
  empleada: ['Empleada', '4001a494735d032c829707fcd072c52d6416ab19fa361d66c1e6a426e1471088', 'barra2026']
};
