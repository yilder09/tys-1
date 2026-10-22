"use client";
import Link from "next/link";
import { ArrowRight, Star, Heart, Truck, ShieldCheck, Flame, Sparkles } from "lucide-react";
import { PRODUCTOS_EJEMPLO, CATEGORIAS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

const DESTACADOS = PRODUCTOS_EJEMPLO.filter((p) => p.destacado);

export default function Home() {
  const lineasProducto = [
    {
      id: "tortas",
      titulo: "Tortas & Pasteles",
      emoji: "🎂",
      desc: "Tortas artesanales para eventos, cumpleaños y celebraciones. Chocolate Belga, Tres Leches y más.",
      href: "/catalogo?categoria=tortas",
      color: "from-red-950 to-red-800",
    },
    {
      id: "carnicos",
      titulo: "Productos Cárnicos",
      emoji: "🥩",
      desc: "Salchichón cervecero, jamón cocido, chorizos y morcilla para mostrador y tienda de barrio.",
      href: "/catalogo?categoria=carnicos",
      color: "from-red-900 to-red-700",
    },
    {
      id: "individual",
      titulo: "Paquete Individual",
      emoji: "📦",
      desc: "Ponqués, brownies y galletas con empaque individual hermético listos para exhibir y vender.",
      href: "/catalogo?categoria=individual",
      color: "from-red-800 to-amber-700",
    },
    {
      id: "dulces",
      titulo: "Dulces & Snacks",
      emoji: "🍬",
      desc: "Alfajores de arequipe, macarons, cupcakes y delicias para surtir con calidad garantizada.",
      href: "/catalogo?categoria=dulces",
      color: "from-red-900 to-amber-800",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* ── HERO IMPONENTE ROJO TyS ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-[#700b1a] to-red-900 text-white pt-24 pb-16 px-4">
        {/* Glows y elementos decorativos de fondo */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Badge de trayectoria */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 mb-8 shadow-inner">
            <Flame size={14} className="text-amber-400" />
            Tortas y Snak&apos;s • Andrés Suárez • Distribución Tienda a Tienda desde 2010
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 leading-tight tracking-tight text-white drop-shadow-md">
            El Sabor y la Variedad que tu{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-white">
              Negocio Necesita
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-red-100/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Abastecemos tiendas, minimercados y negocios con lo mejor en <strong>tortas, productos cárnicos, paquetes individuales y repostería artesanal</strong> sin intermediarios.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/catalogo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-black px-8 py-4 rounded-full text-base shadow-xl shadow-amber-950/40 transition-all transform hover:-translate-y-0.5"
            >
              Explorar Catálogo Completo <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/573123162831?text=Hola%20Tortas%20Y%20Snak's!%20Me%20gustar%C3%ADa%20recibir%20el%20cat%C3%A1logo%20y%20precios%20para%20distribuci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold px-8 py-4 rounded-full text-base border border-white/25 transition-all"
            >
              📱 Contactar por WhatsApp
            </a>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-4">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-300">+14 Años</div>
              <div className="text-[11px] text-red-200/80 uppercase font-semibold">Desde 2010</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-2xl sm:text-3xl font-black text-white">4 Líneas</div>
              <div className="text-[11px] text-red-200/80 uppercase font-semibold">De Producto</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-300">100%</div>
              <div className="text-[11px] text-red-200/80 uppercase font-semibold">Garantía Fresca</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LÍNEAS DE PRODUCTO (VARIACIONES DE BARRA Y CATÁLOGO) ── */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-red-800 font-extrabold text-xs uppercase tracking-widest">
            Nuestra Oferta Comercial
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-950 mt-2">
            Variantes para Cada Necesidad
          </h2>
          <p className="text-gray-600 text-sm mt-3 leading-relaxed">
            Diseñamos soluciones tanto para el consumo familiar como para el tendero que busca alta rotación y rentabilidad en su estante.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lineasProducto.map((linea) => (
            <Link
              key={linea.id}
              href={linea.href}
              className="group relative bg-white rounded-3xl p-6 border border-red-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden hover:-translate-y-1"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${linea.color}`} />
              <div>
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
                  {linea.emoji}
                </span>
                <h3 className="text-lg font-black text-gray-900 group-hover:text-red-800 transition-colors mb-2">
                  {linea.titulo}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {linea.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1 text-xs font-bold text-red-800 group-hover:text-red-950">
                <span>Ver productos</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="py-16 px-4 bg-white/70 border-t border-b border-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-red-800 font-extrabold text-xs uppercase tracking-wider">
                Recomendados TyS
              </span>
              <h2 className="text-3xl font-black text-gray-950 mt-1">
                Productos Estrella de la Semana
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 text-sm font-bold text-red-800 hover:text-red-950 hover:underline"
            >
              Ver todo el catálogo en detalle <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTACADOS.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PILARES DE NEGOCIO (DISTRIBUCIÓN DESDE 2010) ── */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 rounded-3xl bg-white border border-red-100 shadow-sm hover:border-red-300 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-800 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
              🚚
            </div>
            <h3 className="font-black text-lg text-gray-950 mb-2">Entrega Tienda a Tienda</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Rutas periódicas directas a tu local comercial. No tienes que desplazarte a plazas mayoristas.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-red-100 shadow-sm hover:border-red-300 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-800 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
              🥩
            </div>
            <h3 className="font-black text-lg text-gray-950 mb-2">Línea Cárnica & Repostería</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Un solo proveedor para los productos de mayor rotación: embutidos de calidad y panadería/pastelería fresca.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-red-100 shadow-sm hover:border-red-300 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-800 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
              ⭐
            </div>
            <h3 className="font-black text-lg text-gray-950 mb-2">Respaldo desde 2010</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Más de una década de seriedad y cumplimiento con nuestros clientes y tenderos aliados.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
