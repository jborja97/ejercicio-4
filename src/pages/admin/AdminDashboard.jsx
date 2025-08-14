import { useEffect, useRef, useState } from 'react';
import api from '../../api';
import { money } from '../../utils/currency';

const API_URL = 'http://localhost:5000'; // Cambiar en producción
const PLACEHOLDER_IMG = 'https://placehold.co/100x100';

export default function AdminDashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ nombre: '', precio: '', descripcion: '', imagen: '' });
  const [editId, setEditId] = useState(null);
  const fileRef = useRef();

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/productos');
    setItems(data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('nombre', form.nombre);
    fd.append('precio', form.precio);
    fd.append('descripcion', form.descripcion);

    if (fileRef.current?.files[0]) {
      fd.append('imagen', fileRef.current.files[0]);
    } else if (form.imagen) {
      fd.append('imagenUrl', form.imagen);
    }

    if (editId) {
      await api.put(`/productos/${editId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    } else {
      await api.post('/productos', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    }

    setForm({ nombre: '', precio: '', descripcion: '', imagen: '' });
    setEditId(null);
    if (fileRef.current) fileRef.current.value = '';
    load();
  };

  const onDelete = async (id) => {
    if (!confirm('¿Eliminar producto?')) return;
    await api.delete(`/productos/${id}`);
    load();
  };

  const onEdit = (p) => {
    setForm({
      nombre: p.nombre,
      precio: p.precio,
      descripcion: p.descripcion || '',
      imagen: p.imagen || ''
    });
    setEditId(p.id);
    if (fileRef.current) fileRef.current.value = '';
  };

  const getImageUrl = (path) => {
    if (!path) return PLACEHOLDER_IMG;
    if (path.startsWith('http')) return path;
    return `${API_URL}${path}`;
  };

  return (
    <div className="container py-6">
      <h1 className="mb-4 text-2xl font-semibold">Administrador</h1>

      {/* Formulario */}
      <form onSubmit={onSubmit} className="card p-4 grid gap-3 md:grid-cols-4 mb-6">
        <input className="input md:col-span-2" placeholder="Nombre"
          value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
        <input className="input" placeholder="Precio" type="number"
          value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })} required />
        <input className="input md:col-span-4" placeholder="Descripción"
          value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />

        {editId && form.imagen && (
          <div className="md:col-span-4">
            <img src={getImageUrl(form.imagen)}
              alt="Vista previa"
              className="h-32 object-contain rounded mb-2" />
          </div>
        )}

        <input ref={fileRef} className="input md:col-span-3" type="file" accept="image/*" />
        <button className="btn btn-primary md:col-span-1">
          {editId ? 'Actualizar' : 'Agregar'}
        </button>
      </form>

      {/* Tabla de productos */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Imagen</th>
              <th className="px-4 py-2 text-left">Nombre</th>
              <th className="px-4 py-2 text-left">Precio</th>
              <th className="px-4 py-2 text-left">Descripción</th>
              <th className="px-4 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="px-4 py-4 text-center">Cargando…</td>
              </tr>
            ) : (
              items.map(p => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <img
                      src={getImageUrl(p.imagen)}
                      onError={(e) => e.currentTarget.src = PLACEHOLDER_IMG}
                      alt={p.nombre || 'Producto'}
                      className="h-16 w-16 object-contain rounded"
                    />
                  </td>
                  <td className="px-4 py-2">{p.nombre}</td>
                  <td className="px-4 py-2">{money(p.precio)}</td>
                  <td className="px-4 py-2 line-clamp-2 max-w-xs">{p.descripcion}</td>
                  <td className="px-4 py-2 align-middle">
  <div className="flex gap-2">
    <button
      className="btn btn-warning btn-sm"
      onClick={() => onEdit(p)}
    >
      Editar
    </button>
    <button
      className="btn btn-ghost btn-sm"
      onClick={() => onDelete(p.id)}
    >
      Eliminar
    </button>
  </div>
</td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
