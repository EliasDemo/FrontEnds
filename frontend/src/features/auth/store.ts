// src/features/auth/store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as authApi from './api';
import type { UserPayload, LoginInput } from './types';

interface AuthState {
  user: UserPayload | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
  setUser: (u: UserPayload | null) => void;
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
        // Guardamos token y marcamos autenticado
        set({ token: res.token, isAuthenticated: true });
        localStorage.setItem('auth', JSON.stringify({ token: res.token }));
        // Hidratamos el usuario ampliado desde /users
        const fresh = await authApi.me();
        set({ user: fresh });
      },

      logout: async () => {
        try { await authApi.logout(); } catch { /* ignora errores */ }
        set({ token: null, user: null, isAuthenticated: false });
        localStorage.removeItem('auth');
      },

      hydrate: async () => {
        // Si ya hay user, no rehagas; si hay token pero no user, pide /users
        const hasUser = get().user != null;
        if (hasUser) return;
        const raw = localStorage.getItem('auth');
        if (!raw) return;
        try {
          const fresh = await authApi.me();
          set({ user: fresh, isAuthenticated: true });
        } catch {
          // token inválido
          set({ token: null, user: null, isAuthenticated: false });
          localStorage.removeItem('auth');
        }
      },
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ token: s.token, isAuthenticated: s.isAuthenticated, user: s.user }),
    }
  )
);
