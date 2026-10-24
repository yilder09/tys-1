"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Star, Heart, Truck, ShieldCheck, Flame, Sparkles, Award } from "lucide-react";
import { PRODUCTOS_EJEMPLO, CATEGORIAS, Producto } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_EJEMPLO);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tys_admin_products");
      if (saved) {
        setProductos(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const destacados = productos.filter((p) => p.destacado);

  const lineasProducto = [
    {
      id: "tortas",
      titulo: "Tortas & Pasteles",
      emoji: "🎂",
      desc: "Tortas artesanales para eventos, cumpleaños y celebraciones. Chocolate Belga, Tres Leches, Genovesa y Maracuyá.",
      href: "/catalogo?categoria=tortas",
      color: "from-red-950 to-red-800",
    },
    {
      id: "individual",
      titulo: "Paquete Individual",
      emoji: "📦",
      desc: "Ponqués caseros, tortas en blíster y brownies con empaque hermético listos para exhibir en tu mostrador.",
      href: "/catalogo?categoria=individual",
      color: "from-red-900 to-red-700",
    },
    {
      id: "dulces",
      titulo: "Dulces & Snacks",
      emoji: "🍬",
      desc: "Alfajores de arequipe tradicional, macarons franceses, cupcakes y donas para surtir con calidad garantizada.",
      href: "/catalogo?categoria=dulces",
      color: "from-red-800 to-amber-700",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fbf5f2] dark:bg-[#0f0305] text-[#1c0608] dark:text-[#fde8e8] transition-colors duration-300">
      {/* ── HERO IMPONENTE ROJO TyS ── */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-[#700b1a] to-red-900 dark:from-[#110103] dark:via-[#42040c] dark:to-[#1f0206] text-white pt-24 pb-20 px-4">
        {/* Glows y elementos decorativos de fondo */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Badge de trayectoria con Andrés Suárez */}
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

          <p className="text-base sm:text-lg md:text-xl text-red-100/90 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Abastecemos tiendas, minimercados y hogares con lo mejor en <strong>tortas artesanales, paquetes individuales de alta rotación y repostería tradicional</strong> con entregas periódicas directas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/catalogo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-black px-8 py-4 rounded-full text-base shadow-xl shadow-amber-950/40 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              Explorar Catálogo <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Me%20gustar%C3%ADa%20recibir%20el%20cat%C3%A1logo%20y%20precios%20para%20distribuci%C3%B3n"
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
              <div className="text-2xl sm:text-3xl font-black text-white">Directo</div>
              <div className="text-[11px] text-red-200/80 uppercase font-semibold">A tu Tienda</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-300">100%</div>
              <div className="text-[11px] text-red-200/80 uppercase font-semibold">Artesanal</div>
            </div>
          </div>
        </div>

        {/* Suave degradado inferior adaptado a modo claro y oscuro */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#fbf5f2] dark:from-[#0f0305] to-transparent pointer-events-none" />
      </section>

      {/* ── LÍNEAS DE PRODUCTO ── */}
      <section className="py-16 sm:py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-red-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest">
            Nuestra Especialidad
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white mt-2">
            Líneas de Repostería y Snacks
          </h2>
          <p className="text-gray-600 dark:text-red-200/80 text-sm mt-3 leading-relaxed">
            Diseñadas tanto para el consumo familiar como para el tendero que busca alta rotación, empaque higiénico y excelente margen de ganancia.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {lineasProducto.map((linea) => (
            <Link
              key={linea.id}
              href={linea.href}
              className="group relative bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl p-7 border border-red-100/70 dark:border-red-900/50 shadow-xs hover:shadow-xl dark:hover:border-red-700/60 transition-all flex flex-col justify-between overflow-hidden hover:-translate-y-1"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${linea.color}`} />
              <div>
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
                  {linea.emoji}
                </span>
                <h3 className="text-lg font-black text-gray-900 dark:text-white group-hover:text-red-800 dark:group-hover:text-amber-400 transition-colors mb-2">
                  {linea.titulo}
                </h3>
                <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed">
                  {linea.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1 text-xs font-bold text-red-800 dark:text-amber-400 group-hover:text-red-950 dark:group-hover:text-amber-300">
                <span>Ver productos</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="py-16 px-4 bg-[#f8efeb]/60 dark:bg-[#150407]/70 border-t border-b border-red-100/60 dark:border-red-950/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-red-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-wider">
                Recomendados TyS
              </span>
              <h2 className="text-3xl font-black text-gray-950 dark:text-white mt-1">
                Productos Estrella de la Semana
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 text-sm font-bold text-red-800 dark:text-amber-400 hover:text-red-950 dark:hover:text-amber-300 hover:underline"
            >
              Ver todo el catálogo en detalle <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destacados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PILARES DE NEGOCIO (DISTRIBUCIÓN DESDE 2010) ── */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 rounded-3xl bg-[#fffdfc] dark:bg-[#1a0508] border border-red-100/70 dark:border-red-900/50 shadow-xs hover:border-red-300 dark:hover:border-red-700/60 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
              🚚
            </div>
            <h3 className="font-black text-lg text-gray-950 dark:text-white mb-2">Entrega Tienda a Tienda</h3>
            <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed">
              Rutas periódicas directas a tu local comercial. No tienes que desplazarte a plazas mayoristas.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#fffdfc] dark:bg-[#1a0508] border border-red-100/70 dark:border-red-900/50 shadow-xs hover:border-red-300 dark:hover:border-red-700/60 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
              🍰
            </div>
            <h3 className="font-black text-lg text-gray-950 dark:text-white mb-2">Frescura & Alta Rotación</h3>
            <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed">
              Empaques individuales herméticos de larga duración y tortas recién horneadas para venta rápida.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#fffdfc] dark:bg-[#1a0508] border border-red-100/70 dark:border-red-900/50 shadow-xs hover:border-red-300 dark:hover:border-red-700/60 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
              ⭐
            </div>
            <h3 className="font-black text-lg text-gray-950 dark:text-white mb-2">Respaldo de Andrés Suárez</h3>
            <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed">
              Más de 14 años de seriedad, cumplimiento y trato cercano con cada comerciante aliado.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
