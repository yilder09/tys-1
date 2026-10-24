"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

const WA_NUMBER = "573123162831";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateCantidad, removeItem, clearCart, totalItems } = useCart();
  const [nombreCliente, setNombreCliente] = useState("");
  const [notas, setNotas] = useState("");

  if (!isOpen) return null;

  const handleEnviarWhatsApp = () => {
    if (items.length === 0) return;

    let mensaje = `¡Hola Tortas y Snak's! 👋\n`;
    if (nombreCliente.trim()) {
      mensaje += `Soy *${nombreCliente.trim()}*.\n`;
    }
    mensaje += `Quiero solicitar la cotización / pedido de los siguientes productos de su catálogo:\n\n`;

    items.forEach((item, index) => {
      const p = item.producto;
      mensaje += `${index + 1}. *${p.nombre}* (${p.porciones})\n`;
      mensaje += `   • Cantidad: *${item.cantidad}*\n`;
      mensaje += `   • Línea: ${p.categoria.toUpperCase()}\n\n`;
    });

    mensaje += `📦 *Total de artículos:* ${totalItems}\n`;

    if (notas.trim()) {
      mensaje += `📝 *Notas o fecha requerida:* ${notas.trim()}\n`;
    }

    mensaje += `\n¿Me confirman disponibilidad y valor para coordinar la entrega? Muchas gracias.`;

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Fondo oscuro traslúcido */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fbf5f2] dark:bg-[#150407] shadow-2xl flex flex-col border-l border-red-200/80 dark:border-red-950/80 text-gray-900 dark:text-red-100 animate-in slide-in-from-right duration-300">
          {/* Header del Carrito */}
          <div className="p-5 bg-gradient-to-r from-red-950 via-red-900 to-red-800 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <ShoppingBag size={18} className="text-amber-300" />
              </div>
              <div>
                <h2 className="font-black text-base tracking-tight leading-tight">
                  Mi Pedido TyS
                </h2>
                <p className="text-[11px] text-amber-200/90 font-medium">
                  {totalItems} {totalItems === 1 ? "artículo seleccionado" : "artículos seleccionados"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Cerrar pedido"
            >
              <X size={20} />
            </button>
          </div>

          {/* Lista de Productos */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500 dark:text-gray-400">
                <div className="w-16 h-16 rounded-full bg-red-100/70 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mb-4 text-3xl">
                  🛒
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base mb-1">Tu lista está vacía</h3>
                <p className="text-xs text-gray-500 dark:text-red-200/70 mb-6 max-w-xs">
                  Añade tortas, ponqués en paquete individual o dulces desde el catálogo para armar tu cotización.
                </p>
                <Link
                  href="/catalogo"
                  onClick={() => setIsOpen(false)}
                  className="bg-red-800 hover:bg-red-900 text-white font-bold text-xs px-6 py-2.5 rounded-full transition-colors shadow-md"
                >
                  Explorar Catálogo
                </Link>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between pb-2 border-b border-red-100/80 dark:border-red-950/60 text-xs">
                  <span className="font-bold text-gray-700 dark:text-red-200">Productos seleccionados:</span>
                  <button
                    onClick={clearCart}
                    className="text-red-700 dark:text-amber-400 hover:text-red-900 dark:hover:text-amber-300 text-[11px] font-semibold hover:underline cursor-pointer"
                  >
                    Vaciar todo
                  </button>
                </div>

                {items.map(({ producto, cantidad }) => (
                  <div
                    key={producto.id}
                    className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-2xl p-3 border border-red-100/80 dark:border-red-900/60 shadow-xs flex items-center gap-3"
                  >
                    {/* Miniatura */}
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-red-50 dark:bg-red-950/40 flex-shrink-0">
                      <Image
                        src={producto.imagen}
                        alt={producto.nombre}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Datos */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">
                        {producto.nombre}
                      </h4>
                      <p className="text-[11px] text-gray-500 dark:text-red-200/70 mb-2 truncate">
                        {producto.porciones}
                      </p>

                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateCantidad(producto.id, cantidad - 1)}
                          className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-red-950/80 hover:bg-red-100 text-gray-700 dark:text-red-200 hover:text-red-800 flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Disminuir"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-black w-6 text-center text-gray-900 dark:text-white">
                          {cantidad}
                        </span>
                        <button
                          onClick={() => updateCantidad(producto.id, cantidad + 1)}
                          className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-red-950/80 hover:bg-red-100 text-gray-700 dark:text-red-200 hover:text-red-800 flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Aumentar"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Botón eliminar */}
                    <button
                      onClick={() => removeItem(producto.id)}
                      className="p-2 text-gray-400 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                      title="Eliminar producto"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Formulario y Botón de Envío */}
          {items.length > 0 && (
            <div className="p-4 bg-[#fffdfc] dark:bg-[#180407] border-t border-red-100/80 dark:border-red-950/80 space-y-3 shadow-lg">
              <div>
                <label className="text-[11px] font-bold text-gray-700 dark:text-red-200 block mb-1">
                  Tu Nombre o Nombre de tu Tienda:
                </label>
                <input
                  type="text"
                  value={nombreCliente}
                  onChange={(e) => setNombreCliente(e.target.value)}
                  placeholder="Ej: Tienda La 40 / Carlos Pérez"
                  className="w-full text-xs px-3.5 py-2 rounded-xl border border-red-200/80 dark:border-red-900/60 focus:outline-none focus:border-red-700 bg-white dark:bg-[#120305] dark:text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-700 dark:text-red-200 block mb-1">
                  Fecha o Notas Adicionales (Opcional):
                </label>
                <input
                  type="text"
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Ej: Para el sábado en la mañana"
                  className="w-full text-xs px-3.5 py-2 rounded-xl border border-red-200/80 dark:border-red-900/60 focus:outline-none focus:border-red-700 bg-white dark:bg-[#120305] dark:text-white"
                />
              </div>

              <button
                onClick={handleEnviarWhatsApp}
                className="w-full bg-gradient-to-r from-red-950 via-red-800 to-red-700 hover:from-red-900 hover:to-red-600 text-white font-bold py-3.5 px-4 rounded-2xl shadow-md shadow-red-950/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm active:scale-98"
              >
                <MessageCircle size={17} />
                <span>Enviar Pedido por WhatsApp ({totalItems})</span>
              </button>

              <p className="text-[10px] text-center text-gray-400 dark:text-gray-500">
                Se abrirá WhatsApp con el resumen de tus productos listos para cotizar.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
