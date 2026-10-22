"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

interface Message {
  role: "user" | "bot";
  text: string;
}

const WA = "573123162831";

const PRODUCTOS_INFO = [
  {
    nombre: "Torta de Chocolate Belga",
    porciones: "12-15",
    keywords: ["chocolate", "belga", "ganache", "torta chocolate"],
    descripcion: "Capas de bizcocho húmedo de chocolate belga, rellena con ganache y cubierta de crema de mantequilla.",
    ocasion: "perfecta para cumpleaños, celebraciones o cualquier amante del chocolate 🍫",
  },
  {
    nombre: "Torta Tres Leches",
    porciones: "10-12",
    keywords: ["tres leches", "leche", "crema", "torta leche"],
    descripcion: "Esponjoso bizcocho empapado en tres tipos de leche, decorado con crema batida y frutas frescas.",
    ocasion: "ideal para eventos familiares y celebraciones especiales 🎉",
  },
  {
    nombre: "Cupcakes Red Velvet (x6)",
    porciones: "6 unidades",
    keywords: ["cupcake", "red velvet", "rojo", "queso crema", "muffin"],
    descripcion: "Suaves cupcakes red velvet con frosting de queso crema. Vienen en pack de 6 unidades.",
    ocasion: "geniales para reuniones, onces o como detalle especial 🧁",
  },
  {
    nombre: "Macarons Surtidos (x12)",
    porciones: "12 unidades",
    keywords: ["macaron", "frances", "variado", "surtido", "pistache", "frambuesa"],
    descripcion: "Caja de 12 macarons franceses en sabores variados: vainilla, chocolate, frambuesa, limón y pistache.",
    ocasion: "perfectos como regalo o para acompañar eventos elegantes 🫧",
  },
  {
    nombre: "Cheesecake de Frutos Rojos",
    porciones: "8-10",
    keywords: ["cheesecake", "frutos rojos", "queso crema", "fresa", "mora", "arándano"],
    descripcion: "Cremoso cheesecake horneado sobre base de galleta, cubierto con coulis de frutos rojos frescos.",
    ocasion: "una opción sofisticada para quienes prefieren algo menos dulce 🍮",
  },
  {
    nombre: "Brownie con Nueces (x9)",
    porciones: "9 unidades",
    keywords: ["brownie", "nueces", "fudgy", "brownie chocolate"],
    descripcion: "Brownies densos y fudgy con nueces tostadas. Vienen en caja de 9 porciones.",
    ocasion: "perfectos para compartir en la oficina o en casa ☕",
  },
  {
    nombre: "Donuts Glaseados (x12)",
    porciones: "12 unidades",
    keywords: ["donut", "dona", "glaseado", "colores", "rosquilla"],
    descripcion: "Donuts esponjosos con glaseado de colores y toppings variados. Pack de 12 unidades.",
    ocasion: "ideales para fiestas infantiles o para alegrar cualquier día 🍩",
  },
];

function waLink(texto: string) {
  return `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`;
}

