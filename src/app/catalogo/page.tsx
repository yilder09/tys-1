"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PRODUCTOS_EJEMPLO, CATEGORIAS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

function CatalogoContent() {
  const searchParams = useSearchParams();
  const categoriaQuery = searchParams.get("categoria");

  const [search, setSearch] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("todos");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  useEffect(() => {
    if (categoriaQuery && CATEGORIAS.some((c) => c.id === categoriaQuery)) {
      setCategoriaActiva(categoriaQuery);
    }
  }, [categoriaQuery]);

  const productosFiltrados = useMemo(() => {
    return PRODUCTOS_EJEMPLO.filter((p) => {
      const matchSearch =
        p.nombre.toLowerCase().includes(search.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(search.toLowerCase());
      const matchCategoria =
        categoriaActiva === "todos" || p.categoria === categoriaActiva;
      const matchDisponible = !soloDisponibles || p.disponible;
      return matchSearch && matchCategoria && matchDisponible;
    });
  }, [search, categoriaActiva, soloDisponibles]);

  return (
    <div className="min-h-screen pt-20">
      {/* ── HEADER ROJO IMPONENTE ── */}
      <div className="relative bg-gradient-to-br from-red-950 via-red-900 to-red-800 py-16 px-4 text-center text-white overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Catálogo Oficial TyS • Distribución Tienda a Tienda
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">
            Nuestros Productos 🥩🎂
          </h1>
          <p className="text-red-100/90 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Tortas para ocasiones especiales, productos cárnicos seleccionados, paquetes individuales listos para mostrador y repostería artesanal.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Search & filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-700" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, ingrediente o línea de producto..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-red-200 bg-white focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 transition-all text-sm shadow-sm"
            />
          </div>

          {/* Solo disponibles toggle */}
          <label className="flex items-center gap-3 bg-white border border-red-200 px-5 py-3 rounded-2xl cursor-pointer shadow-sm select-none hover:border-red-400 transition-colors">
            <SlidersHorizontal size={16} className="text-red-700" />
            <span className="text-xs font-bold text-gray-700">Solo disponibles</span>
            <div
              onClick={() => setSoloDisponibles(!soloDisponibles)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                soloDisponibles ? "bg-red-800" : "bg-gray-200"
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  soloDisponibles ? "translate-x-5" : ""
                }`}
              />
            </div>
          </label>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2.5 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaActiva(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                categoriaActiva === cat.id
                  ? "bg-gradient-to-r from-red-900 to-red-700 text-white shadow-md shadow-red-950/25 scale-[1.02]"
                  : "bg-white text-gray-700 border border-red-100 hover:border-red-300 hover:text-red-900 shadow-sm"
              }`}
            >
              <span className="text-sm">{cat.emoji}</span>
              <span>{cat.nombre}</span>
            </button>
          ))}
        </div>

        {/* Results summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
            {productosFiltrados.length} {productosFiltrados.length === 1 ? "producto" : "productos"} en catálogo
          </p>
          {categoriaActiva !== "todos" && (
            <button
              onClick={() => setCategoriaActiva("todos")}
              className="text-xs font-bold text-red-700 hover:text-red-900 flex items-center gap-1 hover:underline"
            >
              Ver todos los productos →
            </button>
          )}
        </div>

        {/* Products Grid */}
        {productosFiltrados.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {productosFiltrados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-red-100 p-8 shadow-sm">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No encontramos productos con ese filtro
            </h3>
            <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
              Intenta buscando con otra palabra o revisa nuestras demás categorías de productos.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategoriaActiva("todos");
                setSoloDisponibles(false);
              }}
              className="bg-red-800 text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-red-900 transition-colors shadow-md"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CatalogoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-32 text-center text-red-900 font-bold">
        Cargando catálogo TyS...
      </div>
    }>
      <CatalogoContent />
    </Suspense>
  );
}
