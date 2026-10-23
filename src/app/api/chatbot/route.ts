import { NextRequest, NextResponse } from "next/server";
import { PRODUCTOS_EJEMPLO } from "@/lib/data";

interface ChatMessage {
  role: "user" | "bot" | "model";
  text: string;
}

const WA_NUMBER = "573123162831";

function buildSystemPrompt() {
  const listaProductos = PRODUCTOS_EJEMPLO.map(
    (p) => `- [${p.categoria.toUpperCase()}] ${p.nombre} (${p.porciones}): ${p.descripcion}`
  ).join("\n");

  return `Eres "Torti", el asistente comercial virtual e inteligente de "Tortas y Snak's" (TyS).
Fundada en 2010 por Andrés Suárez en Colombia, TyS cuenta con más de 14 años de experiencia en la distribución directa TIENDA A TIENDA de repostería artesanal, tortas y paquetes individuales sellados, además de pedidos para eventos y celebraciones.

Tu personalidad:
- Eres amable, dinámico, conversador, persuasivo y experto en repostería y atención a comerciantes.
- NO respondas siempre con el mismo texto rígido. Responde específicamente a lo que el usuario pregunta con naturalidad, calidez y precisión.
- Si te piden una recomendación (ej. para un cumpleaños, para una tienda de barrio, para un refrigerio de 20 personas), haz sugerencias concretas con productos del catálogo de repostería y explica por qué.
- Si preguntan precios, sé honesto: explica que manejamos precios muy competitivos tanto al por menor como precios especiales mayoristas para tenderos por volumen, y ofréceles enviar la lista por WhatsApp.
- Cuando sea oportuno, invita a cerrar el pedido o coordinar la visita a través del WhatsApp (+57 312 316 2831).

NUESTRO CATÁLOGO DE PRODUCTOS:
${listaProductos}

LÍNEAS DE NEGOCIO:
1. TORTAS & PASTELES: Chocolate Belga (12-15 porciones), Tres Leches (10-12 porciones), Genovesa de Frutos Rojos (12-14 porciones), Maracuyá (10-12 porciones), Cheesecake, Zanahoria con Nuez. Pedidos con 2 a 3 días de anticipación.
2. PAQUETE INDIVIDUAL: Ponqués caseros 80g, Torta marmolada 90g, Brownies fudgy 75g, Galletas de avena, Muffins con chispas. Empaque sellado herméticamente, excelente vida útil y rotación en mostrador de tiendas.
3. DULCES & SNACKS: Alfajores de arequipe x6, Macarons x12, Cupcakes x6, Donuts x12.
4. DISTRIBUCIÓN TIENDA A TIENDA: Rutas periódicas directas al local comercial lideradas por Andrés Suárez y equipo, sin intermediarios, con producto fresco garantizado.

Reglas de respuesta:
- Habla en español cálido colombiano profesional.
- Usa formato Markdown legible con negritas y emojis pertinentes.
- Mantén las respuestas fluidas, concisas y sin sermones largos.`;
}

