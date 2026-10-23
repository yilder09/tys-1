"use client";
import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartFloatingButton() {
  const { totalItems, setIsOpen } = useCart();

  if (totalItems === 0) return null;

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="fixed bottom-5 left-5 z-40 bg-gradient-to-r from-red-950 via-red-900 to-red-800 text-white px-4 py-3 rounded-2xl shadow-xl shadow-red-950/30 flex items-center gap-2.5 hover:scale-105 active:scale-95 transition-all cursor-pointer border border-amber-400/40 animate-in fade-in zoom-in duration-200"
      aria-label="Ver mi pedido"
    >
      <div className="relative">
        <ShoppingBag size={20} className="text-amber-300" />
        <span className="absolute -top-2.5 -right-2.5 bg-amber-400 text-red-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
          {totalItems}
        </span>
      </div>
      <div className="text-left hidden sm:block">
        <div className="text-xs font-black leading-none">Mi Pedido</div>
        <div className="text-[10px] text-amber-200/90 font-medium">Cotizar ({totalItems})</div>
      </div>
    </button>
  );
}