function responder(msg: string): string {
  const m = msg.toLowerCase().trim();

  // ── Saludos ──
  if (/^(hola|buenas|buenos|hey|hi|saludos|ola|buen dia|buenas tardes|buenas noches|que hay|qué hay)/.test(m))
    return `¡Hola! 👋 Bienvenido a **Tortas Y Snak's**. Soy **Torti**, tu asistente virtual. Llevamos desde el 2010 llevando productos frescos directamente a las tiendas.\n\n¿En qué te puedo ayudar hoy? Puedo informarte sobre:\n🍰 Nuestros productos y variedades\n📦 Cómo hacer un pedido\n🚚 Distribución tienda a tienda\n🎉 Pedidos personalizados para eventos`;

  // ── Catálogo completo ──
  if (/(catalogo|catálogo|todo|todos|productos|tienen|manejan|hay de|que venden|que ofrecen|menu|menú|lista|variedad)/.test(m))
    return `🛍️ Aquí está todo nuestro catálogo:\n\n🎂 **Torta de Chocolate Belga** — 12-15 porciones\n🍮 **Torta Tres Leches** — 10-12 porciones\n🍮 **Cheesecake de Frutos Rojos** — 8-10 porciones\n🧁 **Cupcakes Red Velvet** — pack de 6 unidades\n🫧 **Macarons Surtidos** — pack de 12 unidades\n🍫 **Brownie con Nueces** — pack de 9 unidades\n🍩 **Donuts Glaseados** — pack de 12 unidades\n\nTodos son elaborados artesanalmente con ingredientes frescos 🌿. ¿Cuál te llama la atención? Cuéntame y te doy más detalles.`;

  // ── Producto específico ──
  const prod = PRODUCTOS_INFO.find(p =>
    p.keywords.some(k => m.includes(k)) || m.includes(p.nombre.toLowerCase())
  );
  if (prod)
    return `🍰 **${prod.nombre}**\n\n📝 ${prod.descripcion}\n👥 Porciones: ${prod.porciones}\n✨ Es ${prod.ocasion}\n\nPara hacer tu pedido o preguntar disponibilidad, escríbenos por WhatsApp. ¡Te atendemos con gusto!\n\n📱 [Pedir por WhatsApp](${waLink(`Hola! Me interesa el/la ${prod.nombre}. ¿Tienen disponibilidad?`)})`;

  // ── Tortas en general ──
  if (/torta|pastel|cake/.test(m))
    return `🎂 Contamos con dos tortas estrella:\n\n• **Torta de Chocolate Belga** — bizcocho húmedo con ganache y crema de mantequilla. Rinde 12-15 porciones. Perfecta para celebraciones 🍫\n\n• **Torta Tres Leches** — esponjosa y empapada en tres tipos de leche con crema batida y frutas. Rinde 10-12 porciones 🍓\n\nAmbas se hacen bajo pedido con mínimo **2-3 días de anticipación**. ¿Cuál prefieres o necesitas para una fecha especial?`;

  // ── Pedir / pedido ──
  if (/(pedir|pedido|comprar|ordenar|encargar|quiero uno|quiero una|me gustaría|necesito)/.test(m))
    return `📦 ¡Hacer un pedido es muy fácil! Solo sigue estos pasos:\n\n1️⃣ Escríbenos por WhatsApp al **312 316 2831**\n2️⃣ Dinos qué producto quieres y la cantidad\n3️⃣ Indícanos la **fecha que lo necesitas** (para tortas se requiere mínimo 2-3 días)\n4️⃣ Te confirmamos disponibilidad y coordenamos la entrega\n\n📱 [Iniciar pedido en WhatsApp](${waLink("Hola! Quiero hacer un pedido. ¿Me pueden ayudar?")})\n\n¿Sabes qué producto quieres? Te ayudo con más información.`;

  // ── Distribución / tienda a tienda ──
  if (/(tienda|distribucion|distribución|distribuidor|negocio|vender|mayor|mayoreo|revender|punto de venta|punto venta)/.test(m))
    return `🏪 ¡Excelente decisión! Llevamos desde **2010** distribuyendo nuestros productos directamente a tiendas y negocios locales.\n\n¿Cómo funciona?\n✅ Tú nos haces el pedido por WhatsApp\n✅ Coordinamos la frecuencia de entrega (semanal, quincenal, etc.)\n✅ Te llevamos el producto **fresco directamente** a tu tienda\n✅ Precios especiales para distribuidores\n\nSi tienes un negocio y quieres unirte a nuestra red de tiendas, escríbenos:\n📱 [Ser distribuidor](${waLink("Hola! Tengo una tienda y me interesa distribuir los productos de Tortas Y Snak's. ¿Qué necesito?")})\n\n¿Qué tipo de negocio tienes?`;

  // ── Domicilio / entrega ──
  if (/(domicilio|envio|envío|delivery|entreg|llegan|despacho|despachan)/.test(m))
    return `🚚 ¡Sí, hacemos entregas! Nuestro modelo es **distribución tienda a tienda**, lo que significa que llevamos los productos frescos directamente a tu negocio o punto de entrega.\n\nPara coordinar una entrega:\n📍 Indícanos tu dirección\n🕐 La fecha y hora que necesitas\n📦 El producto y cantidad\n\nEscríbenos y lo coordinamos todo:\n📱 [Coordinar entrega](${waLink("Hola! Necesito coordinar una entrega. ¿Me pueden ayudar?")})`;

  // ── Eventos / personalizado ──
  if (/(personalizado|cumpleaños|boda|matrimonio|evento|grado|graduacion|graduación|quinces|decorar|decorado|diseño|especial|aniversario)/.test(m))
    return `🎉 ¡Con gusto hacemos pedidos especiales para tu evento!\n\nPodemos preparar:\n🎂 Tortas temáticas y decoradas\n🧁 Cupcakes personalizados\n🍮 Cheesecakes y postres de mesa\n🍫 Surtidos de brownies y macarons\n\n⏰ **Importante:** Para pedidos personalizados necesitamos mínimo **3-5 días de anticipación** para garantizar la mejor calidad.\n\nCuéntanos la ocasión, la fecha y cuántas personas asistirán. Nosotros te asesoramos:\n📱 [Cotizar mi evento](${waLink("Hola! Necesito un pedido personalizado para un evento. ¿Me pueden asesorar?")})`;

  // ── Ingredientes / alérgenos ──
  if (/(ingrediente|alergeno|alérgeno|gluten|lactosa|vegano|vegana|sin azucar|sin azúcar|diabetico|diabético|saludable)/.test(m))
    return `🌿 Todos nuestros productos son elaborados con ingredientes frescos y seleccionados, sin conservantes artificiales.\n\nPara información detallada sobre:\n• Ingredientes específicos de cada producto\n• Posibles alérgenos (gluten, lactosa, frutos secos)\n• Opciones especiales para restricciones alimentarias\n\nLo mejor es que nos escribas directamente para darte información precisa y actualizada:\n📱 [Preguntar sobre ingredientes](${waLink("Hola! Necesito información sobre los ingredientes y alérgenos de sus productos.")})`;

  // ── Horarios / disponibilidad ──
  if (/(horario|hora|abierto|disponible|disponibilidad|cuando|cuándo|atienden)/.test(m))
    return `🕐 Para conocer nuestra disponibilidad y horarios de atención, lo mejor es escribirnos directamente por WhatsApp. Respondemos en el menor tiempo posible.\n\n📱 [Consultar horarios](${waLink("Hola! Quisiera saber sus horarios de atención y disponibilidad.")})\n\nTen en cuenta que para **tortas y pedidos grandes** necesitamos mínimo 2-3 días de anticipación.`;

  // ── Recomendación ──
  if (/(recomienda|recomendar|mejor|popular|más vendido|favorito|qué pido|que pido|sugieres|sugerencia)/.test(m))
    return `⭐ ¡Nuestra recomendación!\n\nSi es para una **celebración grande:**\n🎂 La **Torta de Chocolate Belga** es nuestra estrella, rinde hasta 15 porciones y es la favorita de todos.\n\nSi buscas algo para **compartir en el trabajo o reunión:**\n🍫 Los **Brownies con Nueces** o los **Donuts Glaseados** son perfectos — vienen en packs listos para repartir.\n\nSi quieres algo **elegante y diferente:**\n🫧 Los **Macarons Surtidos** son ideales como detalle o mesa de postres.\n\n¿Para qué ocasión es? Te ayudo a elegir el mejor 🍰`;

  // ── Precio / costo ──
  if (/(precio|costo|cuánto|cuanto|vale|valor|tarifa)/.test(m))
    return `💬 Los precios varían según el producto y la cantidad. Para darte el precio exacto y actualizado, lo mejor es que nos escribas directamente:\n\n📱 [Consultar precios](${waLink("Hola! Quisiera saber los precios de sus productos.")})\n\n¿Qué producto te interesa específicamente? También puedo orientarte sobre qué buscar.`;

  // ── Quiénes son / empresa ──
  if (/(quienes son|quiénes son|empresa|negocio|de donde|historia|sobre|nosotros|fundaron|años)/.test(m))
    return `🏢 **Tortas Y Snak's** somos una empresa distribuidora de repostería artesanal con más de **14 años en el mercado** (desde 2010).\n\nNos especializamos en la distribución **tienda a tienda**, llevando productos frescos directamente a los negocios sin intermediarios.\n\n✅ Productos 100% artesanales\n✅ Ingredientes frescos sin conservantes\n✅ Distribución puntual y confiable\n✅ Atención personalizada\n\nPuedes conocer más en nuestra sección [Nosotros](/nosotros) 🍰`;

  // ── Despedida ──
  if (/^(gracias|grac|thanks|bye|adios|adiós|chao|chau|hasta luego|nos vemos|fue todo)/.test(m))
    return `¡Con mucho gusto! 🍰 Fue un placer atenderte. Si en algún momento necesitas hacer un pedido o tienes más preguntas, aquí estaré.\n\n¡Que tengas un excelente día! 😊\n\nRecuerda que también puedes escribirnos al **312 316 2831** en WhatsApp.`;

  // ── Default ──
  return `Hmm, no estoy seguro de entender bien 😊 ¡Pero con gusto te ayudo! Puedes preguntarme sobre:\n\n🍰 «¿Qué productos tienen?»\n📦 «¿Cómo hago un pedido?»\n🚚 «¿Hacen domicilios?»\n🏪 «Quiero distribuir sus productos»\n🎉 «Necesito algo para un evento»\n⭐ «¿Qué me recomiendas?»\n\nO si prefieres, escríbenos directamente:\n📱 [WhatsApp](${waLink("Hola! Tengo una pregunta sobre Tortas Y Snak's.")}) — **312 316 2831**`;
}

