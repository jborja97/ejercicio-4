import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="border-b bg-white">
      <nav className="container flex h-14 items-center justify-between">
        <Link to="/" className="font-semibold">Tienda</Link>
        <div className="flex items-center gap-2">
          <NavLink to="/" className="btn btn-ghost">Productos</NavLink>
          {user && <NavLink to="/cart" className="btn btn-ghost">Carrito</NavLink>}
          {user && user.rol === 'admin' && (
            <>
              <NavLink to="/admin" className="btn btn-ghost">Admin</NavLink>
              <NavLink to="/admin/pedidos" className="btn btn-ghost">Pedidos</NavLink>
            </>
          )}
          {!user ? (
            <>
              <NavLink to="/login" className="btn btn-primary">Entrar</NavLink>
              <NavLink to="/register" className="btn btn-ghost">Registro</NavLink>
            </>
          ) : (
            <button onClick={logout} className="btn btn-ghost">Salir</button>
          )}
        </div>
      </nav>
    </header>
  );
}