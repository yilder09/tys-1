"use client";
import Link from "next/link";
import { ArrowRight, Star, Heart, Truck } from "lucide-react";
import { PRODUCTOS_EJEMPLO } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

const DESTACADOS = PRODUCTOS_EJEMPLO.filter((p) => p.destacado).slice(0, 4);

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-rose-200 rounded-full px-4 py-2 text-sm font-medium text-rose-900 mb-6 shadow-sm">
            <Star size={14} fill="#e85d9b" className="text-rose-700" />
            Repostería artesanal desde 2018
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="gradient-text">Sabores que</span>
            <br />
            <span className="text-rose-950">enamoran 🍰</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Distribuimos nuestros productos directamente a tiendas desde 2010.
            Tortas, snacks y delicias artesanales con entrega tienda a tienda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-800 to-amber-700 text-white font-bold px-8 py-4 rounded-full text-lg hover:opacity-90 transition-opacity shadow-lg shadow-rose-300/40"
            >
              Ver Catálogo <ArrowRight size={20} />
            </Link>
            <a
              href="https://wa.me/573123162831"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-rose-900 font-bold px-8 py-4 rounded-full text-lg hover:bg-rose-50 transition-colors border border-rose-200 shadow-sm"
            >
              📱 Pedir por WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-sm mx-auto">
            {[
              { value: "500+", label: "Pedidos" },
              { value: "2010", label: "Desde" },
              { value: "4.9 ⭐", label: "Calificación" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-extrabold gradient-text">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-rose-500 animate-bounce">
          <span className="text-xs font-medium">Explora</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-pink-400 to-transparent" />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <Heart className="text-rose-700" size={32} />, title: "Hecho con amor", desc: "Cada producto es elaborado con ingredientes frescos y recetas artesanales desde 2010." },
            { icon: <Star className="text-amber-600" size={32} fill="#b45309" />, title: "Calidad garantizada", desc: "Usamos materias primas de primera para ofrecerte siempre el mejor sabor." },
            { icon: <Truck className="text-violet-600" size={32} />, title: "Distribución tienda a tienda", desc: "Llevamos nuestros productos directamente a tu tienda. Cobertura en toda la ciudad." },
          ].map((f) => (
            <div
              key={f.title}
              className="p-8 rounded-3xl border border-rose-100 hover:border-rose-200 hover:shadow-lg hover:shadow-pink-50 transition-all"
            >
              <div className="flex justify-center mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg text-rose-950 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DESTACADOS ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-rose-700 font-semibold text-sm uppercase tracking-wider">Distribución tienda a tienda</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-rose-950 mt-2">
              Productos Destacados ✨
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTACADOS.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 text-rose-800 font-bold hover:text-rose-900 transition-colors group"
            >
              Ver todo el catálogo
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-rose-800 to-amber-700 rounded-3xl p-12 text-white shadow-xl shadow-rose-300/30">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            ¿Tienes una tienda? 🏪
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Llevamos nuestros productos directamente a tu negocio. Distribución tienda a tienda con años de experiencia desde 2010.
          </p>
          <a
            href="https://wa.me/573123162831?text=Hola!%20Quiero%20hacer%20un%20pedido%20personalizado"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-rose-800 font-bold px-8 py-4 rounded-full text-lg hover:bg-rose-50 transition-colors shadow-md"
          >
            📱 Cotizar ahora
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-rose-950 text-pink-200 py-10 px-4 text-center">
        <div className="text-2xl mb-2">🍰</div>
        <p className="font-bold text-white text-lg mb-1">Tortas Y Snak&apos;s</p>
        <p className="text-sm mb-4">Distribución tienda a tienda · Desde 2010</p>
        <div className="flex justify-center gap-6 text-sm">
          <Link href="/catalogo" className="hover:text-white transition-colors">Catálogo</Link>
          <Link href="/admin" className="hover:text-white transition-colors">Admin</Link>
          <a href="https://wa.me/573123162831" className="hover:text-white transition-colors">WhatsApp</a>
        </div>
        <p className="mt-6 text-xs text-rose-500">© 2024 Tortas Y Snak&apos;s. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