const SUGERENCIAS = [
  "¿Qué productos tienen?",
  "¿Cómo hago un pedido?",
  "¿Hacen distribución a tiendas?",
  "¿Qué me recomiendas?",
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "¡Hola! 👋 Soy **Torti**, tu asistente de **Tortas Y Snak's**. Llevamos desde 2010 distribuyendo repostería artesanal tienda a tienda.\n\n¿En qué te puedo ayudar hoy?" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  const enviar = (texto?: string) => {
    const msg = (texto ?? input).trim();
    if (!msg) return;
    setInput("");
    const botReply = responder(msg);
    setMessages(prev => [
      ...prev,
      { role: "user", text: msg },
      { role: "bot", text: botReply },
    ]);
  };

  // Renderiza texto con **negrita** y enlaces [texto](url)
  const renderTexto = (texto: string) =>
    texto.split("\n").map((line, i) => {
      // Detectar enlaces [texto](url)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const boldRegex = /\*\*(.*?)\*\*/g;

      const processLine = (str: string): React.ReactNode[] => {
        const parts: React.ReactNode[] = [];
        let last = 0;
        let match;

        // Procesar enlaces primero
        const combined = /\[([^\]]+)\]\(([^)]+)\)|\*\*(.*?)\*\*/g;
        while ((match = combined.exec(str)) !== null) {
          if (match.index > last) parts.push(str.slice(last, match.index));
          if (match[0].startsWith("[")) {
            // Es un enlace
            parts.push(
              <a key={match.index} href={match[2]} target="_blank" rel="noopener noreferrer"
                className="underline font-semibold text-amber-700 hover:text-rose-800">
                {match[1]}
              </a>
            );
          } else {
            // Es negrita
            parts.push(<strong key={match.index}>{match[3]}</strong>);
          }
          last = match.index + match[0].length;
        }
        if (last < str.length) parts.push(str.slice(last));
        return parts;
      };

      return (
        <p key={i} className={i > 0 ? "mt-1" : ""}>
          {processLine(line)}
        </p>
      );
    });

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-80 sm:w-96 h-[540px] bg-white rounded-3xl shadow-2xl shadow-rose-200/40 border border-rose-100 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-rose-800 to-amber-700 p-4 flex items-center gap-3 flex-shrink-0">
            <div className="bg-white/20 rounded-full p-2">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">Torti 🍰</p>
              <p className="text-white/80 text-xs">Asistente de Tortas Y Snak&apos;s</p>
            </div>
            <button onClick={() => setOpen(false)} className="ml-auto text-white/80 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ background: "linear-gradient(to bottom, #fff5f5, #fffbf5)" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "bot" && <span className="text-base flex-shrink-0 mb-1">🍰</span>}
                <div className={`max-w-[82%] px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user" ? "chat-bubble-user" : "chat-bubble-bot shadow-sm"
                }`}>
                  {renderTexto(msg.text)}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Sugerencias rápidas */}
          {messages.length === 1 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5 bg-rose-50/30 flex-shrink-0 border-t border-rose-50">
              {SUGERENCIAS.map(s => (
                <button key={s} onClick={() => enviar(s)}
                  className="text-xs bg-white border border-rose-200 text-rose-800 px-3 py-1.5 rounded-full hover:bg-rose-50 transition-colors font-medium shadow-sm">
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-gray-100 bg-white flex gap-2 flex-shrink-0">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && enviar()}
              placeholder="Escribe tu pregunta..."
              className="flex-1 bg-gray-50 text-sm px-4 py-2 rounded-full outline-none border border-gray-200 focus:border-rose-400 transition-colors placeholder:text-gray-400"
            />
            <button onClick={() => enviar()} disabled={!input.trim()}
              className="bg-gradient-to-r from-rose-800 to-amber-700 text-white p-2.5 rounded-full hover:opacity-90 transition-opacity disabled:opacity-40">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Botón flotante */}
      <button onClick={() => setOpen(o => !o)}
        className="fixed bottom-5 right-5 z-50 bg-gradient-to-r from-rose-800 to-amber-700 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
            1
          </span>
        )}
      </button>
    </>
  );
}
