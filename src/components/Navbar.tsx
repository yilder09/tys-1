"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Inicio", icon: "🏠" },
    { href: "/catalogo?categoria=tortas", label: "Tortas", icon: "🎂" },
    { href: "/catalogo?categoria=carnicos", label: "Cárnicos", icon: "🥩" },
    { href: "/catalogo?categoria=individual", label: "Paquete Individual", icon: "📦" },
    { href: "/catalogo?categoria=dulces", label: "Dulces", icon: "🍬" },
    { href: "/nosotros", label: "Nosotros", icon: "🤝" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md shadow-red-950/5 border-b border-red-100"
          : "bg-gradient-to-b from-black/25 via-black/10 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand / Logo TyS */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-900 via-red-700 to-amber-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-red-900/30 group-hover:scale-105 transition-transform">
            TyS
          </div>
          <div className="flex flex-col">
            <span className={`font-black tracking-tight text-xl leading-none transition-colors ${
              scrolled ? "text-red-950" : "text-gray-900 drop-shadow-sm"
            }`}>
              Tortas Y Snak&apos;s
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-red-700">
              Distribución desde 2010
            </span>
          </div>
        </Link>

        {/* Desktop Nav categories */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                scrolled
                  ? "text-gray-700 hover:text-red-800 hover:bg-red-50"
                  : "text-gray-800 hover:text-red-900 hover:bg-white/70 backdrop-blur-sm"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/catalogo"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-red-800 via-red-700 to-red-900 text-white text-xs font-bold px-4 py-2.5 rounded-full hover:opacity-95 shadow-md shadow-red-900/25 transition-all transform hover:-translate-y-0.5"
          >
            <ShoppingBag size={15} />
            <span>Catálogo Completo</span>
          </Link>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-xl text-red-950 bg-white/80 backdrop-blur-sm border border-red-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-lg border-b border-red-100 px-5 py-5 shadow-2xl flex flex-col gap-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-red-800 mb-1">
            Líneas de Producto
          </p>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl text-xs font-semibold text-gray-800 bg-red-50/50 hover:bg-red-100/70 hover:text-red-900 transition-colors border border-red-100"
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <Link
            href="/catalogo"
            onClick={() => setMenuOpen(false)}
            className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-red-800 to-red-900 text-white font-bold text-xs shadow-md"
          >
            🛍️ Ver Todo el Catálogo
          </Link>
        </div>
      )}
    </nav>
  );
}
