// Datos del catálogo de Tortas Y Snak's (TyS)
export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: "tortas" | "individual" | "dulces";
  imagen: string;
  disponible: boolean;
  destacado: boolean;
  porciones: string;
}

export const PRODUCTOS_EJEMPLO: Producto[] = [
  // ── TORTAS & PASTELES ──
  {
    id: "t1",
    nombre: "Torta de Chocolate Belga",
    descripcion: "Capas de bizcocho húmedo de chocolate belga, rellena con ganache y crema de chocolate semiamargo.",
    precio: 85000,
    categoria: "tortas",
    imagen: "/productos/torta_chocolate.jpg",
    disponible: true,
    destacado: true,
    porciones: "12-15 porciones",
  },
  {
    id: "t2",
    nombre: "Torta Tres Leches Tradicional",
    descripcion: "Esponjoso bizcocho empapado en el secreto de tres leches de la casa, coronado con crema chantilly y canela.",
    precio: 70000,
    categoria: "tortas",
    imagen: "/productos/tres_leches.jpg",
    disponible: true,
    destacado: true,
    porciones: "10-12 porciones",
  },
  {
    id: "t3",
    nombre: "Torta Genovesa de Frutos Rojos",
    descripcion: "Base suave y esponjosa humedecida en almíbar fino, rellena de compota de moras, fresas y arándanos frescos.",
    precio: 90000,
    categoria: "tortas",
    imagen: "/productos/torta_fresas.jpg",
    disponible: true,
    destacado: false,
    porciones: "12-14 porciones",
  },
  {
    id: "t4",
    nombre: "Torta Maracuyá Especial",
    descripcion: "Equilibrio cítrico perfecto con crema pastelera de maracuyá natural y glaseado brillante.",
    precio: 78000,
    categoria: "tortas",
    imagen: "/productos/torta_maracuya.jpg",
    disponible: true,
    destacado: true,
    porciones: "10-12 porciones",
  },
  {
    id: "t5",
    nombre: "Cheesecake de Frutos Rojos",
    descripcion: "Cremoso cheesecake horneado sobre base crujiente de galleta dorada y coulis artesanal de frutos del bosque.",
    precio: 82000,
    categoria: "tortas",
    imagen: "/productos/cheesecake.jpg",
    disponible: true,
    destacado: false,
    porciones: "10-12 porciones",
  },
  {
    id: "t6",
    nombre: "Torta de Zanahoria & Nuez",
    descripcion: "Bizcocho aromático especiado con canela y nueces crujientes, cubierto de frosting sedoso de queso crema.",
    precio: 75000,
    categoria: "tortas",
    imagen: "/productos/torta_zanahoria.jpg",
    disponible: true,
    destacado: false,
    porciones: "10-12 porciones",
  },

  // ── PAQUETE INDIVIDUAL (MOSTADOR & TIENDA) ──
  {
    id: "p1",
    nombre: "Ponqué Vainilla Casero Individual",
    descripcion: "Bizcocho esponjoso con sabor a mantequilla y vainilla natural en empaque individual sellado herméticamente.",
    precio: 3000,
    categoria: "individual",
    imagen: "/productos/torta_vainilla.jpg",
    disponible: true,
    destacado: true,
    porciones: "Individual (80g)",
  },
  {
    id: "p2",
    nombre: "Torta Marmolada en Blíster",
    descripcion: "Deliciosa combinación de vainilla y cacao puro en porción individual ideal para loncheras y tiendas.",
    precio: 3500,
    categoria: "individual",
    imagen: "/productos/pan_dulce.jpg",
    disponible: true,
    destacado: false,
    porciones: "Individual (90g)",
  },
  {
    id: "p3",
    nombre: "Brownie Fudgy Empaque Individual",
    descripcion: "Brownie concentrado de chocolate oscuro con nueces tostadas en envoltura protectora para máxima frescura.",
    precio: 4000,
    categoria: "individual",
    imagen: "/productos/brownie.jpg",
    disponible: true,
    destacado: true,
    porciones: "Individual (75g)",
  },
  {
    id: "p4",
    nombre: "Galletas de Avena & Miel (x4)",
    descripcion: "Galletas crujientes ricas en fibra con avena en hojuelas y miel pura de abejas. Pack resellable individual.",
    precio: 3200,
    categoria: "individual",
    imagen: "/productos/galleta.jpg",
    disponible: true,
    destacado: false,
    porciones: "Pack 4 unidades",
  },
  {
    id: "p5",
    nombre: "Muffins Chispas de Chocolate Individual",
    descripcion: "Esponjoso panquecito horneado con abundantes gotas de chocolate semiamargo en capastel protector.",
    precio: 3500,
    categoria: "individual",
    imagen: "/productos/muffin.jpg",
    disponible: true,
    destacado: false,
    porciones: "Individual (85g)",
  },

  // ── DULCES & SNACKS ──
  {
    id: "d1",
    nombre: "Alfajores de Arequipe Casero (x6)",
    descripcion: "Masa suave de maicena que se deshace en la boca, rellenos con abundante arequipe tradicional y coco rallado.",
    precio: 22000,
    categoria: "dulces",
    imagen: "/productos/snack_dulce.jpg",
    disponible: true,
    destacado: true,
    porciones: "Caja x6 unidades",
  },
  {
    id: "d2",
    nombre: "Macarons Franceses Surtidos (x12)",
    descripcion: "Elegante caja con 12 macarons en sabores de frutos rojos, chocolate, pistacho, limón y caramelo salado.",
    precio: 45000,
    categoria: "dulces",
    imagen: "/productos/caja_surtida.jpg",
    disponible: true,
    destacado: false,
    porciones: "Caja x12 unidades",
  },
  {
    id: "d3",
    nombre: "Cupcakes Red Velvet & Frutos Rojos (x6)",
    descripcion: "Bizcochitos rojos aterciopelados con relleno de coulis y tope cremoso de queso crema artesanal.",
    precio: 32000,
    categoria: "dulces",
    imagen: "/productos/cupcake.jpg",
    disponible: true,
    destacado: false,
    porciones: "Caja x6 unidades",
  },
  {
    id: "d4",
    nombre: "Donuts Glaseadas Surtidas (x12)",
    descripcion: "Rosquillas esponjosas cubiertas de chocolate, vainilla y caramelo crocante con chispas de colores.",
    precio: 38000,
    categoria: "dulces",
    imagen: "/productos/dona.jpg",
    disponible: true,
    destacado: false,
    porciones: "Caja x12 unidades",
  },
];

export const CATEGORIAS = [
  { id: "todos", nombre: "Todos los Productos", emoji: "🍰" },
  { id: "tortas", nombre: "Tortas & Pasteles", emoji: "🎂" },
  { id: "individual", nombre: "Paquete Individual", emoji: "📦" },
  { id: "dulces", nombre: "Dulces & Snacks", emoji: "🍬" },
];

export function formatPrecio(precio: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(precio);
}
