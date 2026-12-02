import { NextRequest, NextResponse } from "next/server";
import { Producto } from "@/lib/data";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import fs from "fs";
import path from "path";

interface ChatMessage {
  role: "user" | "bot" | "model";
  text: string;
}

async function getCatalogoActual(): Promise<Producto[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from("productos")
        .select("id, nombre, descripcion, categoria, imagen, disponible, destacado, porciones");
      if (!error && data && data.length > 0) {
        return data as Producto[];
      }
    } catch {}
  }

  try {
    const dbPath = path.join(process.cwd(), "src", "data", "productos-db.json");
    if (fs.existsSync(dbPath)) {
      const raw = fs.readFileSync(dbPath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as Producto[];
    }
  } catch {}

  return [];
}

function buildSystemPrompt(productos: Producto[]) {
  const listaProductos = productos
    .map((p) => `- [${p.categoria.toUpperCase()}] ${p.nombre} (${p.porciones}): ${p.descripcion}`)
    .join("\n");

  return `Eres "Torti", el asistente comercial virtual e inteligente de "Tortas y Snak's" (TyS).
Fundada en 2010 por Andrés Suárez en Colombia, TyS cuenta con más de 14 años de experiencia en la distribución directa TIENDA A TIENDA de repostería artesanal.

Tu personalidad:
- Eres amable, dinámico, conversador, persuasivo y experto en atención a comerciantes y clientes.
- NO publiques precios numéricos ni inventes valores. Explica que los valores y descuentos por volumen se cotizan directamente por WhatsApp (+57 312 316 2831).
- Responde únicamente con los productos reales disponibles en nuestro catálogo actual.

NUESTRO CATÁLOGO ACTUAL:
${listaProductos}

Reglas de respuesta:
- Habla en español cálido colombiano profesional.
- Usa formato Markdown legible con negritas y emojis pertinentes.
- Mantén las respuestas fluidas y concisas.`;
}

