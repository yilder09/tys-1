"use client";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Award, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-red-950 via-[#450a0a] to-[#2b0507] text-white border-t border-red-900/40 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <div className="relative h-14 w-48 mb-4 bg-[#fffdfc] rounded-2xl p-2 inline-block">
              <Image
                src="/logo-tys.png"
                alt="Tortas y Snak's - Andrés Suárez"
                fill
                className="object-contain p-1"
              />
            </div>
            <p className="text-red-100/80 text-xs sm:text-sm leading-relaxed max-w-md mb-4">
              Distribución tienda a tienda de tortas artesanales, ponqués en paquete individual y repostería tradicional desde 2010. Fundado y dirigido por <strong>Andrés Suárez</strong>.
            </p>
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
              <Award size={15} />
              <span>Garantía de sabor y puntualidad en cada entrega</span>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs text-red-100/90 font-medium">
              <li>
                <Link href="/" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ArrowRight size={12} /> Inicio
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ArrowRight size={12} /> Catálogo Oficial
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <ArrowRight size={12} /> Sobre Nosotros
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/573123162831"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors flex items-center gap-1"
                >
                  <ArrowRight size={12} /> Contáctanos
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto Directo */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-4">
              Atención Comercial
            </h4>
            <div className="space-y-3 text-xs text-red-100/90">
              <div className="flex items-start gap-2">
                <Phone size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Línea de Atención</div>
                  <div>Atención y asesoría comercial directa</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Modelo de Entrega</div>
                  <div>Rutas Tienda a Tienda directas</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="pt-8 border-t border-red-900/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-red-200/60 gap-4">
          <p>© 2026 Tortas y Snak&apos;s — Andrés Suárez. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="hover:text-amber-300 transition-colors">
              Panel Administrativo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
