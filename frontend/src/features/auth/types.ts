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
