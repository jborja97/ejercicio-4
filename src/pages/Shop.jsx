import { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';
import React from "react";

export default function Shop() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/productos');
    setItems(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const add = async (id) => {
    if (!user) return alert('Inicia sesión para agregar al carrito');
    await api.post('/carrito', { producto_id: id, cantidad: 1 });
    alert('Agregado al carrito');
  };

  if (loading) return <div className="container py-10">Cargando…</div>;

  return (
    <div className="container py-6">
      <h1 className="mb-4 text-2xl font-semibold">Productos</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} p={p} onAdd={() => add(p.id)} />
        ))}
      </div>
    </div>
  );
}