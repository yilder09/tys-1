"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  MessageCircle, 
  ShoppingBag, 
  Sun, 
  Moon, 
  Home, 
  Cake, 
  Users 
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import BrandLogo from "@/components/BrandLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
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
    { href: "/nosotros", label: "Nosotros", icon: Users },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? "bg-[#fbf5f2]/95 dark:bg-[#140306]/95 backdrop-blur-md shadow-md shadow-red-950/10 border-b border-red-100/80 dark:border-red-950/70 py-1.5 sm:py-2"
          : "bg-[#fbf5f2]/90 dark:bg-[#140306]/90 backdrop-blur-sm border-b border-red-100/50 dark:border-red-950/40 py-2 sm:py-2.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Fila Principal Superior */}
        <div className="flex items-center justify-between">
          {/* Logo Oficial Compacto */}
          <Link href="/" className="group flex-shrink-0 active:scale-98 transition-transform">
            <BrandLogo size="sm" inverted={theme === "dark"} />
          </Link>

          {/* Menú Central Condensado en Píldora (Visible en Escritorio) */}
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

            {/* Botón Contáctanos por WhatsApp */}
            <a
              href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20hacer%20una%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white text-xs font-bold px-3.5 sm:px-4 py-2 rounded-full hover:opacity-95 shadow-md shadow-red-950/20 transition-all active:scale-98"
            >
              <MessageCircle size={13} />
              <span className="hidden sm:inline">Contáctanos</span>
            </a>
          </div>
        </div>

        {/* Fila Secundaria Centrada en Móvil (Píldora Cómoda y Totalmente Visible en la Parte Superior) */}
        <div className="md:hidden flex justify-center pt-2 pb-0.5">
          <div className="inline-flex items-center gap-1 bg-red-100/60 dark:bg-red-950/50 p-1 rounded-full border border-red-200/70 dark:border-red-900/60 shadow-xs max-w-full">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all active:scale-95 ${
                    isActive
                      ? "bg-gradient-to-r from-red-950 to-red-800 text-white shadow-xs scale-102"
                      : "text-gray-700 dark:text-red-100 hover:text-red-900"
                  }`}
                >
                  <Icon size={12} className={isActive ? "text-amber-300" : "text-red-800 dark:text-amber-400"} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
