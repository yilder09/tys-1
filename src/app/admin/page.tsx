"use client";
import { useState } from "react";
import { PRODUCTOS_EJEMPLO, CATEGORIAS, formatPrecio } from "@/lib/data";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, Lock } from "lucide-react";

const ADMIN_PASSWORD = "tortasysnaks2024";

interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  imagen: string;
  disponible: boolean;
  destacado: boolean;
  porciones: string;
}

const EMPTY_PRODUCTO: Omit<Producto, "id"> = {
  nombre: "",
  descripcion: "",
  precio: 0,
  categoria: "tortas",
  imagen: "",
  disponible: true,
  destacado: false,
  porciones: "",
};

export default function AdminPage() {
  const [autenticado, setAutenticado] = useState(false);
  const [password, setPassword] = useState("");
  const [errorAuth, setErrorAuth] = useState(false);

  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_EJEMPLO);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [creando, setCreando] = useState(false);
  const [form, setForm] = useState<Omit<Producto, "id">>(EMPTY_PRODUCTO);

  // ── Auth ──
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
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-sm text-center border border-red-200">
          <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-900 flex items-center justify-center mx-auto mb-4 text-2xl font-black">
            TyS
          </div>
          <h1 className="text-2xl font-black text-gray-950 mb-1">Panel Admin TyS</h1>
          <p className="text-gray-500 text-xs mb-6">Ingresa tu contraseña para administrar catálogo</p>
          <div className="relative mb-3">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-red-700" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Contraseña"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-red-200 focus:outline-none focus:border-red-700 text-sm"
            />
          </div>
          {errorAuth && <p className="text-red-600 font-bold text-xs mb-3">Contraseña incorrecta</p>}
          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-red-950 via-red-900 to-red-800 text-white font-bold py-2.5 rounded-2xl hover:opacity-90 transition-opacity shadow-md text-sm"
          >
            Ingresar al Panel
          </button>
          <p className="mt-4 text-xs text-gray-400">Contraseña de acceso: tortasysnaks2024</p>
        </div>
      </div>
    );
  }

  // ── CRUD Helpers ──
  const toggleDisponible = (id: string) => {
    setProductos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, disponible: !p.disponible } : p))
    );
  };

  const eliminar = (id: string) => {
    if (confirm("¿Eliminar este producto?")) {
      setProductos((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const iniciarEdicion = (p: Producto) => {
    setEditando(p);
    setForm({ nombre: p.nombre, descripcion: p.descripcion, precio: p.precio, categoria: p.categoria, imagen: p.imagen, disponible: p.disponible, destacado: p.destacado, porciones: p.porciones });
    setCreando(false);
  };

  const guardar = () => {
    if (editando) {
      setProductos((prev) => prev.map((p) => (p.id === editando.id ? { ...form, id: editando.id } : p)));
      setEditando(null);
    } else {
      const nuevo: Producto = { ...form, id: Date.now().toString() };
      setProductos((prev) => [...prev, nuevo]);
      setCreando(false);
    }
    setForm(EMPTY_PRODUCTO);
  };

  const cancelar = () => { setEditando(null); setCreando(false); setForm(EMPTY_PRODUCTO); };

  // ── Form ──
  const FormularioProducto = () => (
    <div className="bg-white rounded-3xl p-6 border border-rose-100 shadow-lg mb-8">
      <h3 className="font-bold text-lg text-rose-950 mb-4">
        {editando ? "✏️ Editar Producto" : "➕ Nuevo Producto"}
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { label: "Nombre", key: "nombre", type: "text" },
          { label: "Precio (COP)", key: "precio", type: "number" },
          { label: "Porciones", key: "porciones", type: "text" },
          { label: "URL de Imagen", key: "imagen", type: "text" },
        ].map(({ label, key, type }) => (
          <div key={key}>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
            <input
              type={type}
              value={String(form[key as keyof typeof form])}
              onChange={(e) => setForm((f) => ({ ...f, [key]: type === "number" ? Number(e.target.value) : e.target.value }))}
              className="w-full px-4 py-2.5 rounded-2xl border border-rose-100 focus:outline-none focus:border-rose-400 text-sm"
            />
          </div>
        ))}

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Categoría</label>
          <select
            value={form.categoria}
            onChange={(e) => setForm((f) => ({ ...f, categoria: e.target.value }))}
            className="w-full px-4 py-2.5 rounded-2xl border border-rose-100 focus:outline-none focus:border-rose-400 text-sm bg-white"
          >
            {CATEGORIAS.filter((c) => c.id !== "todos").map((c) => (
              <option key={c.id} value={c.id}>{c.emoji} {c.nombre}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-6 items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.disponible} onChange={(e) => setForm((f) => ({ ...f, disponible: e.target.checked }))} className="accent-rose-800 w-4 h-4" />
            <span className="text-sm text-gray-600">Disponible</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.destacado} onChange={(e) => setForm((f) => ({ ...f, destacado: e.target.checked }))} className="accent-yellow-500 w-4 h-4" />
            <span className="text-sm text-gray-600">Destacado</span>
          </label>
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Descripción</label>
          <textarea
            value={form.descripcion}
            onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
            rows={3}
            className="w-full px-4 py-2.5 rounded-2xl border border-rose-100 focus:outline-none focus:border-rose-400 text-sm resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        <button onClick={guardar} className="bg-gradient-to-r from-rose-800 to-amber-700 text-white font-bold px-6 py-2.5 rounded-2xl hover:opacity-90 transition-opacity text-sm">
          💾 Guardar
        </button>
        <button onClick={cancelar} className="bg-gray-100 text-gray-600 font-semibold px-6 py-2.5 rounded-2xl hover:bg-gray-200 transition-colors text-sm">
          Cancelar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-rose-50/30 to-white px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-rose-950">🔧 Panel Admin</h1>
            <p className="text-gray-500 text-sm mt-1">{productos.length} productos en el catálogo</p>
          </div>
          <button
            onClick={() => { setCreando(true); setEditando(null); setForm(EMPTY_PRODUCTO); }}
            className="flex items-center gap-2 bg-gradient-to-r from-rose-800 to-amber-700 text-white font-bold px-5 py-2.5 rounded-2xl hover:opacity-90 transition-opacity shadow-md text-sm"
          >
            <Plus size={16} /> Nuevo Producto
          </button>
        </div>

        {(creando || editando) && <FormularioProducto />}

        {/* Tabla de productos */}
        <div className="bg-white rounded-3xl border border-rose-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-rose-50 text-rose-900 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 text-left">Producto</th>
                  <th className="px-4 py-4 text-left">Categoría</th>
                  <th className="px-4 py-4 text-left">Precio</th>
                  <th className="px-4 py-4 text-center">Disponible</th>
                  <th className="px-4 py-4 text-center">Destacado</th>
                  <th className="px-4 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-50">
                {productos.map((p) => (
                  <tr key={p.id} className="hover:bg-white transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-rose-950">{p.nombre}</div>
                      <div className="text-gray-400 text-xs mt-0.5 line-clamp-1">{p.descripcion}</div>
                    </td>
                    <td className="px-4 py-4 capitalize text-gray-500">{p.categoria}</td>
                    <td className="px-4 py-4 font-bold text-rose-800">{formatPrecio(p.precio)}</td>
                    <td className="px-4 py-4 text-center">
                      <button onClick={() => toggleDisponible(p.id)} className="text-rose-700 hover:text-rose-900 transition-colors">
                        {p.disponible ? <ToggleRight size={24} className="text-green-500" /> : <ToggleLeft size={24} className="text-gray-300" />}
                      </button>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`text-lg ${p.destacado ? "opacity-100" : "opacity-20"}`}>⭐</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => iniciarEdicion(p)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => eliminar(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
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
