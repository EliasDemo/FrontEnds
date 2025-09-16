import axios, { AxiosHeaders } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: false, // Cambiar a true si usas Sanctum con cookies
  headers: new AxiosHeaders({ 'Content-Type': 'application/json' }),
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const raw = localStorage.getItem('auth');
  if (raw) {
    try {
      const parsed: { state?: { token?: string }; token?: string } = JSON.parse(raw);
      const token = parsed.state?.token ?? parsed.token;
      if (token) {
        const headers =
          config.headers instanceof AxiosHeaders
            ? config.headers
            : AxiosHeaders.from(config.headers);

        headers.set('Authorization', `Bearer ${token}`); // Asegúrate de que el token se agrega aquí
        config.headers = headers;
      }
    } catch (err) {
      console.debug('No se pudo parsear auth de localStorage:', err);
    }
  }
  return config;
});


// Interceptor para manejar respuestas con errores (401)
apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('auth'); // Eliminar token si el auth falla
      if (window.location.pathname !== '/login') location.replace('/login'); // Redirigir al login
    }
    return Promise.reject(error);
  }
);

export default apiClient;
