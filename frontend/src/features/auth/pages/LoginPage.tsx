import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '../store';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

// Cambiar 'email' por 'username' para que coincida con el backend
const schema = z.object({
  username: z.string().min(3, 'El nombre de usuario es obligatorio'), // Cambiar 'email' por 'username'
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  remember: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;
type FromState = { from?: { pathname?: string } };
type ApiErrorData = { message?: string };

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation() as { state?: FromState };
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    try {
      await login({ username: data.username, password: data.password }); // Cambiar 'email' a 'username'
      const from = location.state?.from?.pathname ?? '/app/dashboard';
      navigate(from, { replace: true });
    } catch (e: unknown) {
      let msg = 'No se pudo iniciar sesión';
      if (axios.isAxiosError(e)) {
        msg = (e.response?.data as ApiErrorData | undefined)?.message ?? e.message ?? msg;
      } else if (e instanceof Error) {
        msg = e.message;
      }
      setServerError(msg);
    }
  };

  const usernameInvalid = !!errors.username;
  const passInvalid = !!errors.password;

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="bg-white text-gray-500 max-w-[340px] w-full mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Welcome Back</h2>

        {serverError && (
          <p className="mb-4 text-sm text-red-600" role="alert">{serverError}</p>
        )}

        {/* Username */}
        <div
          className={`flex items-center my-2 border bg-indigo-500/5 rounded gap-1 pl-2 ${
            usernameInvalid ? 'border-red-500/70' : 'border-gray-500/10'
          }`}
        >
          <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="m2.5 4.375 3.875 2.906c.667.5 1.583.5 2.25 0L12.5 4.375" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11.875 3.125h-8.75c-.69 0-1.25.56-1.25 1.25v6.25c0 .69.56 1.25 1.25 1.25h8.75c.69 0 1.25-.56 1.25-1.25v-6.25c0-.69-.56-1.25-1.25-1.25Z" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <input
            className="w-full outline-none bg-transparent py-2.5"
            type="text"
            placeholder="Username"
            autoComplete="username"
            aria-invalid={usernameInvalid || undefined}
            aria-describedby={usernameInvalid ? 'username-error' : undefined}
            {...register('username')} // Aquí cambiamos 'email' por 'username'
          />
        </div>
        {errors.username && (
          <p id="username-error" className="text-xs text-red-600 mt-1">{errors.username.message}</p>
        )}

        {/* Password */}
        <div
          className={`flex items-center mt-2 mb-1 border bg-indigo-500/5 rounded gap-1 pl-2 ${
            passInvalid ? 'border-red-500/70' : 'border-gray-500/10'
          }`}
        >
          <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
          </svg>
          <input
            className="w-full outline-none bg-transparent py-2.5"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            aria-invalid={passInvalid || undefined}
            aria-describedby={passInvalid ? 'password-error' : undefined}
            {...register('password')}
          />
        </div>
        {errors.password && (
          <p id="password-error" className="text-xs text-red-600 mb-2">{errors.password.message}</p>
        )}

        {/* Remember / Forgot */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1">
            <input id="remember" type="checkbox" className="accent-indigo-500" {...register('remember')} />
            <label htmlFor="remember">Remember me</label>
          </div>
          <a className="text-blue-600 underline" href="#">Forgot Password</a>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600/90 transition py-2.5 rounded text-white font-medium disabled:opacity-50"
        >
          {isSubmitting ? 'Entrando…' : 'Log In'}
        </button>

        <p className="text-center mt-4">
          Don't have an account? <a href="#" className="text-blue-500 underline">Signup</a>
        </p>
      </form>
    </div>
  );
}
