import apiClient from '../../../lib/apiClient';
import type { EstudianteInput, EstudianteResponse } from './types';

export async function registerEstudiante(payload: EstudianteInput) {
  // El Authorization Bearer lo inyecta el interceptor de apiClient
  const { data } = await apiClient.post<EstudianteResponse>('/register/estudiante', payload);
  return data;
}
