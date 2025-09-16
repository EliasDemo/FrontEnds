import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../features/auth/store';

export default function Sidebar() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    logout(); // Ejecuta el logout
    navigate('/login', { replace: true }); // Redirige al login
  };

  const base = 'block px-4 py-2 rounded-lg hover:bg-gray-200';
  const active = 'bg-gray-200 font-medium';

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
      <div className="mb-6 text-xl font-semibold">Panel</div>
      <nav className="space-y-1 flex-1">
        <NavLink to="/app/dashboard" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
          Dashboard
        </NavLink>
        {/* Agrega más enlaces aquí */}
      </nav>
      <button
        onClick={handleLogout}
        className="mt-4 w-full px-4 py-2 rounded-lg bg-gray-900 text-white hover:opacity-90"
      >
        Cerrar sesión
      </button>
    </aside>
  );
}
