import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(nombre, email, password);
      navigate('/');
    } catch (e) {
      setErr(e?.response?.data?.error || 'Error al registrarse');
    }
  };

  return (
    <div className="container max-w-sm py-10">
      <h1 className="mb-4 text-2xl font-semibold">Registro</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" placeholder="Nombre" value={nombre} onChange={e=>setNombre(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button className="btn btn-primary w-full">Crear cuenta</button>
      </form>
      <p className="mt-3 text-sm text-gray-500">¿Ya tienes cuenta? <Link to="/login" className="underline">Inicia sesión</Link></p>
    </div>
  );
}