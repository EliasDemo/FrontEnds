// src/routes/RequireRoles.tsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store';
import type { ReactNode } from 'react';

function normalize(roles?: string[] | null): Set<string> {
  return new Set((roles ?? []).map((r) => r.toLowerCase()));
}
function hasAny(userRoles: string[] | null | undefined, required: string[]) {
  if (!required.length) return true;
  const set = normalize(userRoles);
  return required.some((r) => set.has(r.toLowerCase()));
}
function hasAll(userRoles: string[] | null | undefined, required: string[]) {
  if (!required.length) return true;
  const set = normalize(userRoles);
  return required.every((r) => set.has(r.toLowerCase()));
}

interface Props {
  anyOf?: string[]; // tener al menos uno
  allOf?: string[]; // tener todos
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
  const okAny = anyOf ? hasAny(roles, anyOf) : true;
  const okAll = allOf ? hasAll(roles, allOf) : true;

  if (!(okAny && okAll)) {
    return <Navigate to="/app/dashboard" replace state={{ forbidden: true }} />;
  }

  return <>{children}</>;
}
