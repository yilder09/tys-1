"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTOS_EJEMPLO, CATEGORIAS, formatPrecio, Producto } from "@/lib/data";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, Lock, Eye, Upload, Globe, Check, Star, Clock, PackageCheck, Sparkles, X, RefreshCw, CheckCircle2, Download, FileJson, RotateCcw } from "lucide-react";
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
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [errorAuth, setErrorAuth] = useState(false);

  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_EJEMPLO);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [creando, setCreando] = useState(false);
  const [form, setForm] = useState<Omit<Producto, "id">>(EMPTY_PRODUCTO);
  const [origenFoto, setOrigenFoto] = useState<"preset" | "url" | "archivo">("preset");
  const [guardandoServidor, setGuardandoServidor] = useState(false);
  const [mensajeExito, setMensajeExito] = useState("");
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonFileInputRef = useRef<HTMLInputElement>(null);

  // Cargar productos al iniciar (primero local, luego sincroniza con API del servidor si es más reciente)
  useEffect(() => {
    let localTimestamp = 0;
    try {
      const guardados = localStorage.getItem("tys_admin_products");
      const ts = localStorage.getItem("tys_admin_timestamp");
      if (ts) localTimestamp = Number(ts);
      if (guardados) {
        setProductos(JSON.parse(guardados));
      }
    } catch {}

    // Sincronizar con el servidor para obtener los datos más recientes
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

  // Función para comprimir imágenes del lado del cliente (evita exceder cuotas y agiliza la red)
  const comprimirImagen = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const MAX_DIM = 800;
          let width = img.width;
          let height = img.height;
          if (width > height) {
            if (width > MAX_DIM) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            }
          } else {
            if (height > MAX_DIM) {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(event.target?.result as string);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", 0.78);
          resolve(compressed);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  // Guardar en Estado + LocalStorage + API del Servidor
  const sincronizarConServidor = async (nuevos: Producto[]) => {
    const now = Date.now();
    setProductos(nuevos);
    try {
      localStorage.setItem("tys_admin_products", JSON.stringify(nuevos));
      localStorage.setItem("tys_admin_timestamp", String(now));
    } catch {
      // Ignorar
    }

    setGuardandoServidor(true);
    try {
      const res = await fetch("/api/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productos: nuevos,
          password: ADMIN_PASSWORD,
          timestamp: now,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMensajeExito("¡Cambios guardados en el servidor y publicados en la web con éxito!");
        setTimeout(() => setMensajeExito(""), 4500);
      } else {
        setMensajeExito("Aviso: Cambios guardados localmente.");
        setTimeout(() => setMensajeExito(""), 3500);
      }
    } catch {
      setMensajeExito("Aviso: Guardado local completado.");
      setTimeout(() => setMensajeExito(""), 3500);
    } finally {
      setGuardandoServidor(false);
    }
  };

  const descargarJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(productos, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "productos-db.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportarJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed) && parsed.length > 0) {
          sincronizarConServidor(parsed);
          alert(`¡Catálogo importado exitosamente con ${parsed.length} productos!`);
        } else {
          alert("El archivo no contiene un listado de productos válido.");
        }
      } catch {
        alert("Error al leer el archivo JSON.");
      }
    };
    reader.readAsText(file);
    if (e.target) e.target.value = "";
  };

  const restablecerCatalogo = () => {
    if (confirm("¿Estás seguro de restablecer el catálogo a los 15 productos originales de Tortas y Snak's?")) {
      sincronizarConServidor(PRODUCTOS_EJEMPLO);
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
      <div className="min-h-screen pt-28 sm:pt-28 flex items-center justify-center bg-gradient-to-br from-red-950 via-red-900 to-red-800 px-4">
        <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl shadow-2xl p-6 sm:p-10 w-full max-w-sm text-center border border-red-200 dark:border-red-900/60">
          <div className="flex justify-center mb-5">
            <BrandLogo size="md" />
          </div>
          <h1 className="text-xl font-black text-gray-950 dark:text-white mb-1">Panel de Control TyS</h1>
          <p className="text-gray-500 dark:text-red-200/70 text-xs mb-6">Ingresa tu contraseña para administrar el catálogo global</p>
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
    const actualizados = productos.map((p) => (p.id === id ? { ...p, disponible: !p.disponible } : p));
    sincronizarConServidor(actualizados);
  };

  const toggleDestacado = (id: string) => {
    const actualizados = productos.map((p) => (p.id === id ? { ...p, destacado: !p.destacado } : p));
    sincronizarConServidor(actualizados);
  };

  const eliminarProducto = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este producto? Se eliminará de la web pública.")) {
      const actualizados = productos.filter((p) => p.id !== id);
      sincronizarConServidor(actualizados);
    }
  };

  const iniciarEdicion = (p: Producto) => {
    setEditando(p);
    setCreando(false);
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
    setOrigenFoto("url");
  };

  const guardarProducto = async () => {
    if (!form.nombre.trim()) return alert("El nombre es requerido");
    if (form.precio <= 0) return alert("El precio debe ser mayor a 0");

    let actualizados: Producto[];

    if (editando) {
      actualizados = productos.map((p) =>
        p.id === editando.id ? { ...form, id: editando.id } : p
      );
      setEditando(null);
    } else {
      const nuevo: Producto = {
        ...form,
        id: "prod-" + Date.now(),
      };
      actualizados = [nuevo, ...productos];
      setCreando(false);
    }

    setForm(EMPTY_PRODUCTO);
    await sincronizarConServidor(actualizados);
  };

  const cancelar = () => {
    setCreando(false);
    setEditando(null);
    setForm(EMPTY_PRODUCTO);
  };

  const handleSubirArchivo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSubiendoFoto(true);
      try {
        const compressedBase64 = await comprimirImagen(file);
        setForm((f) => ({ ...f, imagen: compressedBase64 }));
      } catch (err) {
        alert("Error al procesar la imagen.");
      } finally {
        setSubiendoFoto(false);
      }
    }
  };

  return (
    <div className="min-h-screen pt-28 sm:pt-28 bg-[#fbf5f2] dark:bg-[#0f0305] text-[#1c0608] dark:text-[#fde8e8] px-3 sm:px-6 py-6 sm:py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Banner de Notificación de Sincronización */}
        {mensajeExito && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <span className="text-xs sm:text-sm font-bold">{mensajeExito}</span>
          </div>
        )}

        {/* Header del Panel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8 bg-[#fffdfc] dark:bg-[#1a0508] p-5 sm:p-6 rounded-3xl border border-red-100 dark:border-red-900/60 shadow-xs">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-extrabold text-red-800 dark:text-amber-400 tracking-wider">
                Administración Global de Catálogo
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-950 dark:text-white">
              Panel de Productos TyS
            </h1>
            <p className="text-xs text-gray-500 dark:text-red-200/70 mt-1">
              {productos.length} productos publicados y sincronizados con la web pública.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <input
              ref={jsonFileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportarJSON}
              className="hidden"
            />
            {guardandoServidor && (
              <span className="text-xs font-bold text-red-800 dark:text-amber-400 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 dark:bg-red-950/60">
                <RefreshCw size={12} className="animate-spin" /> Guardando en servidor...
              </span>
            )}
            <button
              onClick={descargarJSON}
              title="Descargar una copia de seguridad en archivo JSON con los cambios vigentes"
              className="text-xs font-bold text-gray-700 dark:text-red-200 hover:text-red-800 dark:hover:text-amber-400 px-3 py-2 rounded-2xl border border-red-200 dark:border-red-900/60 hover:bg-red-50/50 dark:hover:bg-red-950/50 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span>Exportar JSON</span>
            </button>
            <button
              onClick={() => jsonFileInputRef.current?.click()}
              title="Subir un archivo JSON previamente guardado para restaurar o cargar productos"
              className="text-xs font-bold text-gray-700 dark:text-red-200 hover:text-red-800 dark:hover:text-amber-400 px-3 py-2 rounded-2xl border border-red-200 dark:border-red-900/60 hover:bg-red-50/50 dark:hover:bg-red-950/50 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileJson size={13} />
              <span>Importar JSON</span>
            </button>
            <button
              onClick={restablecerCatalogo}
              title="Restablecer el catálogo a los 15 productos originales de fábrica"
              className="text-xs font-bold text-gray-500 hover:text-red-700 px-2.5 py-2 rounded-2xl border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={12} />
              <span className="hidden sm:inline">Restablecer</span>
            </button>
            <Link
              href="/catalogo"
              target="_blank"
              className="text-xs font-bold text-gray-700 dark:text-red-200 hover:text-red-800 dark:hover:text-amber-400 px-3.5 py-2.5 rounded-2xl border border-red-200 dark:border-red-900/60 hover:bg-red-50/50 dark:hover:bg-red-950/50 transition-colors"
            >
              Ver Web en Vivo ↗
            </Link>
            <button
              onClick={() => {
                setCreando(true);
                setEditando(null);
                setForm(EMPTY_PRODUCTO);
              }}
              className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white font-bold px-4 sm:px-5 py-2.5 rounded-2xl hover:opacity-95 transition-all shadow-md text-xs cursor-pointer active:scale-98"
            >
              <Plus size={15} />
              <span>Nuevo Producto</span>
            </button>
          </div>
        </div>

        {/* ── FORMULARIO + PREVIEW EN VIVO ── */}
        {(creando || editando) && (
          <div className="mb-8 sm:mb-10 bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl p-5 sm:p-8 border border-red-200 dark:border-red-900/60 shadow-xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-red-100 dark:border-red-950/60">
              <div>
                <h3 className="font-black text-base sm:text-lg text-gray-950 dark:text-white">
                  {editando ? "✏️ Modificar Producto" : "➕ Crear Nuevo Producto"}
                </h3>
                <p className="text-xs text-gray-500 dark:text-red-200/70">
                  Los cambios se reflejarán instantáneamente para todos los visitantes de la web.
                </p>
              </div>
              <button
                onClick={cancelar}
                className="p-2 rounded-xl text-gray-400 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Formulario (7 columnas) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-red-200 mb-1.5">
                      Nombre del Producto *
                    </label>
                    <input
                      type="text"
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder="Ej. Torta Selva Negra"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#120305] text-xs sm:text-sm focus:outline-none focus:border-red-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-red-200 mb-1.5">
                      Precio de Referencia Interno ($ COP)
                      <span className="text-[10px] text-gray-400 font-normal block">
                        (Uso administrativo interno. En la web pública se muestra &quot;Cotizar&quot;)
                      </span>
                    </label>
                    <input
                      type="number"
                      value={form.precio || ""}
                      onChange={(e) => setForm({ ...form, precio: Number(e.target.value) })}
                      placeholder="Ej. 75000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#120305] text-xs sm:text-sm focus:outline-none focus:border-red-700"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-red-200 mb-1.5">
                      Categoría
                    </label>
                    <select
                      value={form.categoria}
                      onChange={(e) => setForm({ ...form, categoria: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#120305] text-xs sm:text-sm focus:outline-none focus:border-red-700"
                    >
                      <option value="tortas">🎂 Tortas & Pasteles</option>
                      <option value="individual">📦 Paquete Individual (Tenderos)</option>
                      <option value="dulces">🍬 Dulces & Snacks</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-red-200 mb-1.5">
                      Porciones / Presentación
                    </label>
                    <input
                      type="text"
                      value={form.porciones}
                      onChange={(e) => setForm({ ...form, porciones: e.target.value })}
                      placeholder="Ej. 12-15 porciones o Paquete 80g"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#120305] text-xs sm:text-sm focus:outline-none focus:border-red-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-red-200 mb-1.5">
                    Descripción del Producto
                  </label>
                  <textarea
                    rows={3}
                    value={form.descripcion}
                    onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                    placeholder="Describe los ingredientes, textura, relleno o por qué es un éxito en ventas..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#120305] text-xs sm:text-sm focus:outline-none focus:border-red-700"
                  />
                </div>

                {/* Selección y Carga de Foto */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-gray-700 dark:text-red-200 mb-2">
                    Fotografía del Producto (En línea o Archivo propio)
                  </label>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setOrigenFoto("preset")}
                      className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer ${
                        origenFoto === "preset"
                          ? "bg-red-800 text-white"
                          : "bg-red-100/60 dark:bg-red-950/60 text-red-950 dark:text-red-200"
                      }`}
                    >
                      Presets Listos en Línea
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrigenFoto("url")}
                      className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                        origenFoto === "url"
                          ? "bg-red-800 text-white"
                          : "bg-red-100/60 dark:bg-red-950/60 text-red-950 dark:text-red-200"
                      }`}
                    >
                      <Globe size={13} />
                      Enlace Web (URL)
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrigenFoto("archivo")}
                      className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                        origenFoto === "archivo"
                          ? "bg-red-800 text-white"
                          : "bg-red-100/60 dark:bg-red-950/60 text-red-950 dark:text-red-200"
                      }`}
                    >
                      <Upload size={13} />
                      Subir de mi Dispositivo
                    </button>
                  </div>

                  {origenFoto === "preset" && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-40 overflow-y-auto p-2 bg-red-50/40 dark:bg-red-950/20 rounded-2xl border border-red-100 dark:border-red-950/50">
                      {FOTOS_PRESET_ONLINE.map((f, i) => (
                        <div
                          key={i}
                          onClick={() => setForm({ ...form, imagen: f.url })}
                          className={`relative h-16 rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                            form.imagen === f.url
                              ? "border-red-700 scale-95 shadow-md"
                              : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                        >
                          <Image src={f.url} alt={f.nombre} fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}

                  {origenFoto === "url" && (
                    <input
                      type="url"
                      value={form.imagen}
                      onChange={(e) => setForm({ ...form, imagen: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#120305] text-xs focus:outline-none focus:border-red-700"
                    />
                  )}

                  {origenFoto === "archivo" && (
                    <div>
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
                        disabled={subiendoFoto}
                        className="w-full py-3 border-2 border-dashed border-red-300 dark:border-red-800 rounded-2xl text-xs font-bold text-red-800 dark:text-amber-400 hover:bg-red-50/50 dark:hover:bg-red-950/30 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {subiendoFoto ? (
                          <>
                            <RefreshCw size={15} className="animate-spin" />
                            <span>Optimizando foto...</span>
                          </>
                        ) : (
                          <>
                            <Upload size={16} />
                            <span>Haz clic para seleccionar foto de tu celular o PC</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 pt-3">
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-red-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.disponible}
                      onChange={(e) => setForm({ ...form, disponible: e.target.checked })}
                      className="accent-red-800 w-4 h-4 rounded"
                    />
                    <span>Producto Disponible para Venta</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-red-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.destacado}
                      onChange={(e) => setForm({ ...form, destacado: e.target.checked })}
                      className="accent-red-800 w-4 h-4 rounded"
                    />
                    <span className="text-amber-600 dark:text-amber-400 font-extrabold">★ Destacado en Inicio</span>
                  </label>
                </div>

                <div className="flex gap-3 pt-4 border-t border-red-100 dark:border-red-950/60">
                  <button
                    onClick={guardarProducto}
                    disabled={guardandoServidor}
                    className="flex-1 bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white font-bold py-3 rounded-2xl hover:opacity-95 transition-opacity shadow-md text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {guardandoServidor ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>Guardando en Servidor...</span>
                      </>
                    ) : (
                      <>
                        <Check size={16} />
                        <span>{editando ? "Guardar Cambios en la Web" : "Publicar Producto en la Web"}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={cancelar}
                    className="px-5 py-3 rounded-2xl border border-red-200 dark:border-red-900/60 text-xs font-bold text-gray-700 dark:text-red-200 hover:bg-red-50/50 dark:hover:bg-red-950/50 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>

              {/* Preview en Vivo (5 columnas) */}
              <div className="lg:col-span-5 bg-red-50/40 dark:bg-red-950/20 p-4 sm:p-6 rounded-3xl border border-red-100 dark:border-red-900/40">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={16} className="text-amber-500" />
                  <span className="text-xs font-black uppercase text-red-900 dark:text-amber-300 tracking-wider">
                    Vista Previa en Vivo (Tiempo Real)
                  </span>
                </div>

                {/* Tarjeta Replicada del Catálogo */}
                <div className="bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl overflow-hidden shadow-lg border border-red-200/80 dark:border-red-900/60">
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-red-100/50 dark:bg-red-950/40">
                    <Image
                      src={form.imagen || FOTOS_PRESET_ONLINE[0].url}
                      alt={form.nombre || "Preview"}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                    {form.destacado && (
                      <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-red-800 to-amber-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Star size={10} fill="white" /> Destacado
                      </span>
                    )}
                    <span className="absolute top-2.5 right-2.5 bg-[#fffdfc]/95 dark:bg-[#120305]/90 backdrop-blur-md text-red-950 dark:text-red-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-100/60">
                      {form.categoria === "tortas" ? "🎂 Torta" : form.categoria === "individual" ? "📦 Individual" : "🍬 Snack"}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1">
                        {form.nombre || "Nombre de la Torta o Ponqué"}
                      </h4>
                      <span className="text-[11px] font-bold text-red-800 dark:text-amber-400 bg-red-100/70 dark:bg-red-950/70 px-2 py-0.5 rounded-full whitespace-nowrap">
                        Cotizar
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-red-200/80 mb-3 line-clamp-2">
                      {form.descripcion || "Aquí se verá la descripción de tu delicioso producto..."}
                    </p>

                    <div className="flex items-center justify-between py-1.5 border-t border-b border-red-100/60 dark:border-red-950/60 mb-3 text-[10px] text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1 text-red-900 dark:text-amber-300 font-semibold">
                        <PackageCheck size={12} />
                        {form.porciones || "Porciones"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} /> Entrega fresca
                      </span>
                    </div>

                    <button
                      disabled
                      className="w-full bg-gradient-to-r from-red-950 via-red-800 to-red-700 text-white text-xs font-bold py-2 rounded-xl opacity-90"
                    >
                      Agregar a Cotización
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── LISTADO DE PRODUCTOS EXISTENTES ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {productos.map((p) => (
            <div
              key={p.id}
              className={`bg-[#fffdfc] dark:bg-[#1a0508] rounded-3xl overflow-hidden border transition-all ${
                p.disponible
                  ? "border-red-100/80 dark:border-red-900/50 shadow-xs"
                  : "border-gray-200 dark:border-gray-800 opacity-60"
              }`}
            >
              <div className="relative h-40 w-full overflow-hidden bg-red-50/50 dark:bg-red-950/30">
                <Image src={p.imagen} alt={p.nombre} fill className="object-cover" />
                <div className="absolute top-2.5 left-2.5 flex gap-1">
                  {p.destacado && (
                    <span className="bg-gradient-to-r from-red-800 to-amber-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md">
                      <Star size={9} fill="white" /> Destacado
                    </span>
                  )}
                </div>
                <div className="absolute top-2.5 right-2.5">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {p.categoria}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1">{p.nombre}</h4>
                  <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/80 px-2 py-0.5 rounded-md whitespace-nowrap" title="Precio de referencia interno">
                    Ref: {formatPrecio(p.precio)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-red-200/70 mb-3 line-clamp-1">{p.porciones}</p>

                {/* Acciones */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-red-100/60 dark:border-red-950/60 text-xs">
                  <button
                    onClick={() => toggleDisponible(p.id)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-gray-600 dark:text-red-200 hover:text-red-800 cursor-pointer"
                    title={p.disponible ? "Marcar como agotado" : "Marcar como disponible"}
                  >
                    {p.disponible ? (
                      <ToggleRight size={22} className="text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <ToggleLeft size={22} className="text-gray-400" />
                    )}
                    <span>{p.disponible ? "Disponible" : "Agotado"}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleDestacado(p.id)}
                      className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                        p.destacado
                          ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-600"
                          : "border-red-100 dark:border-red-900/40 text-gray-400 hover:text-amber-500"
                      }`}
                      title={p.destacado ? "Quitar de destacados" : "Hacer destacado en inicio"}
                    >
                      <Star size={14} fill={p.destacado ? "currentColor" : "none"} />
                    </button>
                    <button
                      onClick={() => iniciarEdicion(p)}
                      className="p-2 rounded-xl border border-red-100 dark:border-red-900/40 text-gray-600 dark:text-red-200 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                      title="Editar producto"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => eliminarProducto(p.id)}
                      className="p-2 rounded-xl border border-red-100 dark:border-red-900/40 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                      title="Eliminar producto"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
