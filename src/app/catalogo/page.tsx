"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { PRODUCTOS_EJEMPLO, CATEGORIAS, Producto } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

function CatalogoContent() {
  const searchParams = useSearchParams();
  const categoriaQuery = searchParams.get("categoria");

  const [search, setSearch] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("todos");
  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_EJEMPLO);

  useEffect(() => {
    // 1. Carga inicial rápida desde caché
    let localTimestamp = 0;
    try {
      const saved = localStorage.getItem("tys_admin_products");
      const ts = localStorage.getItem("tys_admin_timestamp");
      if (ts) localTimestamp = Number(ts);
      if (saved) {
        setProductos(JSON.parse(saved));
      }
    } catch {}

    // 2. Sincronización en segundo plano con la API del servidor
    fetch("/api/productos")
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.productos) && data.productos.length > 0) {
          const serverTimestamp = Number(data.timestamp || 0);
          if (serverTimestamp >= localTimestamp || localTimestamp === 0) {
            setProductos(data.productos);
            try {
              localStorage.setItem("tys_admin_products", JSON.stringify(data.productos));
              if (serverTimestamp > 0) {
                localStorage.setItem("tys_admin_timestamp", String(serverTimestamp));
              }
            } catch {}
          }
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (categoriaQuery && CATEGORIAS.some((c) => c.id === categoriaQuery)) {
      setCategoriaActiva(categoriaQuery);
    } else if (!categoriaQuery) {
      setCategoriaActiva("todos");
    }
  }, [categoriaQuery]);

  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const matchSearch =
        p.nombre.toLowerCase().includes(search.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(search.toLowerCase());
      const matchCategoria =
        categoriaActiva === "todos" || p.categoria === categoriaActiva;
      return matchSearch && matchCategoria;
    });
  }, [productos, search, categoriaActiva]);

  return (
    <div className="min-h-screen pt-28 sm:pt-28 bg-[#fbf5f2] dark:bg-[#0f0305] text-[#1c0608] dark:text-[#fde8e8] transition-colors duration-300">
      {/* ── HEADER ROJO IMPONENTE CON TRANSICIÓN SUAVE (RESPONSIVE MÓVIL) ── */}
      <div className="relative bg-gradient-to-br from-red-950 via-red-900 to-red-800 dark:from-[#110103] dark:via-[#42040c] dark:to-[#1f0206] py-12 sm:py-16 px-4 text-center text-white overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-[10px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-3 sm:mb-4">
            Tortas y Snak&apos;s • Andrés Suárez
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-2 sm:mb-3 tracking-tight">
            Catálogo Oficial de Repostería 🎂
          </h1>
          <p className="text-red-100/90 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed px-2">
            Explora todas nuestras variedades artesanales de tortas, ponqués en empaque individual y delicias listas para distribución y eventos.
          </p>
        </div>

        {/* Degradado suave al pie del banner */}
        <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-14 bg-gradient-to-t from-[#fbf5f2] dark:from-[#0f0305] to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
        {/* Barra de búsqueda limpia */}
        <div className="max-w-2xl mx-auto mb-6 sm:mb-8">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-700 dark:text-red-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar torta, ponqué, sabor o presentación..."
              className="w-full pl-11 pr-4 py-3 sm:py-3.5 rounded-2xl border border-red-200/80 dark:border-red-900/60 bg-[#fffdfc] dark:bg-[#1a0508] dark:text-white focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 transition-all text-xs sm:text-sm shadow-xs"
            />
          </div>
        </div>

        {/* Pestañas de categorías con desplazamiento horizontal táctil suave */}
        <div className="flex gap-2 sm:gap-2.5 overflow-x-auto pb-2 mb-6 sm:mb-8 justify-start sm:justify-center no-scrollbar px-1">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaActiva(cat.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 active:scale-98 ${
                categoriaActiva === cat.id
                  ? "bg-gradient-to-r from-red-950 to-red-800 dark:from-red-900 dark:to-red-700 text-white shadow-md shadow-red-950/20 scale-[1.02]"
                  : "bg-[#fffdfc] dark:bg-[#1a0508] text-gray-700 dark:text-red-200 border border-red-100 dark:border-red-900/50 hover:border-red-300 dark:hover:border-red-700 hover:text-red-900 dark:hover:text-amber-400 shadow-xs"
              }`}
            >
              <span className="text-sm">{cat.emoji}</span>
              <span>{cat.nombre}</span>
            </button>
          ))}
        </div>

        {/* Resumen de resultados */}
        <div className="flex items-center justify-between mb-6 border-b border-red-100/60 dark:border-red-950/60 pb-3">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-red-200/80 font-medium">
            Mostrando <strong className="text-red-900 dark:text-amber-400">{productosFiltrados.length}</strong> productos
            {categoriaActiva !== "todos" && (
              <span> en la categoría seleccionada</span>
            )}
          </p>
          {(search || categoriaActiva !== "todos") && (
            <button
              onClick={() => {
                setSearch("");
                setCategoriaActiva("todos");
              }}
              className="text-xs font-bold text-red-800 dark:text-amber-400 hover:underline cursor-pointer"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Cuadrícula de productos espaciosa */}
        {productosFiltrados.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {productosFiltrados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl border border-red-100/60 dark:border-red-900/50 p-8 max-w-md mx-auto">
            <span className="text-4xl mb-3 block">🔍</span>
            <h3 className="font-extrabold text-base text-gray-900 dark:text-white mb-1">
              No encontramos productos
            </h3>
            <p className="text-xs text-gray-500 dark:text-red-200/70 mb-4">
              Prueba con otro término de búsqueda o selecciona otra categoría.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategoriaActiva("todos");
              }}
              className="bg-red-800 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Ver todos los productos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CatalogoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 text-center text-xs text-gray-400">Cargando catálogo...</div>}>
      <CatalogoContent />
    </Suspense>
  );
}
