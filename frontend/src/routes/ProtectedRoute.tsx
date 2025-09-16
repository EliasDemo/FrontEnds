import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store';
import { hasAnyRole, hasAllRoles } from '../lib/rbac';
import type { ReactNode } from 'react';

interface Props {
  anyOf?: string[]; // basta con tener uno de estos roles
  allOf?: string[]; // debe tener todos
  children: ReactNode;
}

export default function RequireRoles({ anyOf, allOf, children }: Props) {
  const user = useAuthStore((s) => s.user);
  const isAuth = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuth || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const roles = user.roles ?? [];
  const okAny = anyOf ? hasAnyRole(roles, anyOf) : true;
  const okAll = allOf ? hasAllRoles(roles, allOf) : true;

  if (!(okAny && okAll)) {
    return <Navigate to="/app/dashboard" replace state={{ forbidden: true }} />;
  }

  return <>{children}</>;
}
