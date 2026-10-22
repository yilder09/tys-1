"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, PhoneCall, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
          ? "bg-white/95 backdrop-blur-md shadow-md shadow-red-950/10 border-b border-red-100 py-2.5"
          : "bg-white/90 backdrop-blur-sm border-b border-red-50 py-3"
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
          <a
            href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20hacer%20una%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-gray-800 hover:text-red-800 transition-colors relative py-1 group"
          >
            Contáctanos
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-800 transition-all group-hover:w-full" />
          </a>
        </div>

        {/* Botón de acción WhatsApp directo */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Quiero%20solicitar%20un%20pedido%20o%20visita"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-full hover:opacity-95 shadow-md shadow-red-950/20 transition-all transform hover:-translate-y-0.5"
          >
            <PhoneCall size={14} />
            <span>312 316 2831</span>
          </a>

          {/* Botón menú móvil */}
          <button
            className="md:hidden p-2 rounded-xl text-red-950 bg-red-50 border border-red-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-red-100 px-6 py-5 shadow-2xl flex flex-col gap-3">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-sm font-bold text-gray-800 hover:text-red-800 border-b border-gray-100 flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-gray-400 text-xs">→</span>
            </Link>
          ))}
          <a
            href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Deseo%20informaci%C3%B3n"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="py-2.5 text-sm font-bold text-red-800 border-b border-gray-100 flex items-center justify-between"
          >
            <span>📱 Contáctanos por WhatsApp</span>
            <span className="text-red-800 text-xs">→</span>
          </a>

          <Link
            href="/catalogo"
            onClick={() => setMenuOpen(false)}
            className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-red-950 to-red-800 text-white font-bold text-xs shadow-md mt-2 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={15} />
            <span>Ver Catálogo Completo</span>
          </Link>
        </div>
      )}
    </nav>
  );
}
