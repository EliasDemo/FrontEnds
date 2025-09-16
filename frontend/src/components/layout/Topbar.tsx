import { useAuthStore } from '../../features/auth/store';
import { MenuIcon } from '../icons';

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const user = useAuthStore((s) => s.user);

  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 shadow-sm sticky top-0 z-30 md:ml-64">
      <div className="flex items-center">
        {/* botón hamburguesa sólo en mobile */}
        <button
          onClick={onMenuClick}
          className="md:hidden mr-3 p-1 rounded-md hover:bg-gray-100"
          aria-label="Abrir menú"
        >
          <MenuIcon className="h-6 w-6 text-gray-600" />
        </button>
        {/* Coloca aquí título/breadcrumbs si lo necesitas */}
      </div>

      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <div className="flex flex-col items-end mr-2">
              <span className="text-sm font-medium text-gray-800">
                {user.persona?.nombres} {user.persona?.apellidos}
              </span>
              <div className="flex text-xs text-gray-500 space-x-2">
                {user.escuela_profesional && <span>{user.escuela_profesional}</span>}
                {user.facultad && <span>| {user.facultad}</span>}
                {user.sede && <span>| {user.sede}</span>}
              </div>
            </div>

            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200 overflow-hidden">
              {user.profile_photo ? (
                <img
                  src={user.profile_photo}
                  alt="Foto de perfil"
                  className="w-10 h-10 object-cover"
                />
              ) : (
                <span className="text-indigo-600 font-semibold">
                  {(user.persona?.nombres?.charAt(0) ?? '').toUpperCase()}
                  {(user.persona?.apellidos?.charAt(0) ?? '').toUpperCase()}
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="text-sm text-gray-500 bg-yellow-100 px-3 py-1 rounded-full">
            No autenticado
          </div>
        )}
      </div>
    </header>
  );
}
