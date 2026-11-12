"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, PhoneCall, RefreshCw, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "bot";
  text: string;
}

const WA_NUMBER = "573123162831";

function waLink(texto: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;
}

const SUGERENCIAS_INICIALES = [
  "🎂 Tortas para eventos",
  "📦 Paquetes para mi tienda",
  "🚚 ¿Cómo funciona la ruta?",
  "🍰 Sabores de tortas",
  "💰 Precios por mayor",
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "¡Hola! 👋 Soy **Torti**, tu asesor comercial en **Tortas y Snak's (TyS)**.\n\nLlevamos desde 2010 distribuyendo repostería artesanal y paquetes individuales tienda a tienda. ¿En qué te puedo asesorar hoy?",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  const enviar = async (texto?: string) => {
    const msg = (texto ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", text: msg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msg,
          history: newMessages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data.reply || "¡Hola! ¿En qué más te puedo colaborar?";
        setMessages((prev) => [...prev, { role: "bot", text: reply }]);
      } else {
        throw new Error("Respuesta no OK");
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `Para atenderte con mayor rapidez y detalle, puedes comunicarte directamente con nuestro asesor por WhatsApp:\n\n📱 [Hablar con un Asesor](${waLink(
            `Hola Tortas Y Snak's! Mi consulta es: ${msg}`
          )}) — **312 316 2831**`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const reiniciar = () => {
    setMessages([
      {
        role: "bot",
        text: "¡Conversación reiniciada! 🍰 Soy **Torti**. ¿Qué producto, evento o ruta deseas consultar?",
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
        <div className="fixed bottom-20 sm:bottom-24 right-3 sm:right-6 z-50 w-[94vw] sm:w-[410px] h-[520px] max-h-[80vh] bg-white rounded-3xl shadow-2xl shadow-red-950/30 border border-red-200 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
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
                  En línea • Atención personalizada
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

            {/* Indicador de escritura animado */}
            {loading && (
              <div className="flex items-end gap-2 justify-start">
                <div className="w-7 h-7 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-xs flex-shrink-0 mb-1">
                  🍰
                </div>
                <div className="chat-bubble-bot px-4 py-2.5 text-xs text-gray-500 flex items-center gap-1.5 shadow-sm">
                  <span>Torti está pensando</span>
                  <span className="flex gap-1 items-center ml-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Sugerencias rápidas interactivas */}
          <div className="px-3 py-2 bg-red-50/60 border-t border-red-100 flex gap-1.5 overflow-x-auto scrollbar-hide flex-shrink-0">
            {SUGERENCIAS_INICIALES.map((s) => (
              <button
                key={s}
                onClick={() => enviar(s)}
                disabled={loading}
                className="text-[11px] font-bold bg-white text-red-950 border border-red-200 hover:border-red-400 hover:bg-red-100/60 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors shadow-2xs disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Formulario de Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              enviar();
            }}
            className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 flex-shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hazle cualquier pregunta a Torti..."
              className="flex-1 bg-gray-50 text-xs px-4 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:border-red-700 focus:bg-white transition-all placeholder:text-gray-400 disabled:bg-gray-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="bg-gradient-to-r from-red-950 to-red-700 hover:from-red-800 hover:to-red-600 text-white p-2.5 rounded-full transition-all disabled:opacity-35 shadow-md shadow-red-950/20"
              aria-label="Enviar mensaje"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {/* Botón flotante para abrir el Chatbot */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-18 sm:bottom-6 right-3.5 sm:right-6 z-40 bg-gradient-to-tr from-red-950 via-red-800 to-red-700 text-white w-12 sm:w-14 h-12 sm:h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-red-950/35 hover:scale-105 active:scale-95 transition-all group border-2 border-red-300/30 cursor-pointer"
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
