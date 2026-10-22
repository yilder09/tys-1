// Datos del catálogo de Tortas Y Snak's (TyS)
export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: "tortas" | "carnicos" | "individual" | "dulces";
  imagen: string;
  disponible: boolean;
  destacado: boolean;
  porciones: string;
}

export const PRODUCTOS_EJEMPLO: Producto[] = [
  // ── TORTAS ──
  {
    id: "t1",
    nombre: "Torta de Chocolate Belga",
    descripcion: "Capas de bizcocho húmedo de chocolate belga, rellena con ganache y crema de chocolate semiamargo.",
    precio: 85000,
    categoria: "tortas",
    imagen: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5994?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    disponible: true,
    destacado: false,
    porciones: "10-12 porciones",
  },

  // ── PRODUCTOS CÁRNICOS ──
  {
    id: "c1",
    nombre: "Salchichón Cervecero Especial TyS",
    descripcion: "Elaborado con cortes selectos de cerdo y res con condimentos tradicionales. Ideal para venta fraccionada en tiendas.",
    precio: 36000,
    categoria: "carnicos",
    imagen: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    disponible: true,
    destacado: true,
    porciones: "Barra 1000g",
  },
  {
    id: "c2",
    nombre: "Jamón Artesanal Selección",
    descripcion: "Jamón cocido bajo en grasa con sabor ahumado suave. Excelente rendimiento para sandwiches y desayunos de barrio.",
    precio: 42000,
    categoria: "carnicos",
    imagen: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
    disponible: true,
    destacado: true,
    porciones: "Bloque 1200g",
  },
  {
    id: "c3",
    nombre: "Chorizo Casero Gourmet (x6)",
    descripcion: "Chorizos artesanales con 100% pulpa de cerdo, hierbas frescas y toque justo de pimentón. Sin excesos de grasa.",
    precio: 24000,
    categoria: "carnicos",
    imagen: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=600&q=80",
    disponible: true,
    destacado: false,
    porciones: "Pack x6 uds (600g)",
  },
  {
    id: "c4",
    nombre: "Morcilla Tradicional Campesina (x6)",
    descripcion: "Receta típica de la abuela con arroz, arveja verde, especias y hierbabuena fresca. Calidad garantizada para tu mostrador.",
    precio: 22000,
    categoria: "carnicos",
    imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    disponible: true,
    destacado: false,
    porciones: "Pack x6 uds",
  },

  // ── PAQUETE INDIVIDUAL ──
  {
    id: "p1",
    nombre: "Ponqué Vainilla Casero Individual",
    descripcion: "Bizcocho esponjoso con sabor a mantequilla y vainilla natural en empaque individual sellado herméticamente.",
    precio: 3000,
    categoria: "individual",
    imagen: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1617805090820-1cf7ba5e2e49?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80",
    disponible: true,
    destacado: false,
    porciones: "Pack 4 unidades",
  },

  // ── DULCES & POSTRES ──
  {
    id: "d1",
    nombre: "Alfajores de Arequipe Casero (x6)",
    descripcion: "Masa suave de maicena que se deshace en la boca, rellenos con abundante arequipe tradicional y coco rallado.",
    precio: 22000,
    categoria: "dulces",
    imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&q=80",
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
    imagen: "https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?w=600&q=80",
    disponible: true,
    destacado: false,
    porciones: "Caja x12 unidades",
  },
];

export const CATEGORIAS = [
  { id: "todos", nombre: "Todos los Productos", emoji: "🍽️" },
  { id: "tortas", nombre: "Tortas", emoji: "🎂" },
  { id: "carnicos", nombre: "Productos Cárnicos", emoji: "🥩" },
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
