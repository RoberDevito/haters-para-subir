// Todo lo editable. Productos, precios y agotados: sistema de pedidos del café, sus dos cartas
// ("Carta" y "Menú especial"), revisado el 21/12/2026.
// Fotos: las de img/m-* son ILUSTRATIVAS, de uso libre (Unsplash), hasta tener las del café; el listado está en fotos-fuentes.md
// op = opciones a elegir · foto = img/r-<foto>.webp, recortada y grande · mini = img/m-<mini>.webp, foto chica en la lista; sin ninguna de las dos se dibuja (bebidas en este archivo, comidas en comida.js) · agotado: true lo muestra como agotado y no deja pedirlo · op2 = segunda elección
const CARTA = [
  { id: "combos", nombre: "Combos", items: [
    { n: "Avocado Americano + Latte Doble", p: 22000, d: "Palta, huevo, rúcula, queso crema y semillas", foto: "avocado" },
    { n: "Bagel Americano + Latte Regular", p: 23000, d: "Jamón crudo, queso, rúcula y tomate", foto: "bagel" },
    { n: "Omelette Completo + Latte Doble", mini: "omcompleto", p: 19000, d: "Jamón, queso y tomate" },
    { n: "Omelette Simple + Latte Doble", mini: "omsimple", p: 16500, d: "Jamón y queso" },
    { n: "Árabe + Latte Doble", mini: "arabe", p: 15000, d: "Jamón y queso" },
    { n: "Tostado de Miga + Latte Regular", mini: "tostado", p: 15000 },
    { n: "Croissant JYQ + Latte Regular", mini: "croissantjyq", p: 15000 },
    { n: "Tostadas + Latte Regular", mini: "tostadas", p: 14500 },
    { n: "Cheesecake + Cortado Jarrito", mini: "cheesecake", p: 14000 },
    { n: "Scon de Queso + Cortado Jarrito", mini: "sconcafe", p: 12500 },
    { n: "Medialunas (2) + Latte Regular", mini: "medialuna", agotado: true } ] },
  { id: "cafe", nombre: "Café", items: [
    { n: "Latte Especial", p: 7000, foto: "latte", op: ["Vainilla", "Avellana", "Caramel", "Mocha", "Pistacho"] },
    { n: "Café Pocillo", mini: "pocillo", p: 4500 }, { n: "Cortado Pocillo", mini: "cortadopocillo", p: 5000 }, { n: "Americano", mini: "americano", p: 5500 }, { n: "Cortado Jarrito", mini: "cortado", p: 5500 },
    { n: "Flat White", mini: "flatwhite", p: 5800 }, { n: "Latte Regular", mini: "latteregular", p: 6300 }, { n: "Lágrima Doble", mini: "lagrima", p: 6300 }, { n: "Latte Doble", mini: "lattedoble", p: 6500 }, { n: "Cappuccino", mini: "cappuccino", p: 6500 },
    { n: "Lágrima Jarrito", mini: "lagrimajarrito", agotado: true } ] },
  { id: "frio", nombre: "Frío", items: [
    { n: "Iced Latte", p: 7000, foto: "icedlatte" },
    { n: "Spanish Latte", p: 11500, d: "Doble espresso, leche condensada y canela", foto: "spanish" },
    { n: "Iced Americano", mini: "icedamericano", p: 6000 },
    { n: "Iced Latte Especial", mini: "icedespecial", p: 8500, op: ["Vainilla", "Avellana", "Caramel", "Mocha", "Pistacho"] },
    { n: "Orange Espresso Tonic", mini: "tonic", p: 9500 }, { n: "Cold Brew Mango & Maracuyá", mini: "coldbrew", p: 9500 },
    { n: "Affogato", mini: "affogato", agotado: true },
    { n: "Affogato Frappe", mini: "affogatofrappe", agotado: true },
    { n: "Frappe", mini: "frappe", agotado: true } ] },
  { id: "sin", nombre: "Sin café", items: [
    { n: "Matcha", p: 7500, foto: "matcha", op: ["Frío", "Caliente"] },
    { n: "Matcha Saborizado", mini: "matchafrutilla", p: 8500, op: ["Durazno", "Frutilla"] },
    { n: "Banana Matcha Latte", mini: "bananamatcha", p: 11500, d: "Matcha, leche y puré de banana", op: ["Leche regular", "Leche de almendras"] },
    { n: "Jugo", mini: "jugo", p: 7500, op: ["Naranja", "Limonada", "Pomelada"] },
    { n: "Licuado", mini: "licuado", p: 8000, op: ["Banana", "Mango y maracuyá", "Frutilla", "Frutos rojos"], op2: ["Con agua", "Con leche"] },
    { n: "Coca Flow", mini: "cocaflow", p: 11000, d: "Coca con helado de crema americana" },
    { n: "Agua", mini: "agua", p: 3500, op: ["Sin gas", "Con gas"] }, { n: "Gaseosa", mini: "gaseosa", p: 3800 },
    { n: "Agua saborizada", mini: "aguasaborizada", agotado: true } ] },
  { id: "dulce", nombre: "Dulce", items: [
    { n: "Croissant Relleno", p: 8500, foto: "croissant", op: ["Pastelera", "DDL", "Avellana", "Bon o Bon", "Frutos rojos"] },
    { n: "Cookie Rellena", p: 9500, foto: "cookie", op: ["Pistachio", "Ferrero", "Kinder Bueno", "Dubai"] },
    { n: "Cookie Clásica", mini: "cookieclasica", p: 8000, op: ["Coco y DDL", "Vainilla con chips"] },
    { n: "Minicake", mini: "minicake", p: 9000, op: ["Cheesecake frutos rojos", "Lemon pie", "Red velvet", "Chocotorta"] },
    { n: "Croissant Simple", mini: "croissantsimple", p: 7500 }, { n: "Medialuna", mini: "medialuna", p: 1800 },
    { n: "Budín", mini: "budin", agotado: true } ] },
  { id: "salado", nombre: "Salado", items: [
    { n: "Avocado Americano", p: 16000, d: "Palta, huevo, rúcula, queso crema y semillas", foto: "avocado" },
    { n: "Tostadas", mini: "tostadas", p: 8000, d: "Con mermelada y queso crema" },
    { n: "Sándwich de JYQ", mini: "sandjyq", p: 9000, op: ["Miga", "Árabe"] },
    { n: "Croissant Choi's", mini: "croissantchois", p: 13500, d: "Jamón, queso, rúcula y tomate" },
    { n: "JYQ Grande", mini: "jyqgrande", p: 16000, op: ["Ciabatta", "Pan de queso"] },
    { n: "Árabe de Oasis", mini: "arabeoasis", p: 16500, d: "Jamón, queso, rúcula, huevo y tomate" },
    { n: "Sándwich Caprese", mini: "caprese", p: 17500, d: "Queso, pesto y tomate" },
    { n: "Ciabatta Choi's", mini: "ciabattachois", p: 18500, d: "Jamón crudo, queso y rúcula" },
    { n: "Croissant JYQ", mini: "croissantjyq", p: 6000 }, { n: "Scon de Queso", mini: "scon", p: 7500 }, { n: "Panchito", mini: "panchito", p: 6500 },
    { n: "Medialuna de JYQ", mini: "croissantjyq", agotado: true },
    { n: "Bagel Americano", mini: "bagel", agotado: true },
    { n: "Sándwich de Pollo", mini: "pollo", agotado: true },
    { n: "Focaccia", mini: "focaccia", agotado: true },
    { n: "Omelette JYQ", mini: "omsimple", agotado: true },
    { n: "Omelette California", mini: "omcalifornia", agotado: true },
    { n: "Ensalada Choi's", mini: "ensalada", agotado: true },
    { n: "Ensalada de Frutas", mini: "frutas", agotado: true },
    { n: "Yogurt Artesanal", mini: "yogur", agotado: true },
    { n: "Adicionales", agotado: true } ] }
];
// tienda: productos y precios DE EJEMPLO, a reemplazar por los reales. dib = dibujo de app.js
const TIENDA = [
  { n: "Café tostado 250 g", p: 24000, d: "Para hacerlo en casa, sin hablar con nadie.", op: ["En grano", "Molido para filtro", "Molido para Volturno"], dib: "bolsa" },
  { n: "Remera Haters", p: 32000, op: ["S", "M", "L", "XL"], dib: "remera" },
  { n: "Taza del gato", p: 18000, dib: "taza" },
  { n: "Bolsa de tela", p: 15000, dib: "tote" }
];
// color de lo frío en el vaso 3D: [abajo, arriba]; si depende de la opción, una por opción
const FRIOS = {
  "Iced Latte": ["#ecd9bd", "#7d4a26"], "Iced Latte Especial": ["#ecd3ae", "#8a5129"], "Iced Americano": ["#3b1d0f", "#3b1d0f"],
  "Spanish Latte": ["#f5e8d2", "#94592e"], "Orange Espresso Tonic": ["#f39a1c", "#3d1c0d"], "Cold Brew Mango & Maracuyá": ["#f5b324", "#5c2e14"],
  "Matcha": { "Frío": ["#f2ecd8", "#739b3c"] }, "Matcha Saborizado": { "Durazno": ["#f6b680", "#739b3c"], "Frutilla": ["#ec8790", "#739b3c"] },
  "Banana Matcha Latte": ["#f6df90", "#739b3c"], "Jugo": { "Naranja": ["#f69a14", "#f69a14"], "Limonada": ["#f1ebb0", "#f1ebb0"], "Pomelada": ["#ee7b60", "#ee7b60"] },
  "Licuado": { "Banana": ["#f5e2a4", "#f5e2a4"], "Mango y maracuyá": ["#f6b02c", "#f6b02c"], "Frutilla": ["#e8747f", "#e8747f"], "Frutos rojos": ["#9c2f56", "#9c2f56"] },
  "Coca Flow": ["#2c130b", "#2c130b", "helado"]
};
const WHATSAPP = "5491164696946";
// medidor de mal humor, de menos a más. b = bebidas en orden de preferencia: [nombre, opción]; usa la primera que no esté agotada
const HUMOR = [
  { t: "Estás de buen humor. ¿Te sentís bien?", por: "Algo rosa, mientras dure.", b: [["Matcha Saborizado", "Frutilla"], ["Licuado", "Frutilla, Con leche"]] },
  { t: "Tolerás gente, pero de a uno.", por: "Dulce, para seguir siendo amable.", b: [["Iced Latte Especial", "Caramel"], ["Latte Especial", "Caramel"]] },
  { t: "Lo normal: te caen mal todos.", por: "Lo de siempre, con hielo.", b: [["Iced Latte"], ["Latte Doble"]] },
  { t: "Que nadie te dirija la palabra.", por: "Frío como tu saludo.", b: [["Iced Americano"], ["Americano"]] },
  { t: "Odio puro. Impecable.", por: "Corto, caliente y sin charla.", b: [["Café Pocillo"], ["Americano"]] }
];
// para acompañar: qué sugerir según lo que falta en el pedido, en orden; usa el primero que no esté agotado. [nombre, opción, foto]
const ACOMPANAR = {
  dulce: [["Croissant Relleno", "Avellana", "croissant"], ["Cookie Rellena", "Pistachio", "cookie"]],
  bebida: [["Iced Latte", null, "icedlatte"], ["Latte Especial", "Vainilla", "latte"]]
};
// minutos desde medianoche; índice = día (0 domingo)
const HORARIOS = [null, [420, 990], [420, 990], [420, 990], [420, 990], [420, 990], [420, 870]];
// días que no abren, año-mes-día (a confirmar con el café)
const FERIADOS = ["2026-12-25", "2027-01-01"];

