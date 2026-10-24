"use client";
import Link from "next/link";
import { Phone, MapPin, Award, ArrowRight, Clock, ShieldCheck, HeartHandshake, Sparkles, MessageCircle, Truck } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="w-full min-w-full relative overflow-hidden bg-gradient-to-br from-red-950 via-[#3a060b] to-[#220306] text-white border-t border-red-900/50 pt-14 pb-10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── BANNER DE VALOR & CONFIANZA ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-12 mb-12 border-b border-red-900/50">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center flex-shrink-0">
              <Award size={20} />
            </div>
            <div>
              <div className="text-xs font-black text-white">Desde 2010</div>
              <div className="text-[10px] text-red-200/80">14+ Años de Experiencia</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-red-400/20 text-red-300 flex items-center justify-center flex-shrink-0">
              <Truck size={20} />
            </div>
            <div>
              <div className="text-xs font-black text-white">Flota Propia</div>
              <div className="text-[10px] text-red-200/80">Camioneta & Moto de Ruta</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <div className="text-xs font-black text-white">Empaque Hermético</div>
              <div className="text-[10px] text-red-200/80">Frescura y Larga Duración</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-red-400/20 text-red-300 flex items-center justify-center flex-shrink-0">
              <HeartHandshake size={20} />
            </div>
            <div>
              <div className="text-xs font-black text-white">Trato Directo</div>
              <div className="text-[10px] text-red-200/80">Con Andrés Suárez</div>
            </div>
          </div>
        </div>

        {/* ── CUADRÍCULA PRINCIPAL (4 COLUMNAS ENRIQUECIDAS) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Columna 1: Marca y Misión */}
          <div className="space-y-4">
            <BrandLogo size="md" inverted={true} />
            <p className="text-red-100/80 text-xs leading-relaxed">
              Empresa líder en distribución directa tienda a tienda de repostería artesanal, tortas completas para celebraciones y paquetes individuales sellados para mostrador.
            </p>
            <div className="pt-2 text-xs text-amber-300 font-bold flex items-center gap-2">
              <Sparkles size={14} />
              <span>Garantía de sabor y puntualidad en cada entrega</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-red-200/90 pt-1">
              <Clock size={14} className="text-amber-400 flex-shrink-0" />
              <span>Lun a Sáb: 7:00 AM – 6:00 PM</span>
            </div>
          </div>

          {/* Columna 2: Catálogo y Líneas */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-4 pb-1 border-b border-red-900/40">
              Nuestras Especialidades
            </h4>
            <ul className="space-y-2.5 text-xs text-red-100/90 font-medium">
              <li>
                <Link href="/catalogo?categoria=tortas" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ArrowRight size={12} className="text-amber-400" />
                  <span>Tortas Artesanales (Chocolate, 3 Leches)</span>
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=individual" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ArrowRight size={12} className="text-amber-400" />
                  <span>Ponqués en Blíster Individual</span>
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=individual" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ArrowRight size={12} className="text-amber-400" />
                  <span>Brownies Fudgy & Galletas de Avena</span>
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=dulces" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ArrowRight size={12} className="text-amber-400" />
                  <span>Alfajores de Arequipe & Macarons</span>
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="hover:text-amber-300 transition-colors flex items-center gap-1.5 text-amber-300 font-bold pt-1">
                  <ArrowRight size={12} />
                  <span>Ver todo el Catálogo Oficial →</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Logística Tienda a Tienda */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-4 pb-1 border-b border-red-900/40">
              Distribución y Rutas
            </h4>
            <ul className="space-y-2.5 text-xs text-red-100/90">
              <li className="flex items-start gap-2">
                <Truck size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <span><strong>Rutas semanales:</strong> Entrega directa a tu mostrador sin costo de intermediarios.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <span><strong>Margen para el comerciante:</strong> Precios mayoristas por volumen que impulsan tu negocio.</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <span><strong>Cobertura local:</strong> Consulta la ruta de tu barrio o sector por WhatsApp.</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto Comercial */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-4 pb-1 border-b border-red-900/40">
              Atención Directa
            </h4>
            <div className="space-y-3.5 text-xs text-red-100/90">
              <div>
                <div className="text-[10px] uppercase font-bold text-amber-400/90">Director & Fundador</div>
                <div className="font-bold text-white text-sm">Andrés Suárez</div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-amber-400/90">Línea Oficial WhatsApp</div>
                <a
                  href="https://wa.me/573123162831"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-amber-300 transition-colors flex items-center gap-1.5 text-sm"
                >
                  <Phone size={14} className="text-amber-400" />
                  <span>+57 312 316 2831</span>
                </a>
              </div>
              <a
                href="https://wa.me/573123162831?text=Hola%20Andr%C3%A9s%20Su%C3%A1rez!%20Quiero%20solicitar%20asesor%C3%ADa%20comercial"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-red-950 font-black transition-all shadow-md text-xs cursor-pointer"
              >
                <MessageCircle size={15} />
                <span>Chat Directo en WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── BARRA INFERIOR DE COPYRIGHT ── */}
        <div className="pt-8 border-t border-red-900/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-red-200/70 gap-4">
          <p>© 2026 <strong>Tortas y Snak&apos;s</strong> — Andrés Suárez. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Inicio
            </Link>
            <Link href="/catalogo" className="hover:text-amber-300 transition-colors">
              Catálogo
            </Link>
            <Link href="/nosotros" className="hover:text-amber-300 transition-colors">
              Nosotros
            </Link>
            <Link href="/admin" className="hover:text-amber-300 transition-colors text-amber-400 font-bold">
              Panel Administrativo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
