import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store';
import type { ReactNode } from 'react';

type Props = { children: ReactNode };

export default function ProtectedRoute({ children }: Props) {
  const isAuth = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuth) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <>{children}</>;
}