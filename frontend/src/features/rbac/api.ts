import apiClient from '../../lib/apiClient';
import type {
  ApiGenericMessage,
  ApiListRolesResponse,
  CreatePermissionInput,
  CreateRoleInput,
  Role,
} from './types';

export async function listRoles(): Promise<Role[]> {
  const { data } = await apiClient.get<ApiListRolesResponse>('/roles');
  return data.data;
}

export async function createRole(input: CreateRoleInput): Promise<Role> {
  const { data } = await apiClient.post<ApiGenericMessage<Role>>('/roles', input);
  return data.data as Role;
}

export async function assignRole(userId: number, roleName: string): Promise<void> {
  await apiClient.post<ApiGenericMessage>(`/users/${userId}/roles`, { role: roleName });
}

export async function createPermission(input: CreatePermissionInput): Promise<void> {
  await apiClient.post<ApiGenericMessage>('/permissions', input);
}

export async function assignPermissionToRole(roleId: number, permissionName: string): Promise<void> {
  await apiClient.post<ApiGenericMessage>(`/roles/${roleId}/permissions`, { permission: permissionName });
}
