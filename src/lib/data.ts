// Definición de tipos y categorías de Tortas Y Snak's (TyS)
// Los productos se gestionan de forma dinámica desde la base de datos (Supabase / API).

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: "tortas" | "individual" | "dulces";
  imagen: string;
  disponible: boolean;
  destacado: boolean;
  porciones: string;
}

export const CATEGORIAS = [
  { id: "todos", nombre: "Todos los Productos", emoji: "🍰" },
  { id: "tortas", nombre: "Tortas", emoji: "🎂" },
  { id: "individual", nombre: "Porcionados & Mantecadas", emoji: "📦" },
  { id: "dulces", nombre: "Dulces & Snacks", emoji: "🍬" },
];
