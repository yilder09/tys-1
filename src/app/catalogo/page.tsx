"use client";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PRODUCTOS_EJEMPLO, CATEGORIAS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function CatalogoPage() {
  const [search, setSearch] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("todos");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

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
    <div className="min-h-screen pt-20 bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-800 to-amber-700 py-16 px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          Nuestro Catálogo 🛍️
        </h1>
        <p className="text-white/90 text-lg max-w-xl mx-auto">
          Todos nuestros productos disponibles para tu tienda. ¡Frescos y con sabor garantizado!
        </p>
        <p className="text-white/90 text-lg max-w-xl mx-auto">
          Descubre toda nuestra selección artesanal. ¡Hecha con amor para ti!
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Search & filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-rose-100 bg-white focus:outline-none focus:border-rose-400 transition-colors text-sm shadow-sm"
            />
          </div>

          {/* Solo disponibles toggle */}
          <label className="flex items-center gap-3 bg-white border border-rose-100 px-4 py-3 rounded-2xl cursor-pointer shadow-sm select-none">
            <SlidersHorizontal size={16} className="text-rose-500" />
            <span className="text-sm font-medium text-gray-600">Solo disponibles</span>
            <div
              onClick={() => setSoloDisponibles(!soloDisponibles)}
              className={`relative w-10 h-5 rounded-full transition-colors ${soloDisponibles ? "bg-rose-800" : "bg-gray-200"}`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${soloDisponibles ? "translate-x-5" : ""}`}
              />
            </div>
          </label>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaActiva(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                categoriaActiva === cat.id
                  ? "bg-gradient-to-r from-rose-800 to-amber-700 text-white shadow-md shadow-rose-200"
                  : "bg-white text-rose-900 border border-rose-100 hover:border-rose-300"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.nombre}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-400 mb-6">
          {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? "s" : ""} encontrado{productosFiltrados.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        {productosFiltrados.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {productosFiltrados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍰</div>
            <h3 className="text-xl font-bold text-rose-950 mb-2">No encontramos ese producto</h3>
            <p className="text-gray-500 text-sm">Intenta con otra búsqueda o pregúntale a Dulci 💬</p>
          </div>
        )}
      </div>
    </div>
  );
}
