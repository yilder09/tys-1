"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Star, Heart, Truck, ShieldCheck, Flame, Sparkles, Award } from "lucide-react";
import { PRODUCTOS_EJEMPLO, CATEGORIAS, Producto } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_EJEMPLO);

  useEffect(() => {
    // 1. Carga inicial rápida desde caché local
    let localTimestamp = 0;
    try {
      const saved = localStorage.getItem("tys_admin_products");
      const ts = localStorage.getItem("tys_admin_timestamp");
      if (ts) localTimestamp = Number(ts);
      if (saved) {
        setProductos(JSON.parse(saved));
      }
    } catch {}

    // 2. Sincronización en segundo plano con la API del servidor (para cualquier visitante)
    fetch("/api/productos")
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.productos) && data.productos.length > 0) {
          const serverTimestamp = Number(data.timestamp || 0);
          if (serverTimestamp >= localTimestamp || localTimestamp === 0) {
            setProductos(data.productos);
            try {
              localStorage.setItem("tys_admin_products", JSON.stringify(data.productos));
              if (serverTimestamp > 0) {
                localStorage.setItem("tys_admin_timestamp", String(serverTimestamp));
              }
            } catch {}
          }
        }
      })
      .catch(() => {});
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
      desc: "Ponqués caseros, tortas en blíster y brownies con empaque hermético listos para exhibir en el mostrador de tu tienda.",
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
      {/* ── HERO IMPONENTE ROJO TyS (ESPACIADO PERFECTO CON NAVBAR) ── */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-[#700b1a] to-red-900 dark:from-[#110103] dark:via-[#42040c] dark:to-[#1f0206] text-white pt-32 sm:pt-32 pb-16 sm:pb-20 px-4">
        {/* Glows y elementos decorativos de fondo */}
        <div className="absolute top-10 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-4xl mx-auto w-full">
          {/* Badge de trayectoria con Andrés Suárez */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-300 mb-6 sm:mb-8 shadow-inner max-w-full text-center">
            <Flame size={13} className="text-amber-400 flex-shrink-0" />
            <span className="truncate sm:whitespace-normal">Tortas y Snak&apos;s • Andrés Suárez • Desde 2010</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 leading-tight tracking-tight text-white drop-shadow-md">
            El Sabor y la Variedad que tu{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-white block sm:inline">
              Negocio Necesita
            </span>
          </h1>

          <p className="text-xs sm:text-base md:text-lg text-red-100/90 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed font-medium px-2">
            Abastecemos tiendas, minimercados y hogares con lo mejor en <strong>tortas artesanales, paquetes individuales de alta rotación y repostería tradicional</strong> con entregas periódicas directas.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full max-w-md mx-auto sm:max-w-none">
            <Link
              href="/catalogo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-red-950 font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base shadow-xl shadow-amber-950/40 transition-all transform hover:-translate-y-0.5 active:scale-98 cursor-pointer"
            >
              Explorar Catálogo <ArrowRight size={17} />
            </Link>
            <a
              href="https://wa.me/573123162831?text=Hola%20Tortas%20y%20Snak's!%20Me%20gustar%C3%ADa%20recibir%20el%20cat%C3%A1logo%20y%20precios%20para%20distribuci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base border border-white/25 transition-all active:scale-98"
            >
              📱 Contactar por WhatsApp
            </a>
          </div>

          {/* Stats Bar */}
          <div className="mt-10 sm:mt-16 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:p-4">
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-black text-amber-300">+14 Años</div>
              <div className="text-[10px] sm:text-[11px] text-red-200/80 uppercase font-semibold">Desde 2010</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-xl sm:text-3xl font-black text-white">Directo</div>
              <div className="text-[10px] sm:text-[11px] text-red-200/80 uppercase font-semibold">A tu Tienda</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-black text-amber-300">100%</div>
              <div className="text-[10px] sm:text-[11px] text-red-200/80 uppercase font-semibold">Artesanal</div>
            </div>
          </div>
        </div>

        {/* Suave degradado inferior adaptado a modo claro y oscuro */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#fbf5f2] dark:from-[#0f0305] to-transparent pointer-events-none" />
      </section>

      {/* ── LÍNEAS DE PRODUCTO (ESPACIADO LIMPIO EN MÓVIL) ── */}
      <section className="py-12 sm:py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-red-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest">
            Nuestra Especialidad
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-gray-950 dark:text-white mt-2">
            Líneas de Repostería y Snacks
          </h2>
          <p className="text-gray-600 dark:text-red-200/80 text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed px-2">
            Diseñadas tanto para el consumo familiar como para el tendero que busca alta rotación, empaque higiénico y excelente margen de ganancia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {lineasProducto.map((linea) => (
            <Link
              key={linea.id}
              href={linea.href}
              className="group relative bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl p-6 sm:p-7 border border-red-100/70 dark:border-red-900/50 shadow-xs hover:shadow-xl dark:hover:border-red-700/60 transition-all flex flex-col justify-between overflow-hidden hover:-translate-y-1 active:scale-98"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${linea.color}`} />
              <div>
                <span className="text-3xl sm:text-4xl mb-3 sm:mb-4 block group-hover:scale-110 transition-transform">
                  {linea.emoji}
                </span>
                <h3 className="text-base sm:text-lg font-black text-gray-900 dark:text-white group-hover:text-red-800 dark:group-hover:text-amber-400 transition-colors mb-2">
                  {linea.titulo}
                </h3>
                <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed">
                  {linea.desc}
                </p>
              </div>

              <div className="mt-5 sm:mt-6 flex items-center gap-1 text-xs font-bold text-red-800 dark:text-amber-400 group-hover:text-red-950 dark:group-hover:text-amber-300">
                <span>Ver productos</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="py-12 sm:py-16 px-4 bg-[#f8efeb]/60 dark:bg-[#150407]/70 border-t border-b border-red-100/60 dark:border-red-950/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4">
            <div>
              <span className="text-red-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-wider">
                Recomendados TyS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white mt-1">
                Productos Estrella de la Semana
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-800 dark:text-amber-400 hover:text-red-950 dark:hover:text-amber-300 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {destacados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECCIÓN BENEFICIOS PARA TENDEROS ── */}
      <section className="py-12 sm:py-20 px-4 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-red-950 via-red-900 to-red-800 dark:from-[#150306] dark:via-[#360309] dark:to-[#1a0205] rounded-3xl p-6 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-[10px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Ventajas Comerciales
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
              ¿Tienes una Tienda, Panadería o Cafetería?
            </h2>
            <p className="text-xs sm:text-base text-red-100/90 mb-6 sm:mb-8 leading-relaxed">
              Don Andrés Suárez y su equipo te ofrecen rutas de entrega semanales directas en Mosquera y Bogotá, precios preferenciales por docena, producto siempre fresco y reposición garantizada.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                <Truck size={20} className="text-amber-400 flex-shrink-0" />
                <span className="text-xs font-bold">Entrega directa en tu negocio</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                <ShieldCheck size={20} className="text-amber-400 flex-shrink-0" />
                <span className="text-xs font-bold">Empaque hermético higiénico</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                <Award size={20} className="text-amber-400 flex-shrink-0" />
                <span className="text-xs font-bold">Margen de ganancia atractivo</span>
              </div>
            </div>

            <a
              href="https://wa.me/573123162831?text=Hola%20Andr%C3%A9s!%20Tengo%20un%20negocio%20y%20deseo%20conocer%20precios%20de%20distribuci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-red-950 font-black px-6 sm:px-8 py-3.5 rounded-full text-xs sm:text-sm shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-98"
            >
              Solicitar Visita Comercial por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
