import { Truck, Heart, Star, MapPin, Clock, Users, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NosotrosPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* ── HERO ROJO IMPONENTE ── */}
      <section className="relative bg-gradient-to-br from-red-950 via-red-900 to-red-800 py-20 px-4 text-white text-center overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider mb-6">
            🏪 Distribución Tienda a Tienda desde 2010
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight tracking-tight">
            Nuestra Historia & Compromiso
          </h1>
          <p className="text-red-100/90 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Somos <strong>Tortas Y Snak&apos;s (TyS)</strong>. Desde hace más de 14 años abastecemos el comercio local con tortas artesanales, productos cárnicos de primera calidad y variedad en paquetes individuales.
          </p>
        </div>
      </section>

      {/* ── QUIÉNES SOMOS ── */}
      <section className="py-20 px-4 max-w-5xl mx-auto text-center">
        <span className="text-red-800 font-extrabold text-xs uppercase tracking-widest">
          Trayectoria Comprobada
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-950 mt-2 mb-6">
          Más de 14 Años Impulsando el Comercio Local 🥩🎂
        </h2>
        <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6 max-w-3xl mx-auto">
          En el año <strong>2010</strong> nació el compromiso de conectar a los tenderos y distribuidores con productos frescos, de alto rendimiento y con el auténtico toque casero tradicional.
        </p>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-3xl mx-auto">
          Hoy combinamos dos grandes líneas de alta demanda: la <strong>repostería y panadería fresca</strong> (tortas, ponqués individuales, galletas) y la <strong>línea de productos cárnicos seleccionados</strong> (salchichón cervecero, jamón artesanal, chorizos), garantizando un suministro confiable, puntual y sin sobrecostos de intermediarios.
        </p>
      </section>

      {/* ── NUESTROS PILARES ── */}
      <section className="py-16 px-4 bg-white border-t border-b border-red-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-red-800 font-extrabold text-xs uppercase tracking-wider">
              Lo que nos hace diferentes
            </span>
            <h2 className="text-3xl font-black text-gray-950 mt-1">Por qué eligen TyS</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Truck size={28} className="text-red-800" />,
                title: "Entrega Directa",
                desc: "Rutas periódicas tienda a tienda para que tu negocio nunca se quede sin stock.",
              },
              {
                icon: <ShieldCheck size={28} className="text-red-800" />,
                title: "Calidad & Frescura",
                desc: "Ingredientes seleccionados y empaques individuales que garantizan frescura duradera.",
              },
              {
                icon: <Star size={28} className="text-amber-600" fill="#d97706" />,
                title: "Margen para el Tendero",
                desc: "Precios competitivos que aseguran rentabilidad y rápida rotación en tu mostrador.",
              },
              {
                icon: <Heart size={28} className="text-red-700" />,
                title: "Atención Cercana",
                desc: "Trato directo y personalizado con cada cliente y tendero desde hace más de una década.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-white p-7 rounded-3xl border border-red-100 hover:border-red-300 hover:shadow-lg transition-all text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
                  {v.icon}
                </div>
                <h3 className="font-black text-base text-gray-950 mb-2">{v.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CÓMO AFILIAR TU TIENDA ── */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-red-800 font-extrabold text-xs uppercase tracking-wider">
            Proceso de Distribución
          </span>
          <h2 className="text-3xl font-black text-gray-950 mt-1">
            ¿Cómo ser parte de nuestra ruta? 🚚
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            {
              num: "1",
              title: "Escríbenos por WhatsApp",
              desc: "Indícanos la ubicación de tu negocio y los productos que te gustaría recibir.",
            },
            {
              num: "2",
              title: "Coordinamos tu Ruta",
              desc: "Te asignamos un día de despacho semanal o quincenal con precios mayoristas.",
            },
            {
              num: "3",
              title: "Recibes en tu Local",
              desc: "Llevamos el pedido fresco directamente a tu establecimiento comercial.",
            },
          ].map((step) => (
            <div key={step.num} className="p-6 rounded-3xl bg-white border border-red-100">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-950 to-red-800 text-white font-black text-lg flex items-center justify-center mx-auto mb-4 shadow-md">
                {step.num}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{step.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-950 to-red-900 text-white p-8 md:p-12 rounded-3xl text-center shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            ¿Listo para llevar los productos TyS a tu negocio?
          </h3>
          <p className="text-red-100 text-sm max-w-xl mx-auto mb-6">
            Escríbenos directamente y recibe nuestra lista de precios para distribuidores y catálogo completo.
          </p>
          <a
            href="https://wa.me/573123162831?text=Hola%20Tortas%20Y%20Snak's!%20Deseo%20informaci%C3%B3n%20para%20vender%20sus%20productos%20en%20mi%20tienda"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 text-red-950 font-black px-8 py-3.5 rounded-full text-sm hover:from-amber-300 hover:to-amber-400 transition-all shadow-lg"
          >
            Hablar con un Asesor Comercial 📱
          </a>
        </div>
      </section>
    </div>
  );
}