// bebidas calientes dibujadas mientras no tengan foto: [alto de la taza, café, leche, espuma], en partes
const TAZAS = { "Café Pocillo": [.6, 1, 0, 0], "Cortado Pocillo": [.6, .72, .2, .08], "Americano": [.85, 1, 0, 0], "Cortado Jarrito": [.85, .6, .3, .1], "Flat White": [.85, .4, .5, .1], "Latte Regular": [.92, .28, .52, .2], "Lágrima Doble": [1, .12, .7, .18], "Latte Doble": [1, .36, .46, .18] };
const VASOS = { "Agua": ["#cfe3e6", "#dcecee"], "Gaseosa": ["#2c130b", "#4a2415"] };
// qué cuenta el local de sí mismo y las fotos de Instagram (DE EJEMPLO hasta conectar la cuenta)
const LOCAL = { bio: "Somos la esquina de Felipe Vallese y Helguera, en Flores. Café de especialidad desde las 7 de la mañana, para tomar acá o para llevar.",
  fotos: [["taza", "Un latte recién hecho"], ["avocado", "Tostón de palta con huevo y un latte"], ["matcha", "Matcha con hielo"], ["bagel", "Bagel con jamón crudo y un latte"], ["cookie", "Cookie rellena de pistacho"], ["iced", "Iced latte"]] };
const SELLOS = 10; // un sello por compra; al juntarlos, un café gratis
