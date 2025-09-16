export interface Permission {
  id: number;
  name: string;
}

export interface Role {
  id: number;
  name: string;
  // Puede venir vacío porque tu index() actual no hace with('permissions')
  permissions?: Permission[];
}

export interface CreateRoleInput {
  name: string;
}

export interface CreatePermissionInput {
  name: string;
}

export interface AssignRoleInput {
  userId: number;
  role: string; // nombre del rol
}

export interface AssignPermissionToRoleInput {
  roleId: number;
  permission: string; // nombre del permiso
}

export interface ApiListRolesResponse {
  data: Role[];
}

export interface ApiGenericMessage<T = unknown> {
  message: string;
  data?: T;
}
