"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, Sparkles, PhoneCall, RefreshCw } from "lucide-react";
import { PRODUCTOS_EJEMPLO } from "@/lib/data";

interface Message {
  role: "user" | "bot";
  text: string;
}

const WA_NUMBER = "573123162831";

function waLink(texto: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;
}

function responder(msg: string): string {
  const m = msg.toLowerCase().trim();

  // ── Saludos ──
  if (/^(hola|buenas|buenos|hey|hi|saludos|ola|buen dia|buenas tardes|buenas noches|que tal|q tal)/.test(m)) {
    return `¡Hola! 👋 Te damos la bienvenida a **Tortas Y Snak's (TyS)**. Soy **Torti**, tu asistente comercial.\n\nDesde **2010** somos especialistas en distribución directa tienda a tienda y pedidos especiales.\n\n¿Qué tipo de producto estás buscando hoy?\n🥩 **Productos Cárnicos** (Salchichón, jamón, chorizo, morcilla)\n🎂 **Tortas & Pasteles** (Chocolate Belga, Tres Leches, Genovesa)\n📦 **Paquetes Individuales** (Ponqués y brownies herméticos para tienda)\n🍬 **Dulces & Snacks** (Alfajores, macarons, donuts)`;
  }

  // ── Productos Cárnicos ──
  if (/(carnico|cárnico|carne|embutido|salchichon|salchichón|jamon|jamón|chorizo|morcilla|butifarra)/.test(m)) {
    return `🥩 **Línea de Productos Cárnicos TyS**:\n\n• **Salchichón Cervecero Especial**: Barra de 1000g de alto rendimiento para venta tajada en tiendas.\n• **Jamón Artesanal Selección**: Bloque de 1200g, textura suave y bajo en grasa.\n• **Chorizos Caseros Gourmet**: Paquete x6 unidades 100% pulpa de cerdo.\n• **Morcilla Tradicional Campesina**: Paquete x6 unidades con receta clásica de la casa.\n\n📦 *Manejamos precios mayoristas especiales para tiendas y distribuidores.*\n\n📱 [Cotizar Cárnicos por WhatsApp](${waLink("Hola Tortas Y Snak's! Me interesa cotizar la línea de Productos Cárnicos para mi negocio.")})`;
  }

  // ── Paquetes Individuales / Loncheras / Tienda ──
  if (/(individual|paquete|blister|blíster|empaque|lonchera|unidad|porcion individual|mostrador)/.test(m)) {
    return `📦 **Línea de Paquete Individual TyS**:\nDiseñados especialmente para mostrador, estantería y venta rápida en tiendas de barrio y colegios:\n\n• **Ponqué Casero Vainilla** (80g con empaque sellado)\n• **Torta Marmolada en Blíster** (90g, excelente vida útil)\n• **Brownie Fudgy Individual** (75g con nueces)\n• **Galletas de Avena & Miel** (Pack x4 galletas)\n\n✅ *Vienen con empaque hermético higiénico y código para control de inventario.*\n\n📱 [Solicitar surtido de Paquete Individual](${waLink("Hola! Quisiera surtir mi negocio con la línea de Paquete Individual TyS.")})`;
  }

  // ── Tortas ──
  if (/(torta|pastel|chocolate|tres leches|genovesa|maracuya|maracuyá|ponque|cumpleaños)/.test(m)) {
    return `🎂 **Nuestras Tortas Artesanales**:\n\n• **Torta de Chocolate Belga** (12-15 porciones) — Capas húmedas con ganache fino.\n• **Torta Tres Leches Tradicional** (10-12 porciones) — Receta clásica con chantilly.\n• **Torta Genovesa de Frutos Rojos** (12-14 porciones) — Suave con coulis de frutos del bosque.\n• **Torta Maracuyá Especial** (10-12 porciones) — Delicioso toque cítrico artesanal.\n\n⏰ *Las tortas se entregan recién horneadas. Pedidos con 2 a 3 días de anticipación.*\n\n📱 [Apartar mi Torta por WhatsApp](${waLink("Hola! Deseo cotizar y encargar una torta para una fecha especial.")})`;
  }

  // ── Dulces y Snacks ──
  if (/(dulce|snack|alfajor|alfajores|macaron|macarons|cupcake|donut|dona|postre)/.test(m)) {
    return `🍬 **Línea de Dulces & Snacks TyS**:\n\n• **Alfajores de Arequipe Casero** (Caja x6 uds con coco)\n• **Macarons Franceses Surtidos** (Caja x12 uds gourmet)\n• **Cupcakes Red Velvet & Frutos Rojos** (Caja x6 uds)\n• **Donuts Glaseadas Surtidas** (Caja x12 unidades)\n\nIdeales como detalle, regalos o para exhibir en cafeterías y tiendas.\n\n📱 [Pedir Dulces & Snacks](${waLink("Hola! Me interesan los productos de la línea de Dulces y Snacks.")})`;
  }

  // ── Distribución Tienda a Tienda / Negocio ──
  if (/(tienda|distribucion|distribución|distribuidor|revender|mayorista|mayoreo|negocio|surtir|ruta|frecuencia)/.test(m)) {
    return `🏪 **Modelo de Distribución Tienda a Tienda TyS (Desde 2010)**:\n\n1. **Sin intermediarios**: Llevamos los productos directamente a tu local en nuestras rutas programadas.\n2. **Rotación asegurada**: Combinamos embutidos cárnicos con repostería y paquetizados de alta demanda.\n3. **Margen competitivo**: Precios preferenciales por volumen para comerciantes y tenderos.\n4. **Facilidad de pedido**: Nos haces tu pedido por WhatsApp y te programamos en la siguiente ruta de despacho.\n\n📱 [Quiero ser Tienda Aliada TyS](${waLink("Hola! Tengo un local comercial y quiero información para que me visiten en ruta de distribución tienda a tienda.")})`;
  }

  // ── Precios / Lista de precios ──
  if (/(precio|precios|cuanto|cuánto|vale|costo|tarifa|lista)/.test(m)) {
    return `💰 **Precios y Cotizaciones TyS**:\n\nManejamos dos esquemas de precios para beneficiarte:\n• **Precio por Unidad / Cliente Final**\n• **Precio Mayorista / Tienda a Tienda** (con descuento especial según frecuencia y volumen)\n\nPara enviarte la lista vigente actualizada, contáctanos directamente:\n📱 [Pedir Lista de Precios en WhatsApp](${waLink("Hola! Por favor compártanme la lista de precios vigente de Tortas Y Snak's.")})`;
  }

  // ── Domicilios / Despachos ──
  if (/(domicilio|envio|envío|entrega|cobertura|donde entregan|despacho)/.test(m)) {
    return `🚚 **Entregas y Despachos TyS**:\n\n• Contamos con cobertura en ruta para tiendas y negocios locales.\n• Para pedidos particulares de tortas y eventos, coordinamos el punto y la hora de entrega con anticipación.\n\nIndícanos tu barrio o dirección para verificar tu ruta:\n📱 [Consultar Cobertura](${waLink("Hola! Quisiera saber si tienen cobertura de entrega en mi sector.")})`;
  }

  // ── Búsqueda de producto específico ──
  const prodMatch = PRODUCTOS_EJEMPLO.find(
    (p) => m.includes(p.nombre.toLowerCase()) || m.includes(p.categoria)
  );
  if (prodMatch) {
    return `🔍 Encontré este producto para ti:\n\n⭐ **${prodMatch.nombre}**\n📝 ${prodMatch.descripcion}\n📦 Presentación: **${prodMatch.porciones}**\n\n📱 [Consultar disponibilidad de este producto](${waLink(`Hola! Quiero consultar disponibilidad del producto: ${prodMatch.nombre}`)}`;
  }

  // ── Respuesta por defecto ──
  return `¡Con gusto te asesoro! 😊 En **Tortas Y Snak's** contamos con:\n\n1️⃣ 🥩 **Cárnicos** (Salchichón, jamón, chorizos, morcilla)\n2️⃣ 🎂 **Tortas** (Chocolate Belga, Tres Leches, Genovesa)\n3️⃣ 📦 **Paquetes Individuales** (Para mostrador de tiendas)\n4️⃣ 🍬 **Dulces & Repostería**\n5️⃣ 🚚 **Distribución Tienda a Tienda**\n\n¿Sobre cuál de estas opciones deseas más información?\nO escríbenos directamente al WhatsApp **312 316 2831** 📲`;
}

