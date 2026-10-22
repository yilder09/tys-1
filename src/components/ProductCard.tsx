"use client";
import Link from "next/link";
import Image from "next/image";
import { Star, Clock, Users } from "lucide-react";

interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  imagen: string;
  disponible: boolean;
  destacado: boolean;
  porciones: string;
}

interface ProductCardProps {
  producto: Producto;
}

export default function ProductCard({ producto }: ProductCardProps) {
  return (
    <div className="product-card bg-white rounded-3xl overflow-hidden shadow-md border border-rose-100 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={producto.imagen}
          alt={producto.nombre}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {producto.destacado && (
            <span className="bg-gradient-to-r from-rose-800 to-amber-700 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star size={11} fill="white" /> Destacado
            </span>
          )}
          {!producto.disponible && (
            <span className="bg-gray-800/70 text-white text-xs font-bold px-3 py-1 rounded-full">
              Agotado
            </span>
          )}
        </div>
        {/* Category tag */}
        <div className="absolute top-3 right-3">
          <span className="glass text-rose-900 text-xs font-semibold px-2 py-1 rounded-full capitalize">
            {producto.categoria}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-rose-950 mb-1 leading-tight">
          {producto.nombre}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-1">
          {producto.descripcion}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Users size={12} /> {producto.porciones} porciones
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> Pedido previo
          </span>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-between mt-auto">
          {producto.disponible ? (
            <button
              onClick={() => {
                const msg = encodeURIComponent(`Hola! Quiero pedir: ${producto.nombre} (${producto.porciones} porciones). ¿Me dan información?`);
                window.open(`https://wa.me/573123162831?text=${msg}`, "_blank");
              }}
              className="w-full bg-gradient-to-r from-rose-800 to-amber-700 text-white text-sm font-bold px-4 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-sm"
            >
              📱 Pedir por WhatsApp
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-gray-200 text-gray-400 text-sm font-bold px-4 py-2.5 rounded-full cursor-not-allowed"
            >
              Agotado
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
