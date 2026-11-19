import { NextRequest, NextResponse } from "next/server";
import { PRODUCTOS_EJEMPLO, Producto } from "@/lib/data";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import fs from "fs";
import path from "path";

// Rutas de almacenamiento local de respaldo
const DB_LOCAL_PATH = path.join(process.cwd(), "src", "data", "productos-db.json");
const DB_TMP_PATH = path.join("/tmp", "tys_productos_db.json");
const TIMESTAMP_LOCAL_PATH = path.join(process.cwd(), "src", "data", "productos-timestamp.txt");
const TIMESTAMP_TMP_PATH = path.join("/tmp", "tys_productos_timestamp.txt");

// Memoria en caliente para respuestas instantáneas
let memoryProducts: Producto[] | null = null;
let memoryTimestamp: number = 0;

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

  // 1. Intentar cargar desde el archivo en src/data
  try {
    if (fs.existsSync(DB_LOCAL_PATH)) {
      const raw = fs.readFileSync(DB_LOCAL_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryProducts = parsed;
        return memoryProducts;
      }
    }
  } catch {}

  // 2. Intentar cargar desde /tmp (serverless)
  try {
    if (fs.existsSync(DB_TMP_PATH)) {
      const raw = fs.readFileSync(DB_TMP_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryProducts = parsed;
        return memoryProducts;
      }
    }
  } catch {}

  memoryProducts = [...PRODUCTOS_EJEMPLO];
  return memoryProducts;
}

function saveStoredProductsLocal(products: Producto[], timestamp: number): boolean {
  memoryProducts = products;
  memoryTimestamp = timestamp;
  let savedSomewhere = false;

  try {
    const dir = path.dirname(DB_LOCAL_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB_LOCAL_PATH, JSON.stringify(products, null, 2), "utf8");
    fs.writeFileSync(TIMESTAMP_LOCAL_PATH, String(timestamp), "utf8");
    savedSomewhere = true;
  } catch {}

  try {
    fs.writeFileSync(DB_TMP_PATH, JSON.stringify(products, null, 2), "utf8");
    fs.writeFileSync(TIMESTAMP_TMP_PATH, String(timestamp), "utf8");
    savedSomewhere = true;
  } catch {}

  return savedSomewhere;
}

// ── GET: Obtener productos (Supabase en la nube con fallback local) ──
export async function GET() {
  try {
    // Si Supabase está configurado, consultar base de datos en tiempo real
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase
        .from("productos")
        .select("*")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        const productosMapeados: Producto[] = data.map((item: any) => ({
          id: item.id,
          nombre: item.nombre,
          descripcion: item.descripcion,
          precio: Number(item.precio || 0),
          categoria: item.categoria,
          imagen: item.imagen,
          disponible: Boolean(item.disponible),
          destacado: Boolean(item.destacado),
          porciones: item.porciones,
        }));

        memoryProducts = productosMapeados;
        return NextResponse.json({
          success: true,
          fuente: "supabase_cloud",
          productos: productosMapeados,
          total: productosMapeados.length,
          timestamp: Date.now(),
        });
      }
    }

    // Fallback local si Supabase no está configurado aún
    const productos = loadStoredProductsLocal();
    const timestamp = getStoredTimestamp();
    return NextResponse.json({
      success: true,
      fuente: "local_storage",
      productos,
      total: productos.length,
      timestamp,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error al obtener productos", productos: PRODUCTOS_EJEMPLO, timestamp: 0 },
      { status: 500 }
    );
  }
}

// ── POST: Guardar productos (Supabase en la nube con sincronización local) ──
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productos, password, timestamp } = body;

    // Validación de seguridad
    if (password !== "tortasysnaks2024") {
      return NextResponse.json(
        { success: false, error: "Contraseña incorrecta de administrador" },
        { status: 401 }
      );
    }

    if (!Array.isArray(productos) || productos.length === 0) {
      return NextResponse.json(
        { success: false, error: "Formato de productos inválido o lista vacía" },
        { status: 400 }
      );
    }

    const ts = typeof timestamp === "number" && timestamp > 0 ? timestamp : Date.now();
    let guardadoEnSupabase = false;

    // Si Supabase está configurado, guardar en la base de datos PostgreSQL
    if (isSupabaseConfigured() && supabase) {
      try {
        // Eliminar productos antiguos y reinsertar catálogo actualizado
        const filas = productos.map((p: Producto) => ({
          id: p.id,
          nombre: p.nombre,
          descripcion: p.descripcion,
          precio: p.precio || 0,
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
          // Eliminar productos de la base de datos que ya no existan en la lista
          const idsActuales = productos.map((p) => p.id);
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
      } catch (err) {
        console.error("Error al persistir en Supabase:", err);
      }
    }

    // Guardar también en respaldo local y memoria
    saveStoredProductsLocal(productos, ts);

    return NextResponse.json({
      success: true,
      mensaje: guardadoEnSupabase
        ? "¡Productos guardados permanentemente en la nube (Supabase) y sincronizados!"
        : "Productos guardados en servidor local y respaldo de memoria.",
      fuente: guardadoEnSupabase ? "supabase_cloud" : "local_storage",
      total: productos.length,
      timestamp: ts,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error al guardar productos en el servidor" },
      { status: 500 }
    );
  }
}
