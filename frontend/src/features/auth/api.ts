import apiClient from '../../lib/apiClient';
import type { LoginInput, LoginResponse, UserPayload } from './types';

export async function login(input: LoginInput): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>('/login', input);
  return data;
}

export async function me(): Promise<UserPayload> {
  const { data } = await apiClient.get<{ message: string; user: UserPayload }>('/users');
  return data.user;
}

export async function logout(): Promise<void> {
  await apiClient.post('/logout');
}
