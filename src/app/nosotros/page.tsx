import { Truck, Heart, Star, MapPin, Clock, Users, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function NosotrosPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-rose-800 to-amber-700 py-20 px-4 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🍰</div>
          <div className="absolute top-20 right-20 text-6xl">🎂</div>
          <div className="absolute bottom-10 left-1/4 text-7xl">🧁</div>
          <div className="absolute bottom-20 right-10 text-5xl">🍩</div>
        </div>
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            🏪 Distribución tienda a tienda desde 2010
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            Sobre Nosotros
          </h1>
          <p className="text-white/90 text-lg md:text-xl leading-relaxed">
            Somos <strong>Tortas Y Snak&apos;s</strong>, una empresa dedicada a la
            distribución de repostería artesanal directamente a tiendas y negocios,
            llevando sabor y calidad a cada rincón desde el año 2010.
          </p>
        </div>
      </section>

      {/* ── QUIÉNES SOMOS ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-rose-700 font-semibold text-sm uppercase tracking-wider">Nuestra historia</span>
          <h2 className="text-3xl font-extrabold text-rose-950 mt-2 mb-6">
            Más de 14 años llevando sabor a tu tienda 🍰
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4 text-lg max-w-3xl mx-auto">
            Desde <strong>2010</strong> comenzamos con una misión clara: llevar repostería
            de calidad directamente a las tiendas y negocios locales, sin intermediarios
            y con producto fresco garantizado.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg max-w-3xl mx-auto">
            Hoy somos una red de distribución consolidada que abastece decenas de negocios,
            manteniendo siempre el mismo compromiso: <strong>calidad, puntualidad y sabor</strong>.
          </p>
        </div>
      </section>

      {/* ── VALORES ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-rose-700 font-semibold text-sm uppercase tracking-wider">Lo que nos define</span>
            <h2 className="text-3xl font-extrabold text-rose-950 mt-2">Nuestros valores 💖</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Heart size={28} className="text-rose-700" />, title: "Amor artesanal", desc: "Cada producto es hecho con ingredientes frescos y seleccionados, sin conservantes artificiales." },
              { icon: <Truck size={28} className="text-violet-600" />, title: "Entrega puntual", desc: "Llegamos a tu tienda en el horario acordado, siempre frescos y listos para la venta." },
              { icon: <Star size={28} className="text-amber-600" fill="#b45309" />, title: "Calidad constante", desc: "Mantenemos estándares de calidad en cada lote que producimos y distribuimos." },
              { icon: <Users size={28} className="text-blue-600" />, title: "Relación cercana", desc: "Conocemos a nuestros clientes y construimos relaciones de confianza a largo plazo." },
            ].map((v) => (
              <div key={v.title} className="bg-white p-6 rounded-3xl border border-rose-100 hover:border-rose-200 hover:shadow-lg transition-all text-center">
                <div className="flex justify-center mb-3">{v.icon}</div>
                <h3 className="font-bold text-rose-950 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-rose-700 font-semibold text-sm uppercase tracking-wider">El proceso</span>
            <h2 className="text-3xl font-extrabold text-rose-950 mt-2">
              ¿Cómo funciona la distribución? 🚚
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", icon: <MapPin size={24} />, title: "Nos contactas", desc: "Escríbenos por WhatsApp. Te explicamos las condiciones y el catálogo completo." },
              { step: "2", icon: <Clock size={24} />, title: "Acordamos el pedido", desc: "Definimos los productos, cantidades, frecuencia de entrega y forma de pago." },
              { step: "3", icon: <Truck size={24} />, title: "Entregamos en tu tienda", desc: "Llegamos a tu negocio con el pedido fresco y listo para la venta. ¡Así de simple!" },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-800 to-amber-700 rounded-3xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-rose-200">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-rose-500 uppercase tracking-wider mb-1">Paso {step.step}</div>
                <h3 className="font-bold text-rose-950 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFICIOS ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-rose-950">
              ¿Por qué elegirnos? ✅
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Productos frescos entregados directamente en tu tienda",
              "Sin intermediarios — precio justo y competitivo",
              "Más de 14 años de experiencia y confianza",
              "Variedad de productos para todos los gustos",
              "Flexibilidad en frecuencia y cantidades de pedido",
              "Atención personalizada y soporte directo",
              "Rotación garantizada de productos frescos",
              "Empaques atractivos que aumentan tus ventas",
            ].map((beneficio) => (
              <div key={beneficio} className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-rose-100">
                <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">{beneficio}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-rose-800 to-amber-700 rounded-3xl p-12 text-white shadow-xl shadow-rose-300/30">
          <h2 className="text-3xl font-extrabold mb-4">
            ¿Quieres vender nuestros productos? 🏪
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Únete a nuestra red de tiendas distribuidoras y ofrece a tus clientes
            los mejores productos de repostería artesanal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/573123162831?text=Hola!%20Quiero%20ser%20tienda%20distribuidora%20de%20Tortas%20Y%20Snaks"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-rose-800 font-bold px-8 py-4 rounded-full text-lg hover:bg-rose-50 transition-colors shadow-md"
            >
              📱 Escribir al WhatsApp
            </a>
            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center gap-2 bg-white/20 border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/30 transition-colors"
            >
              🛍️ Ver catálogo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
