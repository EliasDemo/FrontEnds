import { useAuthStore } from '../../features/auth/store';

export default function Topbar() {
  const user = useAuthStore((s) => s.user);

  // Leer el token de localStorage
  const token = localStorage.getItem('auth') ? JSON.parse(localStorage.getItem('auth')!).token : null;

  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-4">
      <div className="font-medium">
        {/* Imprimir el token guardado */}
        {token ? `Token: ${token}` : 'Token no disponible'}
      </div>
      <div className="text-sm text-gray-600">
        {user ? `Hola, ${user.name}` : 'No autenticado'}
      </div>
    </header>
  );
}
