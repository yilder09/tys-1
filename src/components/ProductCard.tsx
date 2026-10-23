"use client";
import Image from "next/image";
import { Star, Clock, PackageCheck } from "lucide-react";
import { Producto } from "@/lib/data";

interface ProductCardProps {
  producto: Producto;
}

export default function ProductCard({ producto }: ProductCardProps) {
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "tortas":
        return "🎂 Torta";
      case "individual":
        return "📦 Paquete Individual";
      case "dulces":
        return "🍬 Dulce / Snack";
      default:
        return "🍰 Repostería";
    }
  };

  return (
    <div className="product-card bg-[#fffdfc] rounded-3xl overflow-hidden shadow-xs border border-red-100/70 flex flex-col group hover:border-red-200 transition-all">
      {/* Imagen */}
      <div className="relative h-52 w-full overflow-hidden bg-red-50/50">
        <Image
          src={producto.imagen}
          alt={producto.nombre}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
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
          <span className="bg-[#fffdfc]/95 backdrop-blur-md text-red-950 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs border border-red-100/60">
            {getCategoryLabel(producto.categoria)}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-extrabold text-base text-gray-900 group-hover:text-red-800 transition-colors mb-1.5 leading-snug">
          {producto.nombre}
        </h3>
        <p className="text-xs text-gray-600 mb-4 line-clamp-2 leading-relaxed flex-1">
          {producto.descripcion}
        </p>

        {/* Presentación / Info */}
        <div className="flex items-center justify-between py-2 border-t border-b border-red-100/40 mb-4 text-[11px] text-gray-500 font-medium">
          <span className="flex items-center gap-1 text-red-900 font-semibold">
            <PackageCheck size={13} className="text-red-700" />
            {producto.porciones}
          </span>
          <span className="flex items-center gap-1 text-gray-500">
            <Clock size={12} />
            Entrega fresca
          </span>
        </div>

        {/* Botón WhatsApp */}
        <div className="mt-auto">
          {producto.disponible ? (
            <button
              onClick={() => {
                const msg = encodeURIComponent(
                  `Hola Tortas y Snak's! 👋 Me interesa pedir información / cotización del producto: *${producto.nombre}* (${producto.porciones} - Línea ${producto.categoria}). ¿Tienen disponibilidad para entrega?`
                );
                window.open(`https://wa.me/573123162831?text=${msg}`, "_blank");
              }}
              className="w-full bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:opacity-95 transition-all shadow-sm shadow-red-950/15 flex items-center justify-center gap-2 group-hover:shadow-md cursor-pointer"
            >
              <span>📱 Cotizar por WhatsApp</span>
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-gray-100 text-gray-400 text-xs font-bold py-2.5 px-4 rounded-xl cursor-not-allowed"
            >
              No disponible
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
