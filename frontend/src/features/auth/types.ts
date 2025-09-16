export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
}

export interface LoginInput {
  username: string;  // Cambiado de 'email' a 'username'
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// src/features/auth/types.ts
export interface Persona {
  id: number;
  dni?: string | null;
  apellidos: string;
  nombres: string;
  email_institucional?: string | null;
  email_personal?: string | null;
  celular?: string | null;
  sexo?: string | null;
  fecha_nacimiento?: string | null;
}

export interface UserPayload {
  id: number;
  username: string;
  email: string | null;
  profile_photo: string | null;
  roles: string[];
  permissions: string[];    // el controller devuelve colección; lo tipamos como string[]
  persona: Persona | null;
  escuela_profesional: string | null;
  facultad: string | null;
  sede: string | null;
}


