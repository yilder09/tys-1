"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTOS_EJEMPLO, CATEGORIAS, formatPrecio, Producto } from "@/lib/data";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, Lock, Eye, Upload, Globe, Check, Star, Clock, PackageCheck, Sparkles, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const ADMIN_PASSWORD = "tortasysnaks2024";

const FOTOS_PRESET_ONLINE = [
  { nombre: "Torta de Chocolate", url: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5994?w=600&q=80", cat: "tortas" },
  { nombre: "Torta Tres Leches", url: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80", cat: "tortas" },
  { nombre: "Torta Frutos Rojos", url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80", cat: "tortas" },
  { nombre: "Torta Cítrica / Maracuyá", url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80", cat: "tortas" },
  { nombre: "Cheesecake Horneado", url: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80", cat: "tortas" },
  { nombre: "Torta de Zanahoria", url: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80", cat: "tortas" },
  { nombre: "Ponqué Vainilla en Blíster", url: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=600&q=80", cat: "individual" },
  { nombre: "Torta Marmolada Individual", url: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=600&q=80", cat: "individual" },
  { nombre: "Brownie Fudgy", url: "https://images.unsplash.com/photo-1617805090820-1cf7ba5e2e49?w=600&q=80", cat: "individual" },
  { nombre: "Galletas de Avena", url: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80", cat: "individual" },
  { nombre: "Muffins con Chispas", url: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600&q=80", cat: "individual" },
  { nombre: "Alfajores de Arequipe", url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80", cat: "dulces" },
  { nombre: "Macarons Franceses", url: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80", cat: "dulces" },
  { nombre: "Cupcakes Decorados", url: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&q=80", cat: "dulces" },
  { nombre: "Donuts Glaseadas", url: "https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?w=600&q=80", cat: "dulces" },
];

const EMPTY_PRODUCTO: Omit<Producto, "id"> = {
  nombre: "",
  descripcion: "",
  precio: 0,
  categoria: "tortas",
  imagen: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5994?w=600&q=80",
  disponible: true,
  destacado: false,
  porciones: "10-12 porciones",
};

export default function AdminPage() {
  const [autenticado, setAutenticado] = useState(false);
  const [password, setPassword] = useState("");
  const [errorAuth, setErrorAuth] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_EJEMPLO);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [creando, setCreando] = useState(false);
  const [form, setForm] = useState<Omit<Producto, "id">>(EMPTY_PRODUCTO);
  const [origenFoto, setOrigenFoto] = useState<"preset" | "url" | "archivo">("preset");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cargar productos guardados localmente si existen
  useEffect(() => {
    try {
      const guardados = localStorage.getItem("tys_admin_products");
      if (guardados) {
        setProductos(JSON.parse(guardados));
      }
    } catch {
      // Ignorar errores de parsing
    }
  }, []);

  const actualizarProductos = (nuevos: Producto[]) => {
    setProductos(nuevos);
    try {
      localStorage.setItem("tys_admin_products", JSON.stringify(nuevos));
    } catch {
      // Ignorar errores de storage
    }
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAutenticado(true);
      setErrorAuth(false);
    } else {
      setErrorAuth(true);
    }
  };

  if (!autenticado) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gradient-to-br from-red-950 via-red-900 to-red-800 px-4">
        <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-sm text-center border border-red-200 dark:border-red-900/60">
          <div className="flex justify-center mb-5">
            <BrandLogo size="md" />
          </div>
          <h1 className="text-xl font-black text-gray-950 dark:text-white mb-1">Panel de Control TyS</h1>
          <p className="text-gray-500 dark:text-red-200/70 text-xs mb-6">Ingresa tu contraseña para administrar el catálogo</p>
          <div className="relative mb-3">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-red-700 dark:text-red-400" />
            <input
              type={mostrarPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Contraseña de administrador"
              autoComplete="new-password"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-sm bg-white dark:bg-[#120305] dark:text-white"
            />
            <button
              type="button"
              onClick={() => setMostrarPassword(!mostrarPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
              title={mostrarPassword ? "Ocultar contraseña" : "Ver contraseña"}
            >
              {mostrarPassword ? <Eye size={16} /> : <Lock size={16} />}
            </button>
          </div>
          {errorAuth && <p className="text-red-600 dark:text-red-400 font-bold text-xs mb-3">Contraseña incorrecta</p>}
          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white font-bold py-2.5 rounded-2xl hover:opacity-95 transition-opacity shadow-md text-sm cursor-pointer"
          >
            Ingresar al Panel
          </button>
        </div>
      </div>
    );
  }

  // ── CRUD Helpers ──
  const toggleDisponible = (id: string) => {
    actualizarProductos(
      productos.map((p) => (p.id === id ? { ...p, disponible: !p.disponible } : p))
    );
  };

  const eliminar = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este producto del catálogo?")) {
      actualizarProductos(productos.filter((p) => p.id !== id));
    }
  };

  const iniciarEdicion = (p: Producto) => {
    setEditando(p);
    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: p.precio,
      categoria: p.categoria,
      imagen: p.imagen,
      disponible: p.disponible,
      destacado: p.destacado,
      porciones: p.porciones,
    });
    setCreando(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const guardar = () => {
    if (!form.nombre.trim()) {
      alert("Por favor ingresa el nombre del producto.");
      return;
    }

    if (editando) {
      actualizarProductos(
        productos.map((p) => (p.id === editando.id ? { ...form, id: editando.id } : p))
      );
      setEditando(null);
    } else {
      const nuevo: Producto = { ...form, id: "prod_" + Date.now().toString() };
      actualizarProductos([nuevo, ...productos]);
      setCreando(false);
    }
    setForm(EMPTY_PRODUCTO);
  };

  const cancelar = () => {
    setEditando(null);
    setCreando(false);
    setForm(EMPTY_PRODUCTO);
  };

  const handleSubirArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setForm((f) => ({ ...f, imagen: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-[#fbf5f2] dark:bg-[#0f0305] text-[#1c0608] dark:text-[#fde8e8] px-4 py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header del Panel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-[#fffdfc] dark:bg-[#1a0508] p-6 rounded-3xl border border-red-100 dark:border-red-900/60 shadow-xs">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-extrabold text-red-800 dark:text-amber-400 tracking-wider">
                Administración de Catálogo
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
              Panel de Productos TyS
            </h1>
            <p className="text-xs text-gray-500 dark:text-red-200/70 mt-1">
              {productos.length} productos registrados para distribución y venta directa.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/catalogo"
              target="_blank"
              className="text-xs font-bold text-gray-700 dark:text-red-200 hover:text-red-800 dark:hover:text-amber-400 px-4 py-2.5 rounded-2xl border border-red-200 dark:border-red-900/60 hover:bg-red-50/50 dark:hover:bg-red-950/50 transition-colors"
            >
              Ver Web en Vivo ↗
            </Link>
            <button
              onClick={() => {
                setCreando(true);
                setEditando(null);
                setForm(EMPTY_PRODUCTO);
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white font-bold px-5 py-2.5 rounded-2xl hover:opacity-95 transition-all shadow-md text-xs cursor-pointer"
            >
              <Plus size={16} />
              <span>Nuevo Producto</span>
            </button>
          </div>
        </div>

        {/* ── FORMULARIO + PREVIEW EN VIVO ── */}
        {(creando || editando) && (
          <div className="mb-10 bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl p-6 sm:p-8 border border-red-200 dark:border-red-900/60 shadow-xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-red-100 dark:border-red-950/60">
              <div>
                <h3 className="font-black text-lg text-gray-950 dark:text-white">
                  {editando ? "✏️ Modificar Producto" : "➕ Crear Nuevo Producto"}
                </h3>
                <p className="text-xs text-gray-500 dark:text-red-200/70">
                  Completa los campos y observa la vista previa en vivo a la derecha.
                </p>
              </div>
              <button
                onClick={cancelar}
                className="p-2 rounded-xl text-gray-400 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Formulario (7 columnas) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-red-200 mb-1 block">
                      Nombre del Producto *
                    </label>
                    <input
                      type="text"
                      value={form.nombre}
                      onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
                      placeholder="Ej: Torta de Chocolate Belga"
                      className="w-full px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-xs bg-white dark:bg-[#120305] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-red-200 mb-1 block">
                      Porciones / Presentación *
                    </label>
                    <input
                      type="text"
                      value={form.porciones}
                      onChange={(e) => setForm((f) => ({ ...f, porciones: e.target.value }))}
                      placeholder="Ej: 12-15 porciones ó Individual (80g)"
                      className="w-full px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-xs bg-white dark:bg-[#120305] dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-red-200 mb-1 block">
                      Categoría
                    </label>
                    <select
                      value={form.categoria}
                      onChange={(e) => setForm((f) => ({ ...f, categoria: e.target.value as any }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-xs bg-white dark:bg-[#120305] dark:text-white cursor-pointer"
                    >
                      {CATEGORIAS.filter((c) => c.id !== "todos").map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.emoji} {c.nombre}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-red-200 mb-1 block">
                      Precio Interno COP (Opcional)
                    </label>
                    <input
                      type="number"
                      value={form.precio || ""}
                      onChange={(e) => setForm((f) => ({ ...f, precio: Number(e.target.value) }))}
                      placeholder="0"
                      className="w-full px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-xs bg-white dark:bg-[#120305] dark:text-white"
                    />
                  </div>
                </div>

                {/* ── SELECTOR DE FOTO: ARCHIVO O EN LÍNEA ── */}
                <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-red-950 dark:text-red-200 block">
                      Foto del Producto
                    </label>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setOrigenFoto("preset")}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          origenFoto === "preset"
                            ? "bg-red-800 text-white shadow-xs"
                            : "bg-white dark:bg-[#120305] text-gray-600 dark:text-red-300 hover:text-red-800"
                        }`}
                      >
                        En Línea (Gratis)
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrigenFoto("archivo")}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          origenFoto === "archivo"
                            ? "bg-red-800 text-white shadow-xs"
                            : "bg-white dark:bg-[#120305] text-gray-600 dark:text-red-300 hover:text-red-800"
                        }`}
                      >
                        Subir Archivo
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrigenFoto("url")}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          origenFoto === "url"
                            ? "bg-red-800 text-white shadow-xs"
                            : "bg-white dark:bg-[#120305] text-gray-600 dark:text-red-300 hover:text-red-800"
                        }`}
                      >
                        Pegar URL
                      </button>
                    </div>
                  </div>

                  {origenFoto === "preset" && (
                    <div>
                      <p className="text-[11px] text-gray-500 dark:text-red-200/70 mb-2">
                        Selecciona una foto profesional en línea (no ocupa espacio en el servidor ni tu PC):
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-40 overflow-y-auto p-1">
                        {FOTOS_PRESET_ONLINE.map((preset) => (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, imagen: preset.url }))}
                            className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                              form.imagen === preset.url
                                ? "border-red-800 dark:border-amber-400 ring-2 ring-red-800/30 scale-95"
                                : "border-transparent hover:border-red-300"
                            }`}
                          >
                            <Image
                              src={preset.url}
                              alt={preset.nombre}
                              fill
                              className="object-cover"
                            />
                            {form.imagen === preset.url && (
                              <div className="absolute inset-0 bg-red-950/40 flex items-center justify-center">
                                <Check size={18} className="text-white drop-shadow-md" />
                              </div>
                            )}
                            <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] p-0.5 truncate text-center">
                              {preset.nombre}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {origenFoto === "archivo" && (
                    <div>
                      <p className="text-[11px] text-gray-500 dark:text-red-200/70 mb-2">
                        Sube una foto desde tu computador o celular:
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleSubirArchivo}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-red-300 dark:border-red-800 hover:border-red-600 bg-white dark:bg-[#120305] text-red-900 dark:text-amber-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Upload size={16} />
                        <span>Hacer clic para elegir foto de tu dispositivo</span>
                      </button>
                    </div>
                  )}

                  {origenFoto === "url" && (
                    <div>
                      <label className="text-[11px] text-gray-500 dark:text-red-200/70 mb-1 block">
                        Pega el enlace web de la imagen (de Google, Imgur, Cloudinary, etc.):
                      </label>
                      <input
                        type="text"
                        value={form.imagen}
                        onChange={(e) => setForm((f) => ({ ...f, imagen: e.target.value }))}
                        placeholder="https://ejemplo.com/mi-foto.jpg"
                        className="w-full px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-xs bg-white dark:bg-[#120305] dark:text-white"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 dark:text-red-200 mb-1 block">
                    Descripción del Producto *
                  </label>
                  <textarea
                    value={form.descripcion}
                    onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
                    rows={3}
                    placeholder="Describe los ingredientes, texturas y por qué le encantará a tus clientes..."
                    className="w-full px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 focus:outline-none focus:border-red-700 text-xs resize-none bg-white dark:bg-[#120305] dark:text-white"
                  />
                </div>

                {/* Toggles */}
                <div className="flex gap-6 items-center pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.disponible}
                      onChange={(e) => setForm((f) => ({ ...f, disponible: e.target.checked }))}
                      className="accent-red-800 w-4 h-4"
                    />
                    <span className="text-xs font-bold text-gray-700 dark:text-red-200">Disponible para la venta</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.destacado}
                      onChange={(e) => setForm((f) => ({ ...f, destacado: e.target.checked }))}
                      className="accent-amber-500 w-4 h-4"
                    />
                    <span className="text-xs font-bold text-gray-700 dark:text-red-200">⭐ Destacado en Inicio</span>
                  </label>
                </div>

                {/* Botones de acción */}
                <div className="flex gap-3 pt-3">
                  <button
                    onClick={guardar}
                    className="bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white font-bold px-6 py-2.5 rounded-xl hover:opacity-95 transition-all text-xs shadow-md cursor-pointer"
                  >
                    💾 {editando ? "Guardar Cambios" : "Publicar Producto"}
                  </button>
                  <button
                    onClick={cancelar}
                    className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-semibold px-6 py-2.5 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-xs cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>

              {/* ── VISTA PREVIA EN VIVO (5 COLUMNAS) ── */}
              <div className="lg:col-span-5 bg-gradient-to-b from-red-50/60 dark:from-red-950/40 to-transparent p-5 rounded-2xl border border-red-100 dark:border-red-900/60 flex flex-col items-center">
                <div className="flex items-center gap-2 mb-3 text-red-900 dark:text-amber-400 font-black text-xs uppercase tracking-wider">
                  <Eye size={15} />
                  <span>Vista Previa en Vivo (Cliente)</span>
                </div>

                {/* Tarjeta de Preview Idéntica a la del Catálogo */}
                <div className="w-full max-w-xs bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl overflow-hidden shadow-md border border-red-100/90 dark:border-red-900/60 flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden bg-red-100/50 dark:bg-red-950/30">
                    {form.imagen ? (
                      <Image
                        src={form.imagen}
                        alt="Vista previa"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                        Sin Imagen
                      </div>
                    )}
                    <div className="absolute top-2.5 left-2.5 flex gap-1">
                      {form.destacado && (
                        <span className="bg-gradient-to-r from-red-800 to-amber-600 text-white text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                          <Star size={9} fill="white" /> Destacado
                        </span>
                      )}
                      {!form.disponible && (
                        <span className="bg-black/75 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                          Agotado
                        </span>
                      )}
                    </div>
                    <div className="absolute top-2.5 right-2.5">
                      <span className="bg-[#fffdfc]/95 dark:bg-[#120305]/90 text-red-950 dark:text-red-200 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs capitalize">
                        {form.categoria}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white mb-1 leading-snug">
                      {form.nombre || "Nombre de tu producto"}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-red-200/70 mb-3 line-clamp-2 leading-relaxed">
                      {form.descripcion || "Aquí se verá la descripción de los ingredientes y el sabor del producto..."}
                    </p>

                    <div className="flex items-center justify-between py-1.5 border-t border-b border-red-100/40 dark:border-red-950/60 mb-3 text-[10px] text-gray-500 dark:text-gray-400 font-medium">
                      <span className="flex items-center gap-1 text-red-900 dark:text-amber-400 font-semibold">
                        <PackageCheck size={12} className="text-red-700 dark:text-amber-400" />
                        {form.porciones || "Porciones"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        Entrega fresca
                      </span>
                    </div>

                    <div className="w-full py-2 rounded-xl bg-gradient-to-r from-red-950 to-red-700 text-white text-[11px] font-bold text-center shadow-xs opacity-90">
                      + Agregar al Pedido
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-3 text-center">
                  Cualquier cambio que escribas se reflejará instantáneamente aquí.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── TABLA DE PRODUCTOS REGISTRADOS ── */}
        <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl border border-red-100/80 dark:border-red-900/60 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-red-100/60 dark:border-red-950/60 flex items-center justify-between">
            <h3 className="font-black text-sm text-gray-950 dark:text-white uppercase tracking-wider">
              Inventario Activo del Catálogo
            </h3>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              Total: {productos.length} items
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-red-50/60 dark:bg-red-950/60 text-red-950 dark:text-red-200 text-[11px] uppercase font-black">
                <tr>
                  <th className="px-5 py-3.5 text-left">Foto</th>
                  <th className="px-4 py-3.5 text-left">Producto</th>
                  <th className="px-4 py-3.5 text-left">Categoría</th>
                  <th className="px-4 py-3.5 text-left">Presentación</th>
                  <th className="px-4 py-3.5 text-center">Disponible</th>
                  <th className="px-4 py-3.5 text-center">Destacado</th>
                  <th className="px-4 py-3.5 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-red-100/40 dark:divide-red-950/40">
                {productos.map((p) => (
                  <tr key={p.id} className="hover:bg-red-50/30 dark:hover:bg-red-950/30 transition-colors">
                    <td className="px-5 py-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-red-100 dark:bg-red-950 flex-shrink-0">
                        <Image
                          src={p.imagen}
                          alt={p.nombre}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-gray-900 dark:text-white text-xs">{p.nombre}</div>
                      <div className="text-gray-400 text-[11px] line-clamp-1 max-w-xs">{p.descripcion}</div>
                    </td>
                    <td className="px-4 py-3 capitalize font-semibold text-gray-600 dark:text-red-200">
                      {p.categoria}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">
                      {p.porciones}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleDisponible(p.id)}
                        className="cursor-pointer transition-transform hover:scale-110"
                        title={p.disponible ? "Marcar como agotado" : "Marcar como disponible"}
                      >
                        {p.disponible ? (
                          <ToggleRight size={24} className="text-emerald-500 inline" />
                        ) : (
                          <ToggleLeft size={24} className="text-gray-300 dark:text-gray-600 inline" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-base ${p.destacado ? "opacity-100" : "opacity-20"}`}>
                        ⭐
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => iniciarEdicion(p)}
                          className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg transition-colors cursor-pointer"
                          title="Editar producto"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => eliminar(p.id)}
                          className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
                          title="Eliminar producto"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
