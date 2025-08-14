import { useEffect, useState } from 'react';
import api from '../../api';
import { money } from '../../utils/currency';

export default function OrdersAdmin() {
  const [rows, setRows] = useState([]);
  const load = async () => {
    const { data } = await api.get('/pedidos/all');
    setRows(data);
  };
  useEffect(() => { load(); }, []);

  const setEstado = async (id, estado) => {
    await api.put(`/pedidos/${id}/estado`, { estado });
    load();
  };

  return (
    <div className="container py-6">
      <h1 className="mb-4 text-2xl font-semibold">Pedidos (admin)</h1>
      {!rows.length ? <p className="text-gray-500">Sin pedidos</p> : (
        <div className="space-y-4">
          {rows.map(p => (
            <div key={p.id} className="card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Pedido #{p.id} · {p.usuario}</p>
                  <p className="text-sm text-gray-500">{new Date(p.fecha).toLocaleString()} · {p.estado}</p>
                </div>
                <div className="font-semibold">{money(p.total)}</div>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-3">
                {p.detalle.map(d => (
                  <div key={d.id} className="flex items-center gap-3">
                    <img src={d.imagen || 'https://via.placeholder.com/64'} className="h-12 w-12 rounded object-cover" />
                    <div className="text-sm">
                      <p className="font-medium">{d.nombre}</p>
                      <p className="text-gray-500">x{d.cantidad} · {money(d.precio)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                {['pendiente','enviado','entregado'].map(e => (
                  <button key={e} className="btn btn-ghost" onClick={()=>setEstado(p.id, e)}>{e}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}