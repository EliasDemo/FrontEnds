export interface EstudianteInput {
  dni: string;
  apellidos: string;
  nombres: string;
  email_institucional: string;
  email_personal: string;
  celular: string;
  sexo: 'M' | 'F' | string;
  fecha_nacimiento: string;          // YYYY-MM-DD
  ep_sede_id: number;
  ingreso_periodo_id?: number;
  codigo: string;
  ciclo_actual?: number;
  cohorte_codigo: string;
}

export interface EstudianteResponse {
  message: string;
  persona: Record<string, unknown>;
  user: { id: number; username: string; roles: string[] };
  password_temporal: string;
  estudiante: Record<string, unknown>;
}