const SUGERENCIAS_INICIALES = [
  "🥩 Productos Cárnicos",
  "🎂 Ver Tortas",
  "📦 Paquetes Individuales",
  "🏪 Distribución Tienda a Tienda",
  "💰 Lista de Precios",
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "¡Hola! 👋 Soy **Torti**, asistente de **Tortas Y Snak's (TyS)**.\n\nDistribución tienda a tienda y repostería artesanal desde 2010. ¿En qué te puedo asesorar hoy?",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  const enviar = (texto?: string) => {
    const msg = (texto ?? input).trim();
    if (!msg) return;
    setInput("");
    const botReply = responder(msg);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: msg },
      { role: "bot", text: botReply },
    ]);
  };

  const reiniciar = () => {
    setMessages([
      {
        role: "bot",
        text: "¡Chat reiniciado! 🍰 Soy **Torti**. ¿Qué producto o consulta tienes en mente?",
      },
    ]);
  };

  const renderTexto = (texto: string) =>
    texto.split("\n").map((line, i) => {
      const combined = /\[([^\]]+)\]\(([^)]+)\)|\*\*(.*?)\*\*/g;
      const parts: React.ReactNode[] = [];
      let last = 0;
      let match;

      while ((match = combined.exec(line)) !== null) {
        if (match.index > last) parts.push(line.slice(last, match.index));
        if (match[0].startsWith("[")) {
          parts.push(
            <a
              key={match.index}
              href={match[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-red-800 hover:text-red-950 underline decoration-red-400 decoration-2 underline-offset-2 my-0.5"
            >
              <span>{match[1]}</span>
            </a>
          );
        } else {
          parts.push(<strong key={match.index} className="font-bold text-gray-950">{match[3]}</strong>);
        }
        last = match.index + match[0].length;
      }
      if (last < line.length) parts.push(line.slice(last));

      return (
        <p key={i} className={i > 0 ? "mt-1.5" : ""}>
          {parts}
        </p>
      );
    });

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[410px] h-[560px] max-h-[85vh] bg-white rounded-3xl shadow-2xl shadow-red-950/30 border border-red-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header Rojo Imponente */}
          <div className="bg-gradient-to-r from-red-950 via-red-900 to-red-800 p-4 flex items-center justify-between text-white flex-shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl shadow-inner">
                🍰
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-black text-sm tracking-wide">Torti • Asistente TyS</p>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-[11px] text-amber-200/90 font-medium">
                  Tortas, Cárnicos & Distribución 2010
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={reiniciar}
                title="Reiniciar conversación"
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RefreshCw size={15} />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          {/* Área de Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-[#fdf7f7] to-[#fffdfd]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-xs flex-shrink-0 mb-1">
                    🍰
                  </div>
                )}
                <div
                  className={`max-w-[85%] px-4 py-3 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "chat-bubble-user font-medium shadow-md"
                      : "chat-bubble-bot shadow-sm"
                  }`}
                >
                  {renderTexto(msg.text)}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Botones de sugerencias rápidas */}
          <div className="px-3 py-2 bg-red-50/60 border-t border-red-100 flex gap-1.5 overflow-x-auto scrollbar-hide flex-shrink-0">
            {SUGERENCIAS_INICIALES.map((s) => (
              <button
                key={s}
                onClick={() => enviar(s)}
                className="text-[11px] font-bold bg-white text-red-950 border border-red-200 hover:border-red-400 hover:bg-red-100/60 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors shadow-2xs"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input para escribir */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 flex-shrink-0">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && enviar()}
              placeholder="Pregúntale a Torti sobre productos o rutas..."
              className="flex-1 bg-gray-50 text-xs px-4 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:border-red-700 focus:bg-white transition-all placeholder:text-gray-400"
            />
            <button
              onClick={() => enviar()}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-red-900 to-red-700 hover:from-red-800 hover:to-red-600 text-white p-2.5 rounded-full transition-all disabled:opacity-35 shadow-md shadow-red-950/20"
              aria-label="Enviar mensaje"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Botón flotante del Chatbot */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 bg-gradient-to-tr from-red-950 via-red-800 to-red-700 text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-red-950/35 hover:scale-105 active:scale-95 transition-all group border-2 border-red-300/30"
        aria-label="Abrir chat con Torti"
      >
        {open ? (
          <X size={24} />
        ) : (
          <div className="relative flex items-center justify-center">
            <MessageCircle size={24} className="group-hover:rotate-6 transition-transform" />
            <span className="absolute -top-3 -right-3 bg-amber-400 text-red-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
              TyS
            </span>
          </div>
        )}
      </button>
    </>
  );
}
