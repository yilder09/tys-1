import { NextRequest, NextResponse } from "next/server";
import { Producto } from "@/lib/data";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import fs from "fs";
import path from "path";

// Rutas de almacenamiento local de respaldo
const DB_LOCAL_PATH = path.join(process.cwd(), "src", "data", "productos-db.json");
const DB_TMP_PATH = path.join("/tmp", "tys_productos_db_v2.json");
const TIMESTAMP_LOCAL_PATH = path.join(process.cwd(), "src", "data", "productos-timestamp.txt");
const TIMESTAMP_TMP_PATH = path.join("/tmp", "tys_productos_timestamp_v2.txt");

// Memoria en caliente para respuestas instantáneas
let memoryProducts: Producto[] | null = null;
let memoryTimestamp: number = 0;

function sanitizeProducto(item: any): Producto {
  return {
    id: String(item.id),
    nombre: String(item.nombre),
    descripcion: String(item.descripcion),
    categoria: item.categoria === "individual" || item.categoria === "dulces" ? item.categoria : "tortas",
    imagen: String(item.imagen),
    disponible: Boolean(item.disponible),
    destacado: Boolean(item.destacado),
    porciones: String(item.porciones),
  };
}

function getStoredTimestamp(): number {
  if (memoryTimestamp > 0) return memoryTimestamp;
  try {
    if (fs.existsSync(TIMESTAMP_LOCAL_PATH)) {
      const val = parseInt(fs.readFileSync(TIMESTAMP_LOCAL_PATH, "utf8").trim(), 10);
      if (!isNaN(val) && val > 0) return val;
    }
  } catch {}
  try {
    if (fs.existsSync(TIMESTAMP_TMP_PATH)) {
      const val = parseInt(fs.readFileSync(TIMESTAMP_TMP_PATH, "utf8").trim(), 10);
      if (!isNaN(val) && val > 0) return val;
    }
  } catch {}
  return 0;
}

function loadStoredProductsLocal(): Producto[] {
  if (memoryProducts && memoryProducts.length > 0) {
    return memoryProducts;
  }

  // 1. Intentar cargar desde el archivo en src/data/productos-db.json
  try {
    if (fs.existsSync(DB_LOCAL_PATH)) {
      const raw = fs.readFileSync(DB_LOCAL_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryProducts = parsed.map(sanitizeProducto);
        return memoryProducts;
      }
    }
  } catch {}

  // 2. Intentar cargar desde /tmp (serverless)
  try {
    if (fs.existsSync(DB_TMP_PATH)) {
      const raw = fs.readFileSync(DB_TMP_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryProducts = parsed.map(sanitizeProducto);
        return memoryProducts;
      }
    }
  } catch {}

  return [];
}

function saveStoredProductsLocal(products: Producto[], timestamp: number): boolean {
  const sanitized = products.map(sanitizeProducto);
  memoryProducts = sanitized;
  memoryTimestamp = timestamp;
  let savedSomewhere = false;

  try {
    const dir = path.dirname(DB_LOCAL_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB_LOCAL_PATH, JSON.stringify(sanitized, null, 2), "utf8");
    fs.writeFileSync(TIMESTAMP_LOCAL_PATH, String(timestamp), "utf8");
    savedSomewhere = true;
  } catch {}

  try {
    fs.writeFileSync(DB_TMP_PATH, JSON.stringify(sanitized, null, 2), "utf8");
    fs.writeFileSync(TIMESTAMP_TMP_PATH, String(timestamp), "utf8");
    savedSomewhere = true;
  } catch {}

  return savedSomewhere;
}

// ── GET: Obtener productos (Supabase en la nube con respaldo JSON local) ──
export async function GET() {
  try {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase
        .from("productos")
        .select("id, nombre, descripcion, categoria, imagen, disponible, destacado, porciones, created_at")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        const productosMapeados: Producto[] = data.map(sanitizeProducto);
        memoryProducts = productosMapeados;
        return NextResponse.json(
          {
            success: true,
            fuente: "supabase_cloud",
            productos: productosMapeados,
            total: productosMapeados.length,
            timestamp: Date.now(),
          },
          { headers: { "Cache-Control": "no-store, max-age=0" } }
        );
      }
    }

    const productos = loadStoredProductsLocal();
    const timestamp = getStoredTimestamp();
    return NextResponse.json(
      {
        success: true,
        fuente: "local_storage",
        productos,
        total: productos.length,
        timestamp,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch {
    const fallback = loadStoredProductsLocal();
    return NextResponse.json(
      { success: false, error: "Error al obtener productos", productos: fallback, timestamp: 0 },
      { status: 500 }
    );
  }
}

// ── POST: Guardar productos (Supabase en la nube con sincronización local) ──
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productos, password, timestamp } = body;

    if (password !== "tortasysnaks2024") {
      return NextResponse.json(
        { success: false, error: "Contraseña incorrecta de administrador" },
        { status: 401 }
      );
    }

    if (!Array.isArray(productos)) {
      return NextResponse.json(
        { success: false, error: "Formato de productos inválido" },
        { status: 400 }
      );
    }

    const sanitized = productos.map(sanitizeProducto);
    const ts = typeof timestamp === "number" && timestamp > 0 ? timestamp : Date.now();
    let guardadoEnSupabase = false;

    if (isSupabaseConfigured() && supabase) {
      try {
        if (sanitized.length > 0) {
          const filas = sanitized.map((p) => ({
            id: p.id,
            nombre: p.nombre,
            descripcion: p.descripcion,
            precio: 0,
            categoria: p.categoria,
            imagen: p.imagen,
            disponible: p.disponible,
            destacado: p.destacado,
            porciones: p.porciones,
            updated_at: new Date().toISOString(),
          }));

          const { error: upsertError } = await supabase
            .from("productos")
            .upsert(filas, { onConflict: "id" });

          if (!upsertError) {
            const idsActuales = sanitized.map((p) => p.id);
            const { data: todos } = await supabase.from("productos").select("id");
            if (todos) {
              const idsABorrar = todos
                .map((t: any) => t.id)
                .filter((id: string) => !idsActuales.includes(id));
              if (idsABorrar.length > 0) {
                await supabase.from("productos").delete().in("id", idsABorrar);
              }
            }
            guardadoEnSupabase = true;
          }
        } else {
          const { data: todos } = await supabase.from("productos").select("id");
          if (todos && todos.length > 0) {
            await supabase.from("productos").delete().in("id", todos.map((t: any) => t.id));
          }
          guardadoEnSupabase = true;
        }
      } catch (err) {
        console.error("Error al persistir en Supabase:", err);
      }
    }

    saveStoredProductsLocal(sanitized, ts);

    return NextResponse.json({
      success: true,
      mensaje: guardadoEnSupabase
        ? "¡Productos guardados permanentemente en Supabase y sincronizados!"
        : "Productos guardados en servidor local y respaldo de memoria.",
      fuente: guardadoEnSupabase ? "supabase_cloud" : "local_storage",
      total: sanitized.length,
      timestamp: ts,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Error al guardar productos en el servidor" },
      { status: 500 }
    );
  }
}
