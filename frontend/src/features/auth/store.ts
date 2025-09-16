import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as authApi from './api';
import type { User, LoginInput } from './types';

const DEBUG_AUTH = import.meta.env.VITE_DEBUG_AUTH === 'true';

function maskToken(t?: string | null) {
  if (!t) return '(sin token)';
  return t.length <= 12 ? `${t.slice(0,2)}…${t.slice(-2)}` : `${t.slice(0,6)}…${t.slice(-4)}`;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (u: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setUser: (u) => set({ user: u, isAuthenticated: !!u }),

      login: async (input) => {
        const res = await authApi.login(input);
        set({ token: res.token, user: res.user, isAuthenticated: true });
        localStorage.setItem('auth', JSON.stringify({ token: res.token, state: res.user }));
        if (DEBUG_AUTH) console.log('login OK token:', maskToken(res.token));
      },

      // 👇 Primero golpea /logout con el token vigente; luego limpia estado y storage
      logout: async () => {
        const tokenBefore = get().token;
        if (DEBUG_AUTH) {
          console.groupCollapsed('%cAuth ◀ logout()', 'color:#ef4444');
          console.log('isAuth antes:', get().isAuthenticated);
          console.log('token antes:', maskToken(tokenBefore));
          console.log('localStorage.auth antes:', localStorage.getItem('auth'));
          console.groupEnd();
        }

        try {
          await authApi.logout(); // el interceptor aún puede leer el token del localStorage
        } catch (e) {
          if (DEBUG_AUTH) console.warn('logout API falló (se limpia igual):', e);
        } finally {
          set({ token: null, user: null, isAuthenticated: false });
          localStorage.removeItem('auth');

          if (DEBUG_AUTH) {
            console.groupCollapsed('%cAuth ✓ limpieza post-logout', 'color:#22c55e');
            console.log('isAuth después:', get().isAuthenticated);
            console.log('localStorage.auth después:', localStorage.getItem('auth'));
            console.groupEnd();
          }
        }
      },
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ token: s.token, user: s.user, isAuthenticated: s.isAuthenticated }),
    }
  )
);