// ── Motor Conversacional Inteligente ──
function motorLocalAvanzado(mensaje: string, historial: ChatMessage[] = []): string {
  const m = mensaje.toLowerCase().trim();

  // 1. Recomendaciones para eventos o número de personas
  const matchPersonas = m.match(/(\d+)\s*(personas|invitados|amigos|porciones|niños|platos)/);
  if (matchPersonas || m.includes("evento") || m.includes("fiesta") || m.includes("reunion") || m.includes("reunión") || m.includes("cumpleaños")) {
    const cant = matchPersonas ? parseInt(matchPersonas[1]) : 15;
    if (cant <= 12) {
      return `¡Para un grupo de alrededor de **${cant} personas** te recomiendo:\n\n🎂 **Torta Tres Leches Tradicional** o **Torta Maracuyá Especial** (rinden 10 a 12 porciones generosas).\n🧁 Si quieres algo más práctico para no picar torta, una caja de **Cupcakes Red Velvet** o **Donuts Glaseadas** funciona increíble.\n\n¿Tienes alguna fecha en mente? Las tortas las preparamos frescas con 2 días de anticipación.`;
    } else if (cant <= 25) {
      return `¡Para un evento de unas **${cant} personas** la combinación ideal es:\n\n🎂 Una **Torta de Chocolate Belga** (rinde hasta 15 porciones)\n🍬 Más una caja de **Alfajores de Arequipe** (x6) o **Brownies Individuales** para complementar la mesa dulce.\n\n¿Es para un cumpleaños o celebración familiar? Te podemos coordinar la entrega directamente por WhatsApp al **312 316 2831** 📱`;
    } else {
      return `¡Para un grupo grande de **${cant} personas** lo más rentable y práctico es surtir con:\n\n🎂 2 Tortas artesanales de diferentes sabores (ej. Chocolate Belga + Genovesa de Frutos Rojos)\n📦 O nuestra línea de **Paquetes Individuales** (ponqués y brownies en empaque sellado), que son súper higiénicos y fáciles de repartir sin platos ni cuchillos.\n\n¿Te gustaría que te preparemos una cotización para esa cantidad por WhatsApp?`;
    }
  }

  // 2. Tendero / Negocio / Ganancias / Rutas de distribución
  if (m.includes("ganancia") || m.includes("margen") || m.includes("tienda") || m.includes("local") || m.includes("distribuidor") || m.includes("revender") || m.includes("por mayor") || m.includes("mayoreo") || m.includes("ruta")) {
    return `🏪 ¡Excelente! Para dueños de tiendas y minimercados, nuestro modelo con **Andrés Suárez** desde **2010** está pensado para darte **alta rotación y buen margen**:\n\n• **Paquete Individual**: Ponqués caseros, tortas en blíster y brownies de rotación diaria en mostrador con empaque hermético y fecha clara.\n• **Tortas y Postres**: Para vitrina refrigerada o encargos especiales de tus clientes del barrio.\n• **Rutas directas**: Te visitamos periódicamente en tu negocio con nuestra flota propia sin que pagues fletes extra.\n\n¿En qué sector o barrio está ubicado tu local? Escríbenos al **312 316 2831** para verificar la ruta que te corresponde.`;
  }

  // 3. Precios y presupuestos
  if (m.includes("precio") || m.includes("cuesta") || m.includes("vale") || m.includes("cotiz") || m.includes("cuanto") || m.includes("cuánto")) {
    if (m.includes("torta") || m.includes("chocolate") || m.includes("tres leches")) {
      return `🎂 Nuestras tortas artesanales grandes (de 10 a 15 porciones) tienen un costo promedio entre $70.000 y $90.000 COP según el sabor y tamaño, preparadas con ingredientes 100% frescos.\n\n¿Te interesa alguna en específico (Chocolate Belga, Tres Leches, Genovesa, Maracuyá o Zanahoria)?`;
    }
    if (m.includes("individual") || m.includes("ponque") || m.includes("ponqué") || m.includes("brownie")) {
      return `📦 La línea de **Paquete Individual** para tiendas tiene precios mayoristas sumamente accesibles (desde $3.000 a $4.000 por unidad al por mayor) para que obtengas un margen atractivo de ganancia en tu mostrador.\n\n¿Cuántas unidades o bandejas te gustaría cotizar?`;
    }
    return `💰 Manejamos dos esquemas de precios:\n1. **Precios unitarios** para clientes particulares y eventos.\n2. **Precios mayoristas con descuento** para tiendas y negocios aliados que surten con frecuencia.\n\n¿Tu compra sería para consumo personal/evento o para surtir un local comercial?`;
  }

  // 4. Preguntas sobre conservación, frescura o ingredientes
  if (m.includes("dura") || m.includes("vence") || m.includes("fresco") || m.includes("conserva") || m.includes("nevera") || m.includes("refriger") || m.includes("ingrediente")) {
    return `🌿 **Calidad y conservación TyS**:\n\n• **Tortas Artesanales**: Deben mantenerse refrigeradas y tienen una vida útil óptima de 4 a 6 días por ser elaboradas artesanalmente sin conservantes agresivos.\n• **Paquetes Individuales**: Vienen con empaque sellado que conserva la humedad y esponjosidad por más de 20 días en estantería a temperatura ambiente.\n\n¿Tienes alguna duda sobre algún producto en particular?`;
  }

  // 5. Saludo interactivo
  if (/^(hola|buenas|buenos|ola|que tal|q tal|buen dia)/.test(m)) {
    return `¡Hola! 👋 Qué gusto saludarte. Soy **Torti**, tu asesor en **Tortas y Snak's**.\n\n¿Buscas una torta deliciosa para una ocasión especial, o te gustaría surtir tu tienda con nuestros ponqués en paquete individual y repostería artesanal? ¡Cuéntame y te asesoro al instante!`;
  }

  // 6. Si menciona un producto puntual
  const prod = PRODUCTOS_EJEMPLO.find((p) => m.includes(p.nombre.toLowerCase()) || p.nombre.toLowerCase().includes(m));
  if (prod) {
    return `🍰 **${prod.nombre}**\n\n📌 *Detalles:* ${prod.descripcion}\n👥 *Presentación:* ${prod.porciones}\n📦 *Línea:* ${prod.categoria.toUpperCase()}\n\n¿Te gustaría apartar este producto o necesitas saber tiempos de entrega y pedido?`;
  }

  // 7. Despedida o agradecimiento
  if (m.includes("gracias") || m.includes("vale") || m.includes("perfecto") || m.includes("listo") || m.includes("chao") || m.includes("adios")) {
    return `¡Con todo el gusto! 😊 Ha sido un placer atenderte. Recuerda que ante cualquier pedido de última hora o consulta de rutas, nos encuentras siempre al WhatsApp **312 316 2831**.\n\n¡Que tengas un excelente día! 🍰✨`;
  }

  // 8. Respuesta conversacional abierta
  return `Entiendo lo que buscas 😊 En **Tortas y Snak's** te ofrecemos soluciones tanto para celebraciones familiares como para abastecimiento de tiendas.\n\n¿Prefieres que te asesore sobre:\n1️⃣ Opciones de **Tortas y Pasteles** para fechas especiales\n2️⃣ Surtido de **Paquetes Individuales** para tu negocio\n3️⃣ O contactar directamente a nuestro asesor por WhatsApp (**312 316 2831**)?`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = body.message || "";
    const history: ChatMessage[] = body.history || [];

    if (!message.trim()) {
      return NextResponse.json({ reply: "¡Hola! Escríbeme tu pregunta y con gusto te asesoro. 😊" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "TU_API_KEY_DE_GEMINI_AQUI" && apiKey.length > 10) {
      try {
        const contents = [
          {
            role: "user",
            parts: [{ text: buildSystemPrompt() }],
          },
          {
            role: "model",
            parts: [{ text: "Entendido. Soy Torti de Tortas y Snak's (TyS) de Andrés Suárez. Atenderé a los clientes con calidez, respuestas dinámicas, asesoramiento experto en repostería y tono cercano colombiano." }],
          },
          ...history.slice(-4).map((h) => ({
            role: h.role === "bot" ? "model" : "user",
            parts: [{ text: h.text }],
          })),
          {
            role: "user",
            parts: [{ text: message }],
          },
        ];

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents,
              generationConfig: {
                temperature: 0.75,
                maxOutputTokens: 350,
              },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidateText && candidateText.trim().length > 0) {
            return NextResponse.json({ reply: candidateText.trim() });
          }
        }
      } catch (err) {
        console.warn("Gemini API error, usando motor local avanzado:", err);
      }
    }

    const reply = motorLocalAvanzado(message, history);
    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Chatbot API error:", error);
    return NextResponse.json({
      reply: "¡Hola! Para una respuesta inmediata, también puedes escribirnos directamente a nuestro WhatsApp oficial: **312 316 2831** 📲",
    });
  }
}
