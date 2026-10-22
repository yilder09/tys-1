import { NextRequest, NextResponse } from "next/server";

// ── Base de conocimiento del chatbot ──
const PRODUCTOS = [
  { nombre: "Torta de Chocolate Belga", precio: 85000, categoria: "tortas", porciones: "12-15", keywords: ["chocolate", "torta", "belga", "ganache"] },
  { nombre: "Cupcakes Red Velvet (x6)", precio: 32000, categoria: "cupcakes", porciones: "6", keywords: ["cupcake", "red velvet", "queso crema", "rojo"] },
  { nombre: "Macarons Surtidos (x12)", precio: 45000, categoria: "macarons", porciones: "12", keywords: ["macaron", "frances", "variados", "surtido"] },
  { nombre: "Torta Tres Leches", precio: 65000, categoria: "tortas", porciones: "10-12", keywords: ["tres leches", "torta", "crema", "frutas"] },
  { nombre: "Cheesecake de Frutos Rojos", precio: 55000, categoria: "cheesecakes", porciones: "8-10", keywords: ["cheesecake", "frutos rojos", "queso", "fresa"] },
  { nombre: "Brownie con Nueces (x9)", precio: 28000, categoria: "brownies", porciones: "9", keywords: ["brownie", "nueces", "chocolate", "fudgy"] },
  { nombre: "Donuts Glaseados (x12)", precio: 38000, categoria: "donuts", porciones: "12", keywords: ["donut", "dona", "glaseado", "colores"] },
];

function formatPrecio(precio: number) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(precio);
}

