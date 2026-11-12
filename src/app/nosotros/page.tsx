import Image from "next/image";
import Link from "next/link";
import { Truck, Heart, Star, ShieldCheck, MapPin, Phone, Award, Users } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function NosotrosPage() {
  return (
    <div className="min-h-screen pt-28 sm:pt-28 bg-[#fbf5f2] dark:bg-[#0f0305] text-[#1c0608] dark:text-[#fde8e8] transition-colors duration-300">
      {/* ── HERO CON TRANSICIÓN SUAVE ── */}
      <section className="relative bg-gradient-to-br from-red-950 via-red-900 to-red-800 dark:from-[#110103] dark:via-[#42040c] dark:to-[#1f0206] py-20 px-4 text-white text-center overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider mb-6">
            <Award size={14} className="text-amber-400" />
            Distribución Tienda a Tienda desde 2010
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight tracking-tight">
            Sobre Nosotros
          </h1>
          <p className="text-red-100/90 text-base md:text-xl leading-relaxed max-w-2xl mx-auto font-medium">
            Conoce la historia, el equipo y la logística detrás de <strong>Tortas y Snak&apos;s</strong>.
          </p>
        </div>

        {/* Degradado suave para fundir con el fondo cálido */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#fbf5f2] dark:from-[#0f0305] to-transparent pointer-events-none" />
      </section>

      {/* ── FUNDADOR & HISTORIA ── */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl p-8 shadow-xl border border-red-100/80 dark:border-red-900/60 flex flex-col items-center justify-center text-center">
              <div className="mb-6 flex justify-center">
                <BrandLogo size="lg" />
              </div>
              <div className="w-12 h-1 bg-red-800 rounded-full mb-4" />
              <h3 className="text-xl font-black text-gray-950 dark:text-white">Andrés Suárez</h3>
              <p className="text-red-800 dark:text-amber-400 font-bold text-xs uppercase tracking-wider mb-2">Fundador & Director General</p>
              <p className="text-xs text-gray-500 dark:text-red-200/70 leading-relaxed max-w-xs">
                Liderando la visión de abastecimiento confiable, cercanía con el tendero y calidad de producto artesanal desde 2010.
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <span className="text-red-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest">
              Nuestra Trayectoria
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white mt-2 mb-6">
              Más de 14 Años Creciendo Junto al Tendero Local
            </h2>
            <p className="text-gray-700 dark:text-red-100 leading-relaxed text-sm sm:text-base mb-4">
              En el año <strong>2010</strong>, de la mano de su fundador <strong>Andrés Suárez</strong>, nació <strong>Tortas y Snak&apos;s</strong> con un propósito claro: eliminar las barreras de intermediación y llevar productos de repostería artesanal y snacks de alta demanda directamente hasta las puertas de las tiendas de barrio y minimercados.
            </p>
            <p className="text-gray-600 dark:text-red-200/70 leading-relaxed text-sm mb-6">
              A lo largo de más de una década, consolidamos una oferta comercial sólida y rentable: <strong>tortas completas artesanales</strong> para fechas especiales y una selecta línea de <strong>paquetes individuales sellados herméticamente</strong> (ponqués, galletas, brownies), garantizando siempre frescura, excelente margen de ganancia y entregas periódicas confiables.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-red-100/60 dark:border-red-950/60">
              <div>
                <div className="text-2xl font-black text-red-900 dark:text-amber-400">+14 Años</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">De experiencia en el sector</div>
              </div>
              <div>
                <div className="text-2xl font-black text-red-900 dark:text-amber-400">100% Directo</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Entrega directa al mostrador</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NUESTRA FLOTA DE DISTRIBUCIÓN (IMÁGENES REALES) ── */}
      <section className="py-20 px-4 bg-[#f8efeb]/60 dark:bg-[#150407]/70 border-t border-b border-red-100/60 dark:border-red-950/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-red-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest">
              Logística Propia
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white mt-2">
              Nuestra Flota de Distribución Tienda a Tienda 🚚🏍️
            </h2>
            <p className="text-gray-600 dark:text-red-200/80 text-sm mt-3 leading-relaxed">
              Contamos con vehículos propios debidamente identificados para garantizar que cada pedido llegue en óptimas condiciones de frescura y puntualidad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Camioneta de Reparto */}
            <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl overflow-hidden border border-red-100/80 dark:border-red-900/60 shadow-xs group hover:shadow-xl transition-all">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                <Image
                  src="/flota-camioneta.jpg"
                  alt="Camioneta de reparto Tortas y Snak's - Andrés Suárez"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-900/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    🚐 Unidad de Gran Volumen
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-gray-950 dark:text-white mb-2">
                  Camioneta de Ruta Mayorista
                </h3>
                <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed mb-4">
                  Acondicionada para el abastecimiento de rutas principales, transporte protegido de bandejas de paquetes individuales, tortas completas y surtido mayorista para comercios.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-red-800 dark:text-amber-400">
                  <Truck size={16} />
                  <span>Rutas periódicas semanales a comercios</span>
                </div>
              </div>
            </div>

            {/* Motocicleta de Despacho */}
            <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl overflow-hidden border border-red-100/80 dark:border-red-900/60 shadow-xs group hover:shadow-xl transition-all">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                <Image
                  src="/flota-moto.jpg"
                  alt="Motocicleta de despacho rápido Tortas y Snak's - Andrés Suárez"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-900/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    🏍️ Unidad de Despacho Ágil
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-gray-950 dark:text-white mb-2">
                  Motocicleta de Entrega Rápida
                </h3>
                <p className="text-xs text-gray-600 dark:text-red-200/70 leading-relaxed mb-4">
                  Nuestra unidad ágil para reposición inmediata de mercancía, visitas comerciales para toma de pedidos y entregas exprés para pedidos particulares y de última hora.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-red-800 dark:text-amber-400">
                  <Truck size={16} />
                  <span>Cobertura rápida y asistencia a tiendas aliadas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPROMISO CON EL CLIENTE ── */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-8 rounded-3xl bg-[#fffdfc] dark:bg-[#1a0508] border border-red-100/70 dark:border-red-900/50 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mx-auto mb-4 text-xl">
              🎂
            </div>
            <h4 className="font-bold text-base text-gray-900 dark:text-white mb-2">Recetas Tradicionales</h4>
            <p className="text-xs text-gray-500 dark:text-red-200/70 leading-relaxed">
              Elaboramos cada producto con ingredientes de primera para que tus clientes siempre vuelvan por más.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#fffdfc] dark:bg-[#1a0508] border border-red-100/70 dark:border-red-900/50 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mx-auto mb-4 text-xl">
              🤝
            </div>
            <h4 className="font-bold text-base text-gray-900 dark:text-white mb-2">Respaldo Directo</h4>
            <p className="text-xs text-gray-500 dark:text-red-200/70 leading-relaxed">
              Atención directa y personalizada con Andrés Suárez y su equipo comercial.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#fffdfc] dark:bg-[#1a0508] border border-red-100/70 dark:border-red-900/50 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-amber-400 flex items-center justify-center mx-auto mb-4 text-xl">
              📦
            </div>
            <h4 className="font-bold text-base text-gray-900 dark:text-white mb-2">Entregas Puntuales</h4>
            <p className="text-xs text-gray-500 dark:text-red-200/70 leading-relaxed">
              Compromiso de entrega en los días pactados para que tu mostrador no sufra desabastecimiento.
            </p>
          </div>
        </div>

        {/* Banner de Contacto */}
        <div className="mt-16 bg-gradient-to-r from-red-950 via-red-900 to-red-800 text-white p-8 sm:p-12 rounded-3xl text-center shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            ¿Quieres ser parte de nuestras rutas de distribución?
          </h3>
          <p className="text-red-100 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            Escríbenos directamente para registrar tu tienda o coordinar un pedido para tu evento o negocio.
          </p>
          <a
            href="https://wa.me/573123162831?text=Hola%20Andr%C3%A9s%20Su%C3%A1rez%20y%20Tortas%20y%20Snak's!%20Deseo%20informaci%C3%B3n%20para%20vender%20sus%20productos%20en%20mi%20tienda"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 text-red-950 font-black px-8 py-3.5 rounded-full text-xs sm:text-sm hover:from-amber-300 hover:to-amber-400 transition-all shadow-lg cursor-pointer"
          >
            <span>Hablar con Andrés Suárez por WhatsApp</span>
            <Phone size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
