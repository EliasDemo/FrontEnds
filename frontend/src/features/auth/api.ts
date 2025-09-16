import apiClient from '../../lib/apiClient';
import type { LoginInput, LoginResponse } from './types';

export async function login(input: LoginInput): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>('/login', input);
  return data;
}

export async function logout(): Promise<void> {
  await apiClient.post('/logout');
}
