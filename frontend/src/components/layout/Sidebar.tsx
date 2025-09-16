import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../features/auth/store';
import { DashboardIcon, RegisterIcon, RolesIcon, LogoutIcon, CloseIcon } from '../icons';
import { hasAnyRole } from '../../lib/rbac';
import { useEffect } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

type NavItem = {
  label: string;
  to: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
  roles?: string[]; // si se omite, es visible para todos
};

// Ajusta los roles según tu negocio
const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/app/dashboard', icon: DashboardIcon },
  { label: 'Registro', to: '/app/registro', icon: RegisterIcon, roles: ['administrador', 'coordinador', 'encargado'] },
  { label: 'Roles & Permisos', to: '/app/roles-permissions', icon: RolesIcon, roles: ['administrador'] },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    const handler = () => onClose();
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, [onClose]);

  const handleLogout = () => {
    void logout();
    navigate('/login', { replace: true });
  };

  const base =
    'block px-4 py-3 rounded-lg hover:bg-indigo-50 flex items-center text-gray-700 hover:text-indigo-700 transition-colors mb-2';
  const active = 'bg-indigo-50 font-medium text-indigo-700 border-r-2 border-indigo-600';

  const rolesUser = user?.roles ?? [];

  const emailShown =
    user?.persona?.email_institucional ??
    user?.persona?.email_personal ??
    user?.email ??
    '';

  const panelTitle = (() => {
    const r = rolesUser.map((x) => x.toLowerCase());
    if (r.includes('administrador') || r.includes('admin')) return 'Panel de Administración';
    if (r.includes('docente') || r.includes('profesor')) return 'Panel Docente';
    if (r.includes('estudiante')) return 'Panel Estudiantil';
    return 'Panel de Usuario';
  })();

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

      <aside
        className={`
          fixed md:static top-0 left-0 h-screen md:h-auto w-64 bg-white border-r border-gray-200 p-4 flex flex-col z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <button onClick={onClose} className="md:hidden self-end p-1 rounded-md hover:bg-gray-100 mb-4" aria-label="Cerrar menú">
          <CloseIcon className="h-5 w-5 text-gray-600" />
        </button>

        <div className="mb-8 pt-1">
          <div className="text-xl font-bold text-indigo-800">{panelTitle}</div>
          {user && <div className="text-xs text-gray-500 mt-1 bg-indigo-100 px-2 py-1 rounded-md inline-block">{rolesUser.join(', ')}</div>}
        </div>

        <nav className="flex-1">
          {NAV_ITEMS.filter(i => !i.roles || hasAnyRole(rolesUser, i.roles)).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${base} ${isActive ? active : ''}`}
              onClick={onClose}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200 mr-3 overflow-hidden">
                {user.profile_photo ? (
                  <img src={user.profile_photo} alt="Foto de perfil" className="w-10 h-10 object-cover" />
                ) : (
                  <span className="text-indigo-600 font-semibold text-sm">
                    {(user.persona?.nombres?.charAt(0) ?? '').toUpperCase()}
                    {(user.persona?.apellidos?.charAt(0) ?? '').toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">
                  {user.persona?.nombres} {user.persona?.apellidos}
                </div>
                <div className="text-xs text-gray-500 truncate max-w-[160px]">{emailShown}</div>
              </div>
            </div>

            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded-md">
              <div className="font-medium">{user.escuela_profesional ?? 'Sin escuela profesional'}</div>
              <div>{user.facultad ?? 'Sin facultad'} {user.sede ? `- ${user.sede}` : ''}</div>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="mt-4 w-full px-4 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 flex items-center justify-center transition-colors shadow-md hover:shadow-lg"
        >
          <LogoutIcon className="h-5 w-5 mr-2" />
          Cerrar sesión
        </button>
      </aside>
    </>
  );
}
