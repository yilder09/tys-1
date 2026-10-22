"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-rose-100" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🍰</span>
          <span className="font-bold text-xl gradient-text group-hover:opacity-80 transition-opacity">
            Tortas Y Snak&apos;s
          </span>
        </Link>

        {/* Nav links desktop */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: "/", label: "Inicio" },
            { href: "/catalogo", label: "Catálogo" },
            { href: "/nosotros", label: "Nosotros" },
          ].map((item) => (            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-rose-950 hover:text-rose-700 transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-800 to-amber-700 transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/catalogo"
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-rose-800 to-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity shadow-md"
          >
            <ShoppingBag size={16} />
            Ver Productos
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-rose-900"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-rose-100 px-4 py-4 flex flex-col gap-4">
          {[
            { href: "/", label: "🏠 Inicio" },
            { href: "/catalogo", label: "🛍️ Catálogo" },
            { href: "/nosotros", label: "💖 Nosotros" },
          ].map((item) => (            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-rose-950 font-medium hover:text-rose-700 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
