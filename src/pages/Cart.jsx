import { useEffect, useState } from 'react';
import api from '../api';
import { money } from '../utils/currency';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/carrito');
    setItems(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const removeItem = async (id) => {
    await api.delete(`/carrito/${id}`);
    load();
  };

  const total = items.reduce((s, it) => s + it.precio * it.cantidad, 0);

  const checkout = async () => {
    if (!items.length) return;
    await api.post('/pedidos');
    alert('Pedido creado');
    load();
  };

  if (loading) return <div className="container py-10">Cargando…</div>;

  return (
    <div className="container py-6">
      <h1 className="mb-4 text-2xl font-semibold">Carrito</h1>
      {!items.length ? (
        <p className="text-gray-500">Tu carrito está vacío</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 space-y-3">
            {items.map((it) => (
              <div key={it.id} className="card p-3 flex items-center gap-3">
                <img src={it.imagen || 'https://via.placeholder.com/80'} onError={(e)=>e.currentTarget.src='https://via.placeholder.com/80'} className="h-16 w-16 rounded object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{it.nombre}</p>
                  <p className="text-xs text-gray-500">{money(it.precio)} · x{it.cantidad}</p>
                </div>
                <button className="btn btn-ghost" onClick={() => removeItem(it.id)}>Quitar</button>
              </div>
            ))}
          </div>
          <aside className="card p-4 h-max">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total</span>
              <span className="text-lg font-semibold">{money(total)}</span>
            </div>
            <button className="btn btn-primary w-full mt-3" onClick={checkout}>Pagar</button>
          </aside>
        </div>
      )}
    </div>
  );
}