function generarRespuesta(mensaje: string): string {
  const msg = mensaje.toLowerCase().trim();

  // Saludos
  if (/^(hola|buenas|buenos|buen|hey|hi|saludos|ola)/.test(msg)) {
    return "¡Hola! 🍰 Soy Dulci, la asistente de **Tortas Y Snak's**. Puedo ayudarte a explorar nuestro catálogo, conocer precios o saber cómo hacer un pedido. ¿En qué te puedo ayudar?";
  }

  // Buscar por producto específico
  const productoEncontrado = PRODUCTOS.find(p =>
    p.keywords.some(k => msg.includes(k)) || msg.includes(p.nombre.toLowerCase())
  );
  if (productoEncontrado) {
    return `🍰 **${productoEncontrado.nombre}**\n\n💰 Precio: **${formatPrecio(productoEncontrado.precio)}**\n👥 Porciones: ${productoEncontrado.porciones}\n\nPara hacer tu pedido, contáctanos por WhatsApp 📱 al **312 316 2831**. ¡Con gusto te atendemos!`;
  }

  // Preguntas por categoría
  if (msg.includes("torta")) {
    const tortas = PRODUCTOS.filter(p => p.categoria === "tortas");
    return `🎂 Tenemos estas **tortas** disponibles:\n\n${tortas.map(t => `• ${t.nombre} — ${formatPrecio(t.precio)}`).join("\n")}\n\n¿Cuál te interesa? Pregúntame por cualquiera y te doy más detalles.`;
  }
  if (msg.includes("cupcake")) {
    const c = PRODUCTOS.find(p => p.categoria === "cupcakes")!;
    return `🧁 **${c.nombre}** — ${formatPrecio(c.precio)} (${c.porciones} unidades). ¡Perfectos para cualquier ocasión!`;
  }
  if (msg.includes("brownie")) {
    const b = PRODUCTOS.find(p => p.categoria === "brownies")!;
    return `🍫 **${b.nombre}** — ${formatPrecio(b.precio)} (${b.porciones} unidades). Densos, fudgy y con nueces tostadas. 😋`;
  }
  if (msg.includes("donut") || msg.includes("dona")) {
    const d = PRODUCTOS.find(p => p.categoria === "donuts")!;
    return `🍩 **${d.nombre}** — ${formatPrecio(d.precio)} (${d.porciones} unidades). Con glaseado de colores y toppings variados.`;
  }
  if (msg.includes("macaron")) {
    const m = PRODUCTOS.find(p => p.categoria === "macarons")!;
    return `🫧 **${m.nombre}** — ${formatPrecio(m.precio)} (${m.porciones} unidades). En sabores: vainilla, chocolate, frambuesa, limón y pistache.`;
  }
  if (msg.includes("cheesecake") || msg.includes("queso")) {
    const ch = PRODUCTOS.find(p => p.categoria === "cheesecakes")!;
    return `🍮 **${ch.nombre}** — ${formatPrecio(ch.precio)} (${ch.porciones} porciones). Cremoso con base de galleta y coulis de frutos rojos.`;
  }

  // Ver todos los productos / catálogo
  if (msg.includes("catalogo") || msg.includes("catálogo") || msg.includes("todo") || msg.includes("todos") || msg.includes("productos") || msg.includes("menu") || msg.includes("menú")) {
    return `🛍️ Aquí está nuestro catálogo completo:\n\n${PRODUCTOS.map(p => `• **${p.nombre}** — ${formatPrecio(p.precio)}`).join("\n")}\n\nPuedes ver las fotos en nuestra página de [Catálogo](/catalogo). ¿Algo te llama la atención?`;
  }

  // Preguntas de precio
  if (msg.includes("precio") || msg.includes("costo") || msg.includes("cuánto") || msg.includes("cuanto") || msg.includes("vale") || msg.includes("valor")) {
    return `💰 Nuestros precios van desde **${formatPrecio(28000)}** hasta **${formatPrecio(85000)}** dependiendo del producto. Dime qué producto te interesa y te doy el precio exacto. También puedes ver todos los precios en el [Catálogo](/catalogo).`;
  }

  // Pedidos / cómo pedir
  if (msg.includes("pedir") || msg.includes("pedido") || msg.includes("comprar") || msg.includes("ordenar") || msg.includes("encargar")) {
    return `📦 ¡Hacer un pedido es muy fácil! Solo escríbenos por WhatsApp al **312 316 2831** indicando:\n\n1️⃣ El producto que quieres\n2️⃣ La cantidad\n3️⃣ La fecha que necesitas\n\nNos encargamos del resto. ¡Te esperamos! 🍰`;
  }

  // Distribución / tienda a tienda
  if (msg.includes("tienda") || msg.includes("distribucion") || msg.includes("distribución") || msg.includes("distribuidor") || msg.includes("negocio") || msg.includes("vender")) {
    return `🏪 ¡Excelente! Ofrecemos **distribución tienda a tienda** desde 2010. Si tienes un negocio y quieres vender nuestros productos, contáctanos al WhatsApp **312 316 2831** y te explicamos todo sobre las condiciones y precios de mayoreo.`;
  }

  // Domicilio / envío
  if (msg.includes("domicilio") || msg.includes("envio") || msg.includes("envío") || msg.includes("delivery") || msg.includes("entreg")) {
    return `🚚 Sí, hacemos **entrega a domicilio y distribución tienda a tienda**. Para coordinar la entrega, escríbenos al WhatsApp **312 316 2831** con tu dirección y el pedido. ¡Con gusto llegamos donde estés!`;
  }

  // Ingredientes / alérgenos
  if (msg.includes("ingrediente") || msg.includes("alergeno") || msg.includes("alérgeno") || msg.includes("gluten") || msg.includes("lactosa") || msg.includes("vegano")) {
    return `🌿 Para información detallada sobre ingredientes y alérgenos de cada producto, contáctanos directamente al WhatsApp **312 316 2831**. Con gusto te resolvemos cualquier duda sobre componentes específicos.`;
  }

  // Personalizado / cumpleaños / evento
  if (msg.includes("personalizado") || msg.includes("cumpleaños") || msg.includes("boda") || msg.includes("evento") || msg.includes("especial") || msg.includes("decorar")) {
    return `🎉 ¡Hacemos pedidos personalizados! Para tortas decoradas para cumpleaños, bodas u eventos especiales, contáctanos con **mínimo 3 días de anticipación** al WhatsApp **312 316 2831**. Cuéntanos la ocasión y el diseño que tienes en mente 🍰`;
  }

  // Horarios
  if (msg.includes("horario") || msg.includes("hora") || msg.includes("cuando") || msg.includes("cuándo") || msg.includes("abierto")) {
    return `🕐 Para conocer nuestros horarios de atención y entrega, comunícate con nosotros al WhatsApp **312 316 2831**. ¡Siempre buscamos la manera de atenderte!`;
  }

  // Despedida
  if (/^(gracias|grac|thanks|bye|adios|adiós|hasta|chao|chau)/.test(msg)) {
    return "¡Con mucho gusto! 🍰 Si necesitas algo más, aquí estaré. ¡Que disfrutes nuestros productos!";
  }

  // Respuesta por defecto
  return `Hmm, no estoy segura de entender bien tu pregunta 😊 Puedo ayudarte con:\n\n🍰 **Ver productos** — "¿qué productos tienen?"\n💰 **Precios** — "¿cuánto cuesta la torta?"\n📦 **Pedidos** — "¿cómo hago un pedido?"\n🏪 **Distribución** — "quiero vender sus productos"\n\nO escríbenos directamente al **WhatsApp: 312 316 2831** 📱`;
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ reply: "No pude entender tu mensaje. ¿Puedes repetirlo? 😊" });
    }

    // Intentar con Gemini si hay API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "TU_API_KEY_DE_GEMINI_AQUI") {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `Eres Dulci, asistente de "Tortas Y Snak's", distribuidora de repostería tienda a tienda desde 2010. Sé amable y usa emojis. Responde en español de forma concisa.\n\nProductos: Torta Chocolate $85.000, Cupcakes Red Velvet x6 $32.000, Macarons x12 $45.000, Torta Tres Leches $65.000, Cheesecake Frutos Rojos $55.000, Brownie x9 $28.000, Donuts x12 $38.000.\n\nWhatsApp: 312 316 2831.\n\nCliente: ${message}\nDulci:`,
                }],
              }],
              generationConfig: { temperature: 0.7, maxOutputTokens: 250 },
            }),
          }
        );
        if (response.ok) {
          const data = await response.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) return NextResponse.json({ reply });
        }
      } catch {
        // Si Gemini falla, caemos al sistema de reglas
      }
    }

    // Sistema de reglas (funciona siempre, sin API key)
    const reply = generarRespuesta(message);
    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Chatbot error:", error);
    return NextResponse.json({
      reply: "¡Ups! Algo salió mal. Para pedidos urgentes escríbenos al **312 316 2831** 📱",
    });
  }
}
