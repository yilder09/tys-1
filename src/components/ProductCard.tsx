"use client";
import Image from "next/image";
import { Star, Clock, PackageCheck, Plus, MessageCircle, Check } from "lucide-react";
import { Producto, formatPrecio } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  producto: Producto;
}

export default function ProductCard({ producto }: ProductCardProps) {
  const { addItem } = useCart();
  const [agregado, setAgregado] = useState(false);

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "tortas":
        return "🎂 Torta";
      case "individual":
        return "📦 Individual";
      case "dulces":
        return "🍬 Snack";
      default:
        return "🍰 Repostería";
    }
  };

  const handleAgregar = () => {
    addItem(producto, 1);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  };

  const handlePedirDirecto = () => {
    const msg = encodeURIComponent(
      `Hola Tortas y Snak's! 👋 Me interesa cotizar directamente el producto: *${producto.nombre}* (${producto.porciones}). ¿Qué valor y disponibilidad manejan para entrega?`
    );
    window.open(`https://wa.me/573123162831?text=${msg}`, "_blank");
  };

  return (
    <div className="product-card bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl overflow-hidden shadow-xs border border-red-100/70 dark:border-red-900/50 flex flex-col group hover:border-red-200 dark:hover:border-red-700/60 transition-all hover:shadow-lg">
      {/* Imagen con altura responsiva */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-red-50/50 dark:bg-red-950/30">
        <Image
          src={producto.imagen}
          alt={producto.nombre}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

        {/* Badges superiores */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {producto.destacado && (
            <span className="bg-gradient-to-r from-red-800 to-amber-600 text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Star size={10} fill="white" /> Destacado
            </span>
          )}
          {!producto.disponible && (
            <span className="bg-black/75 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
              Agotado temporalmente
            </span>
          )}
        </div>

        {/* Categoría badge */}
        <div className="absolute top-3 right-3">
          <span className="bg-[#fffdfc]/95 dark:bg-[#120305]/90 backdrop-blur-md text-red-950 dark:text-red-200 text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs border border-red-100/60 dark:border-red-900/40">
            {getCategoryLabel(producto.categoria)}
          </span>
        </div>
      </div>

      {/* Contenido con espaciado ergonómico */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <h3 className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-red-800 dark:group-hover:text-amber-400 transition-colors leading-snug line-clamp-1">
            {producto.nombre}
          </h3>
          <span className="text-[11px] font-bold text-red-800 dark:text-amber-400 bg-red-100/70 dark:bg-red-950/70 px-2.5 py-0.5 rounded-full whitespace-nowrap border border-red-200/50 dark:border-red-900/50">
            Cotizar
          </span>
        </div>

        <p className="text-xs text-gray-600 dark:text-red-200/80 mb-3 sm:mb-4 line-clamp-2 leading-relaxed flex-1">
          {producto.descripcion}
        </p>

        {/* Presentación / Info */}
        <div className="flex items-center justify-between py-2 border-t border-b border-red-100/40 dark:border-red-950/60 mb-3 sm:mb-4 text-[11px] text-gray-500 dark:text-gray-400 font-medium">
          <span className="flex items-center gap-1 text-red-900 dark:text-amber-300 font-semibold">
            <PackageCheck size={13} className="text-red-700 dark:text-amber-400" />
            {producto.porciones}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            Entrega fresca
          </span>
        </div>

        {/* Botones de Acción */}
        <div className="mt-auto">
          {producto.disponible ? (
            <div className="flex items-center gap-2">
              <button
                onClick={handleAgregar}
                className="flex-1 bg-gradient-to-r from-red-950 via-red-800 to-red-700 hover:from-red-900 hover:to-red-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              >
                {agregado ? (
                  <>
                    <Check size={14} className="text-amber-300" />
                    <span>¡Agregado!</span>
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Agregar a Cotización</span>
                  </>
                )}
              </button>

              <button
                onClick={handlePedirDirecto}
                title="Pedir solo este producto por WhatsApp"
                className="p-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/40 hover:bg-red-100/70 dark:hover:bg-red-900/50 text-red-800 dark:text-amber-300 transition-colors cursor-pointer active:scale-95"
                aria-label="Pedir directo por WhatsApp"
              >
                <MessageCircle size={16} />
              </button>
            </div>
          ) : (
            <button
              disabled
              className="w-full bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 text-xs font-bold py-2.5 px-4 rounded-xl cursor-not-allowed"
            >
              No disponible
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
