import { useEffect, useState } from 'react';
import api from '../api';
import { money } from '../utils/currency';

export default function Orders() {
  const [rows, setRows] = useState([]);
  const load = async () => {
    const { data } = await api.get('/pedidos');
    setRows(data);
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="container py-6">
      <h1 className="mb-4 text-2xl font-semibold">Mis pedidos</h1>
      {!rows.length ? <p className="text-gray-500">Sin pedidos</p> : (
        <div className="space-y-3">
          {rows.map(p => (
            <div key={p.id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">Pedido #{p.id}</p>
                <p className="text-sm text-gray-500">{new Date(p.fecha).toLocaleString()} · {p.estado}</p>
              </div>
              <div className="font-semibold">{money(p.total)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}