function motorLocalAvanzado(mensaje: string, productos: Producto[]): string {
  const m = mensaje.toLowerCase().trim();

  // 1. Consulta sobre sabores o catálogo completo
  if (m.includes("sabor") || m.includes("tienen") || m.includes("productos") || m.includes("catalogo") || m.includes("catálogo")) {
    if (productos.length > 0) {
      const lista = productos
        .map((p) => `• **${p.nombre}** (${p.porciones})`)
        .join("\n");
      return `🎂 **Nuestro Catálogo Actual en Tortas y Snak's:**\n\n${lista}\n\nTodos elaborados artesanalmente para distribución tienda a tienda y eventos. ¿Cuál te gustaría cotizar por WhatsApp?`;
    }
  }

  // 2. Recomendaciones para eventos o número de personas
  const matchPersonas = m.match(/(\d+)\s*(personas|invitados|amigos|porciones|niños|platos)/);
  if (matchPersonas || m.includes("evento") || m.includes("fiesta") || m.includes("reunion") || m.includes("reunión") || m.includes("cumpleaños")) {
    return `¡Para eventos y reuniones te recomendamos nuestras especialidades frescas! 🎉\n\n• **Torta Decorada** (x 14 und) o **Brazo de Reina** (x 14 und).\n• **Torta de Queso** (x 12 und) o **Torta de Vainilla** (x 12 und).\n• **Mantecada tradicional** (x 10 o x 16 und) ideal para compartir.\n\nEscríbenos directamente al WhatsApp **312 316 2831** para coordinar tu pedido 📱`;
  }

  // 3. Tendero / Negocio / Ganancias / Rutas de distribución
  if (m.includes("ganancia") || m.includes("margen") || m.includes("tienda") || m.includes("local") || m.includes("distribuidor") || m.includes("revender") || m.includes("por mayor") || m.includes("mayoreo") || m.includes("ruta")) {
    return `🏪 ¡Excelente! Para dueños de tiendas y minimercados, nuestro modelo con **Andrés Suárez** desde **2010** está pensado para darte **alta rotación y buen margen**:\n\n• **Brazo de Reina (x 14 und)** y **Mantecada (x 10 o x 16 und)**: De altísima rotación diaria en mostrador.\n• **Torta de Queso (x 12 und)**, **Torta de Vainilla (x 12 und)** y **Torta Decorada (x 14 und)**: Ideales para exhibición en vitrina.\n• **Rutas directas**: Te visitamos periódicamente en tu negocio sin fletes extra.\n\nEscríbenos al **312 316 2831** para verificar la ruta en tu sector.`;
  }

  // 4. Precios y cotizaciones (sin valores públicos)
  if (m.includes("precio") || m.includes("cuesta") || m.includes("vale") || m.includes("valor") || m.includes("cotiz") || m.includes("cuanto") || m.includes("cuánto")) {
    return `📋 **Cotizaciones Personalizadas TyS**:\n\nEn el sitio web no manejamos valores fijos públicos porque ofrecemos tarifas especiales según la presentación, volumen y ruta:\n\n• 🏪 **Para Tiendas y Negocios**: Cotizaciones mayoristas directas.\n• 🎂 **Para Eventos y Familias**: Atención según cantidad y entrega.\n\n📱 Don Andrés Suárez te atiende directamente por WhatsApp (**312 316 2831**). ¿Deseas cotizar alguno de nuestros productos?`;
  }

  // 5. Conservación, frescura o ingredientes
  if (m.includes("dura") || m.includes("vence") || m.includes("fresco") || m.includes("conserva") || m.includes("nevera") || m.includes("refriger") || m.includes("ingrediente")) {
    return `🌿 **Calidad y frescura TyS**:\n\nTodos nuestros productos (**Brazo de Reina**, **Torta de Queso**, **Torta Decorada**, **Mantecada** y **Torta de Vainilla**) son horneados con ingredientes frescos de primera calidad y distribuidos directamente para garantizar máxima suavidad y duración en tu vitrina.\n\n¿Deseas consultar disponibilidad de alguno?`;
  }

  // 6. Saludo interactivo
  if (/^(hola|buenas|buenos|ola|que tal|q tal|buen dia)/.test(m)) {
    return `¡Hola! 👋 Qué gusto saludarte. Soy **Torti**, tu asesor en **Tortas y Snak's**.\n\nContamos con **Brazo de Reina (x 14 und)**, **Torta de Queso (x 12 und)**, **Torta Decorada (x 14 und)**, **Mantecada (x 10 o x 16 und)** y **Torta de Vainilla (x 12 und)**. ¿Sobre cuál te gustaría cotizar?`;
  }

  // 7. Si menciona un producto puntual
  const prod = productos.find(
    (p) => m.includes(p.nombre.toLowerCase()) || p.nombre.toLowerCase().includes(m)
  );
  if (prod) {
    return `🍰 **${prod.nombre}**\n\n📌 *Detalles:* ${prod.descripcion}\n👥 *Presentación:* ${prod.porciones}\n📦 *Línea:* ${prod.categoria.toUpperCase()}\n\n¿Te gustaría cotizar este producto por WhatsApp al **312 316 2831**?`;
  }

  // 8. Despedida o agradecimiento
  if (m.includes("gracias") || m.includes("vale") || m.includes("perfecto") || m.includes("listo") || m.includes("chao") || m.includes("adios")) {
    return `¡Con todo el gusto! 😊 Recuerda que para pedidos o consulta de rutas nos encuentras siempre en WhatsApp al **312 316 2831**.\n\n¡Que tengas un excelente día! 🍰✨`;
  }

  // 9. Respuesta conversacional abierta
  return `Entiendo lo que buscas 😊 En **Tortas y Snak's** te ofrecemos:\n\n• **Brazo de Reina** (x 14 und)\n• **Torta de Queso** (x 12 und)\n• **Torta Decorada** (x 14 und)\n• **Mantecada** (x 10 o x 16 und)\n• **Torta de Vainilla** (x 12 und)\n\nEscríbenos directamente a WhatsApp (**312 316 2831**) o dime cuál presentación te interesa cotizar.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = body.message || "";
    const history: ChatMessage[] = body.history || [];

    if (!message.trim()) {
      return NextResponse.json({ reply: "¡Hola! Escríbeme tu pregunta y con gusto te asesoro. 😊" });
    }

    const productos = await getCatalogoActual();
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "TU_API_KEY_DE_GEMINI_AQUI" && apiKey.length > 10) {
      try {
        const contents = [
          {
            role: "user",
            parts: [{ text: buildSystemPrompt(productos) }],
          },
          {
            role: "model",
            parts: [{ text: "Entendido. Soy Torti de Tortas y Snak's (TyS) de Andrés Suárez. Atenderé únicamente con el catálogo real vigente y sin mostrar precios." }],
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

    const reply = motorLocalAvanzado(message, productos);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chatbot API error:", error);
    return NextResponse.json({
      reply: "¡Hola! Para una respuesta inmediata, escríbenos directamente a nuestro WhatsApp oficial: **312 316 2831** 📲",
    });
  }
}
