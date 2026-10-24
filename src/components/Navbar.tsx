"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, ShoppingBag, Sun, Moon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import BrandLogo from "@/components/BrandLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/catalogo", label: "Catálogo" },
    { href: "/nosotros", label: "Sobre Nosotros" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? "bg-[#fbf5f2]/95 dark:bg-[#140306]/95 backdrop-blur-md shadow-md shadow-red-950/10 border-b border-red-100/80 dark:border-red-950/70 py-2.5"
          : "bg-[#fbf5f2]/85 dark:bg-[#140306]/85 backdrop-blur-sm border-b border-red-100/50 dark:border-red-950/40 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo Oficial Modernizado con Andrés Suárez */}
        <Link href="/" className="group flex-shrink-0">
          <BrandLogo size="md" inverted={theme === "dark"} />
        </Link>

        {/* Enlaces principales limpios */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-gray-800 dark:text-red-100 hover:text-red-800 dark:hover:text-amber-400 transition-colors relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-800 dark:bg-amber-400 transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Acciones: Modo Oscuro, Carrito y Contáctanos */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Botón Modo Oscuro / Claro */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-red-100/70 dark:bg-red-950/60 hover:bg-red-200/80 dark:hover:bg-red-900/80 text-red-950 dark:text-amber-300 transition-colors cursor-pointer border border-red-200 dark:border-red-900/60"
            title={theme === "dark" ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
            aria-label="Alternar tema"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Botón Carrito */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative p-2.5 rounded-full bg-red-100/70 dark:bg-red-950/60 hover:bg-red-200/80 dark:hover:bg-red-900/80 text-red-950 dark:text-red-200 transition-colors cursor-pointer flex items-center justify-center border border-red-200 dark:border-red-900/60"
            title="Ver mi pedido"
            aria-label="Abrir pedido"
          >
            <ShoppingBag size={17} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-800 dark:bg-amber-400 dark:text-red-950 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </button>

          {/* Botón Contáctanos */}
          <a
            href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20hacer%20una%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-full hover:opacity-95 shadow-md shadow-red-950/20 transition-all transform hover:-translate-y-0.5"
          >
            <MessageCircle size={14} />
            <span>Contáctanos</span>
          </a>

          {/* Botón menú móvil */}
          <button
            className="md:hidden p-2 rounded-xl text-red-950 dark:text-red-200 bg-red-100/60 dark:bg-red-950/60 border border-red-200 dark:border-red-900/60 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {menuOpen && (
        <div className="md:hidden bg-[#fbf5f2] dark:bg-[#150407] border-b border-red-100 dark:border-red-950/80 px-6 py-5 shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-sm font-bold text-gray-800 dark:text-red-100 hover:text-red-800 dark:hover:text-amber-400 border-b border-red-100/60 dark:border-red-950/50 flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-gray-400 dark:text-gray-500 text-xs">→</span>
            </Link>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              setIsOpen(true);
            }}
            className="w-full text-center py-2.5 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-950 dark:text-red-100 font-bold text-xs shadow-xs mt-1 flex items-center justify-center gap-2 cursor-pointer border border-red-200 dark:border-red-900/60"
          >
            <ShoppingBag size={15} />
            <span>Ver Mi Pedido ({totalItems})</span>
          </button>
          <a
            href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20hacer%20una%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-red-950 to-red-800 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
          >
            <MessageCircle size={15} />
            <span>Contáctanos por WhatsApp</span>
          </a>
        </div>
      )}
    </nav>
  );
}
