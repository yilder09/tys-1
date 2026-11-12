"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  MessageCircle, 
  ShoppingBag, 
  Sun, 
  Moon, 
  Home, 
  Cake, 
  Users, 
  Sparkles,
  ChevronRight
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import BrandLogo from "@/components/BrandLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, setIsOpen } = useCart();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Inicio", icon: Home },
    { href: "/catalogo", label: "Catálogo", icon: Cake },
    { href: "/nosotros", label: "Sobre Nosotros", icon: Users },
  ];

  return (
    <>
      {/* ── BARRA SUPERIOR CONDENSADA Y ELEGANTE ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
          scrolled
            ? "bg-[#fbf5f2]/95 dark:bg-[#140306]/95 backdrop-blur-md shadow-md shadow-red-950/10 border-b border-red-100/80 dark:border-red-950/70 py-2"
            : "bg-[#fbf5f2]/90 dark:bg-[#140306]/90 backdrop-blur-sm border-b border-red-100/50 dark:border-red-950/40 py-2 sm:py-2.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Oficial Compacto */}
          <Link href="/" className="group flex-shrink-0 active:scale-98 transition-transform">
            <BrandLogo size="sm" inverted={theme === "dark"} />
          </Link>

          {/* Menú Central Condensado en Píldora (Escritorio) */}
          <div className="hidden md:flex items-center gap-1 bg-red-100/50 dark:bg-red-950/40 px-3 py-1.5 rounded-full border border-red-200/60 dark:border-red-900/50 shadow-inner">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-red-950 to-red-800 text-white shadow-xs"
                      : "text-gray-700 dark:text-red-100 hover:text-red-900 dark:hover:text-amber-400 hover:bg-red-200/40 dark:hover:bg-red-900/30"
                  }`}
                >
                  <Icon size={13} className={isActive ? "text-amber-300" : ""} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Acciones Rápidas a la Derecha */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Selector de Modo Claro / Oscuro */}
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 rounded-full bg-red-100/80 dark:bg-red-950/70 hover:bg-red-200 dark:hover:bg-red-900 text-red-950 dark:text-amber-300 transition-colors cursor-pointer border border-red-200 dark:border-red-900/60 active:scale-95"
              title={theme === "dark" ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
              aria-label="Alternar tema"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Botón Carrito */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-full bg-red-100/80 dark:bg-red-950/70 hover:bg-red-200 dark:hover:bg-red-900 text-red-950 dark:text-red-200 transition-colors cursor-pointer flex items-center justify-center border border-red-200 dark:border-red-900/60 active:scale-95"
              title="Ver mi pedido"
              aria-label="Abrir pedido"
            >
              <ShoppingBag size={15} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-800 dark:bg-amber-400 dark:text-red-950 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Botón Contáctanos (Escritorio) */}
            <a
              href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20hacer%20una%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white text-xs font-bold px-4 py-2 rounded-full hover:opacity-95 shadow-md shadow-red-950/20 transition-all active:scale-98"
            >
              <MessageCircle size={13} />
              <span>Contáctanos</span>
            </a>

            {/* Botón Desplegable Menú Móvil */}
            <button
              className="md:hidden p-2 rounded-xl text-red-950 dark:text-red-200 bg-red-100/80 dark:bg-red-950/70 border border-red-200 dark:border-red-900/60 cursor-pointer active:scale-95 flex items-center gap-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span className="text-[11px] font-bold pr-1">{menuOpen ? "Cerrar" : "Menú"}</span>
            </button>
          </div>
        </div>

        {/* ── MODAL CENTRADO DESPLEGABLE MÓVIL (MUCHO MÁS VISIBLE Y CÓMODO) ── */}
        {menuOpen && (
          <div className="md:hidden px-4 pt-2 pb-5 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl p-5 border border-red-200/80 dark:border-red-900/60 shadow-2xl flex flex-col gap-2.5 max-w-sm mx-auto">
              <div className="text-center pb-2 border-b border-red-100 dark:border-red-950/60">
                <span className="text-[10px] font-black uppercase text-red-800 dark:text-amber-400 tracking-wider">
                  Navegación Rápida TyS
                </span>
              </div>

              {navLinks.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-extrabold transition-all active:scale-98 ${
                      isActive
                        ? "bg-gradient-to-r from-red-950 to-red-800 text-white shadow-md shadow-red-950/20"
                        : "bg-red-50/50 dark:bg-red-950/30 text-gray-800 dark:text-red-100 hover:bg-red-100/60 border border-red-100/50 dark:border-red-950/40"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} className={isActive ? "text-amber-300" : "text-red-800 dark:text-amber-400"} />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight size={14} className="opacity-60" />
                  </Link>
                );
              })}

              <button
                onClick={() => {
                  setMenuOpen(false);
                  setIsOpen(true);
                }}
                className="w-full py-3 rounded-2xl bg-amber-400 text-red-950 font-black text-xs shadow-md mt-1 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <ShoppingBag size={15} />
                <span>Ver Mi Pedido ({totalItems})</span>
              </button>

              <a
                href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20hacer%20una%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center py-3 rounded-2xl bg-gradient-to-r from-red-950 to-red-800 text-white font-black text-xs shadow-md flex items-center justify-center gap-2 active:scale-98"
              >
                <MessageCircle size={15} />
                <span>Hablar con Andrés por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ── BARRA FLOTANTE INFERIOR CENTRADA PARA CELULAR (ACCESO AL PULGAR) ── */}
      <div className="md:hidden fixed bottom-3 left-4 right-4 z-40 max-w-sm mx-auto">
        <div className="bg-[#fffdfc]/95 dark:bg-[#140306]/95 backdrop-blur-xl border border-red-200/80 dark:border-red-900/70 shadow-2xl rounded-full px-4 py-2 flex items-center justify-around shadow-red-950/20">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all active:scale-90 ${
                  isActive
                    ? "text-red-900 dark:text-amber-400 font-black scale-105"
                    : "text-gray-500 dark:text-red-200/70 hover:text-red-800"
                }`}
              >
                <Icon size={18} className={isActive ? "text-red-800 dark:text-amber-400" : ""} />
                <span className="text-[10px] mt-0.5">{item.label}</span>
              </Link>
            );
          })}

          {/* Carrito en barra inferior */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex flex-col items-center justify-center py-1 px-3 rounded-full text-gray-500 dark:text-red-200/70 hover:text-red-800 transition-all active:scale-90 cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-800 dark:bg-amber-400 text-white dark:text-red-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5">Pedido</span>
          </button>
        </div>
      </div>
    </>
  );
}
