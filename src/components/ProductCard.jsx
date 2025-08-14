import { money } from "../utils/currency";

const API_URL = "http://localhost:5000"; // Cambia en producción
const PLACEHOLDER_IMG = "https://placehold.co/600x400";

const getImageUrl = (path) => {
  if (!path) return PLACEHOLDER_IMG;
  if (path.startsWith("http")) return path; // ya es URL completa
  return `${API_URL}${path}`; // unir con backend
};

export default function ProductCard({ p, onAdd }) {
  return (
    <div className="card p-3 flex flex-col hover:shadow-lg transition-shadow rounded-xl border border-gray-200">
      
      {/* Contenedor de imagen con proporción fija */}
      <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-white flex items-center justify-center p-2">
        <img
          src={getImageUrl(p.imagen)}
          onError={(e) => (e.currentTarget.src = PLACEHOLDER_IMG)}
          alt={p.nombre || "Producto sin nombre"}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Texto */}
      <div className="mt-3 flex-1">
        <h3 className="line-clamp-1 text-sm font-medium">{p.nombre}</h3>
        <p className="text-gray-500 text-sm">{money(p.precio)}</p>
      </div>

      {/* Botón */}
      <button
        className="btn btn-primary mt-3"
        onClick={() => onAdd?.(p)}
        aria-label={`Agregar ${p.nombre} al carrito`}
      >
        Agregar
      </button>
    </div>
  );
}
