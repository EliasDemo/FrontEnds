export function normalizeRoles(roles?: string[] | null): Set<string> {
  return new Set((roles ?? []).map((r) => r.toLowerCase()));
}

export function hasAnyRole(userRoles: string[] | null | undefined, required: string[]): boolean {
  if (!required.length) return true;
  const set = normalizeRoles(userRoles);
  return required.some((r) => set.has(r.toLowerCase()));
}

export function hasAllRoles(userRoles: string[] | null | undefined, required: string[]): boolean {
  if (!required.length) return true;
  const set = normalizeRoles(userRoles);
  return required.every((r) => set.has(r.toLowerCase()));
}
