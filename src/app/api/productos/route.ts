import { NextRequest, NextResponse } from "next/server";
import { PRODUCTOS_EJEMPLO, Producto } from "@/lib/data";
import fs from "fs";
import path from "path";

// Rutas de almacenamiento local y en entorno serverless
const DB_LOCAL_PATH = path.join(process.cwd(), "src", "data", "productos-db.json");
const DB_TMP_PATH = path.join("/tmp", "tys_productos_db.json");

// Memoria en caliente para respuestas instantáneas
let memoryProducts: Producto[] | null = null;

function loadStoredProducts(): Producto[] {
  if (memoryProducts && memoryProducts.length > 0) {
    return memoryProducts;
  }

  // 1. Intentar cargar desde el archivo en src/data (local / servidor)
  try {
    if (fs.existsSync(DB_LOCAL_PATH)) {
      const raw = fs.readFileSync(DB_LOCAL_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryProducts = parsed;
        return memoryProducts;
      }
    }
  } catch (err) {
    // Continuar al siguiente método si falla
  }

  // 2. Intentar cargar desde /tmp (entornos serverless en Vercel)
  try {
    if (fs.existsSync(DB_TMP_PATH)) {
      const raw = fs.readFileSync(DB_TMP_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryProducts = parsed;
        return memoryProducts;
      }
    }
  } catch (err) {
    // Continuar al siguiente método si falla
  }

  // 3. Fallback predeterminado a los productos base de la pastelería
  memoryProducts = [...PRODUCTOS_EJEMPLO];
  return memoryProducts;
}

function saveStoredProducts(products: Producto[]): boolean {
  memoryProducts = products;
  let savedSomewhere = false;

  // Intentar guardar en src/data/productos-db.json
  try {
    const dir = path.dirname(DB_LOCAL_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_LOCAL_PATH, JSON.stringify(products, null, 2), "utf8");
    savedSomewhere = true;
  } catch (err) {
    // En Vercel el filesystem fuera de /tmp es de solo lectura
  }

  // Guardar en /tmp (funciona en serverless Vercel)
  try {
    fs.writeFileSync(DB_TMP_PATH, JSON.stringify(products, null, 2), "utf8");
    savedSomewhere = true;
  } catch (err) {
    // Ignorar si no está disponible
  }

  return savedSomewhere;
}

export async function GET() {
  try {
    const productos = loadStoredProducts();
    return NextResponse.json({
      success: true,
      productos,
      total: productos.length,
      timestamp: Date.now(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error al obtener productos", productos: PRODUCTOS_EJEMPLO },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productos, password } = body;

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

    saveStoredProducts(productos);

    return NextResponse.json({
      success: true,
      mensaje: "Productos actualizados y sincronizados en el servidor exitosamente",
      total: productos.length,
      timestamp: Date.now(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error al guardar productos en el servidor" },
      { status: 500 }
    );
  }
}
