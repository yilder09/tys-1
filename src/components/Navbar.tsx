"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fbf5f2]/95 backdrop-blur-md shadow-md shadow-red-950/10 border-b border-red-100/80 py-2.5"
          : "bg-[#fbf5f2]/85 backdrop-blur-sm border-b border-red-100/50 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo Oficial con Andrés Suárez */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-36 sm:w-44 flex items-center">
            <Image
              src="/logo-tys.png"
              alt="Tortas y Snak's - Andrés Suárez"
              fill
              className="object-contain object-left group-hover:scale-105 transition-transform"
              priority
            />
          </div>
        </Link>

        {/* Enlaces principales limpios */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-gray-800 hover:text-red-800 transition-colors relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-800 transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Acciones: Carrito y Contáctanos */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Botón Carrito */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative p-2.5 rounded-full bg-red-100/70 hover:bg-red-200/80 text-red-950 transition-colors cursor-pointer flex items-center justify-center border border-red-200"
            title="Ver mi pedido"
            aria-label="Abrir pedido"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-800 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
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
            <MessageCircle size={15} />
            <span>Contáctanos</span>
          </a>

          {/* Botón menú móvil */}
          <button
            className="md:hidden p-2 rounded-xl text-red-950 bg-red-100/60 border border-red-200 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {menuOpen && (
        <div className="md:hidden bg-[#fbf5f2] border-b border-red-100 px-6 py-5 shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-sm font-bold text-gray-800 hover:text-red-800 border-b border-red-100/60 flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-gray-400 text-xs">→</span>
            </Link>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              setIsOpen(true);
            }}
            className="w-full text-center py-2.5 rounded-xl bg-red-100 text-red-950 font-bold text-xs shadow-xs mt-1 flex items-center justify-center gap-2 cursor-pointer border border-red-200"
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
