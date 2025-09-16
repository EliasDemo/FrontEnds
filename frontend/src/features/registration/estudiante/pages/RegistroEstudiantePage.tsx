import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { registerEstudiante } from '../api';
import type { EstudianteResponse } from '../types';

/** Utilidades de validación/conversión **/
const emptyToUndefined = (v: unknown) =>
  v === '' || v === null || typeof v === 'undefined' ? undefined : v;

const requiredPositiveInt = z.preprocess(
  emptyToUndefined,
  z
    .number({
      required_error: 'Requerido',
      invalid_type_error: 'Número inválido',
    })
    .int('Debe ser un entero')
    .positive('Debe ser > 0')
);

const optionalPositiveInt = z.preprocess(
  (v) => {
    const cleaned = emptyToUndefined(v);
    if (cleaned === undefined) return undefined;
    const n = typeof cleaned === 'string' ? Number(cleaned) : (cleaned as number);
    return Number.isFinite(n) ? n : undefined;
  },
  z
    .number({ invalid_type_error: 'Número inválido' })
    .int('Debe ser un entero')
    .positive('Debe ser > 0')
    .optional()
);

/** Schema **/
const schema = z.object({
  dni: z
    .string()
    .trim()
    .min(8, 'Mínimo 8 dígitos')
    .regex(/^\d+$/, 'Solo números'),
  apellidos: z.string().trim().min(2, 'Requerido'),
  nombres: z.string().trim().min(2, 'Requerido'),
  email_institucional: z.string().trim().email('Email inválido'),
  email_personal: z.string().trim().email('Email inválido'),
  celular: z.string().trim().min(6, 'Requerido'),
  sexo: z.enum(['M', 'F'], { required_error: 'Seleccione sexo' }),
  fecha_nacimiento: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato YYYY-MM-DD'),
  ep_sede_id: requiredPositiveInt,
  ingreso_periodo_id: optionalPositiveInt,
  codigo: z.string().trim().min(2, 'Requerido'),
  ciclo_actual: optionalPositiveInt,
  cohorte_codigo: z.string().trim().min(2, 'Requerido'),
});

// Evita colisión con el tipo global FormData del DOM
export type FormFields = z.infer<typeof schema>;

export interface EstudianteInput {
  dni: string;
  apellidos: string;
  nombres: string;
  email_institucional: string;
  email_personal: string;
  celular: string;
  sexo: 'M' | 'F';
  fecha_nacimiento: string; // YYYY-MM-DD
  ep_sede_id: number;
  ingreso_periodo_id?: number;
  codigo: string;
  ciclo_actual?: number;
  cohorte_codigo: string;
}

export default function RegistroEstudiantePage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    defaultValues: {
      ingreso_periodo_id: undefined,
      ciclo_actual: undefined,
    },
  });

  const [resp, setResp] = useState<EstudianteResponse | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const inputBase = 'w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all';
  const inputClass = (hasError?: boolean) =>
    `${inputBase} ${hasError ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'}`;
  
  const labelBase = 'block text-sm font-medium text-gray-700 mb-1';
  
  const fieldContainer = 'space-y-1';

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    setErr(null);
    setResp(null);
    try {
      // Si tu función espera EstudianteInput, la inferencia coincide 1:1 con el schema
      const r = await registerEstudiante(data as EstudianteInput);
      setResp(r);
      reset({
        dni: '',
        apellidos: '',
        nombres: '',
        email_institucional: '',
        email_personal: '',
        celular: '',
        sexo: undefined,
        fecha_nacimiento: '',
        ep_sede_id: undefined,
        ingreso_periodo_id: undefined,
        codigo: '',
        ciclo_actual: undefined,
        cohorte_codigo: ''
      });
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        const msg =
          (e.response?.data as { message?: string } | undefined)?.message ??
          e.message;
        setErr(msg);
      } else if (e instanceof Error) {
        setErr(e.message);
      } else {
        setErr('Error registrando estudiante');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Registro de Estudiante</h2>
          <p className="mt-2 text-lg text-gray-600">Complete la información del estudiante</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="bg-white shadow rounded-lg overflow-hidden"
        >
          <div className="p-6 space-y-6">
            {/* Información Personal */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4">Información Personal</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label htmlFor="dni" className={labelBase}>DNI *</label>
                  <input
                    id="dni"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Ingrese DNI"
                    className={inputClass(!!errors.dni)}
                    aria-invalid={!!errors.dni}
                    {...register('dni')}
                  />
                  {errors.dni && <p className="text-xs text-red-600 mt-1">{errors.dni.message}</p>}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="apellidos" className={labelBase}>Apellidos *</label>
                  <input 
                    id="apellidos" 
                    placeholder="Ingrese apellidos"
                    className={inputClass(!!errors.apellidos)} 
                    aria-invalid={!!errors.apellidos} 
                    {...register('apellidos')} 
                  />
                  {errors.apellidos && <p className="text-xs text-red-600 mt-1">{errors.apellidos.message}</p>}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="nombres" className={labelBase}>Nombres *</label>
                  <input 
                    id="nombres" 
                    placeholder="Ingrese nombres"
                    className={inputClass(!!errors.nombres)} 
                    aria-invalid={!!errors.nombres} 
                    {...register('nombres')} 
                  />
                  {errors.nombres && <p className="text-xs text-red-600 mt-1">{errors.nombres.message}</p>}
                </div>
              </div>
            </div>

            {/* Información de Contacto */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4">Información de Contacto</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label htmlFor="email_institucional" className={labelBase}>Email institucional *</label>
                  <input 
                    id="email_institucional" 
                    type="email"
                    placeholder="ejemplo@institucion.edu"
                    className={inputClass(!!errors.email_institucional)} 
                    aria-invalid={!!errors.email_institucional} 
                    {...register('email_institucional')} 
                  />
                  {errors.email_institucional && (
                    <p className="text-xs text-red-600 mt-1">{errors.email_institucional.message}</p>
                  )}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="email_personal" className={labelBase}>Email personal *</label>
                  <input 
                    id="email_personal" 
                    type="email"
                    placeholder="ejemplo@personal.com"
                    className={inputClass(!!errors.email_personal)} 
                    aria-invalid={!!errors.email_personal} 
                    {...register('email_personal')} 
                  />
                  {errors.email_personal && (
                    <p className="text-xs text-red-600 mt-1">{errors.email_personal.message}</p>
                  )}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="celular" className={labelBase}>Celular *</label>
                  <input 
                    id="celular" 
                    placeholder="Ingrese número celular"
                    className={inputClass(!!errors.celular)} 
                    aria-invalid={!!errors.celular} 
                    {...register('celular')} 
                  />
                  {errors.celular && <p className="text-xs text-red-600 mt-1">{errors.celular.message}</p>}
                </div>
              </div>
            </div>

            {/* Información Adicional */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4">Información Adicional</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label htmlFor="sexo" className={labelBase}>Sexo *</label>
                  <select 
                    id="sexo" 
                    className={inputClass(!!errors.sexo)} 
                    aria-invalid={!!errors.sexo} 
                    {...register('sexo')}
                  >
                    <option value="">Seleccione…</option>
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                  </select>
                  {errors.sexo && <p className="text-xs text-red-600 mt-1">{errors.sexo.message}</p>}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="fecha_nacimiento" className={labelBase}>Fecha nacimiento *</label>
                  <input
                    id="fecha_nacimiento"
                    type="date"
                    className={inputClass(!!errors.fecha_nacimiento)}
                    aria-invalid={!!errors.fecha_nacimiento}
                    {...register('fecha_nacimiento')}
                  />
                  {errors.fecha_nacimiento && (
                    <p className="text-xs text-red-600 mt-1">{errors.fecha_nacimiento.message}</p>
                  )}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="codigo" className={labelBase}>Código *</label>
                  <input 
                    id="codigo" 
                    placeholder="Código del estudiante"
                    className={inputClass(!!errors.codigo)} 
                    aria-invalid={!!errors.codigo} 
                    {...register('codigo')} 
                  />
                  {errors.codigo && <p className="text-xs text-red-600 mt-1">{errors.codigo.message}</p>}
                </div>
              </div>
            </div>

            {/* Información Académica */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4">Información Académica</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={fieldContainer}>
                  <label htmlFor="ep_sede_id" className={labelBase}>EP Sede ID *</label>
                  <input
                    id="ep_sede_id"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    placeholder="ID de sede"
                    className={inputClass(!!errors.ep_sede_id)}
                    aria-invalid={!!errors.ep_sede_id}
                    {...register('ep_sede_id', { valueAsNumber: true })}
                  />
                  {errors.ep_sede_id && (
                    <p className="text-xs text-red-600 mt-1">{errors.ep_sede_id.message}</p>
                  )}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="ingreso_periodo_id" className={labelBase}>Ingreso periodo ID (opcional)</label>
                  <input
                    id="ingreso_periodo_id"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    placeholder="ID de periodo de ingreso"
                    className={inputClass(!!errors.ingreso_periodo_id)}
                    aria-invalid={!!errors.ingreso_periodo_id}
                    {...register('ingreso_periodo_id', { valueAsNumber: true })}
                  />
                  {errors.ingreso_periodo_id && (
                    <p className="text-xs text-red-600 mt-1">{errors.ingreso_periodo_id.message}</p>
                  )}
                </div>
                
                <div className={fieldContainer}>
                  <label htmlFor="ciclo_actual" className={labelBase}>Ciclo actual (opcional)</label>
                  <input
                    id="ciclo_actual"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    placeholder="Ciclo actual"
                    className={inputClass(!!errors.ciclo_actual)}
                    aria-invalid={!!errors.ciclo_actual}
                    {...register('ciclo_actual', { valueAsNumber: true })}
                  />
                  {errors.ciclo_actual && (
                    <p className="text-xs text-red-600 mt-1">{errors.ciclo_actual.message}</p>
                  )}
                </div>
              </div>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={fieldContainer}>
                  <label htmlFor="cohorte_codigo" className={labelBase}>Cohorte código *</label>
                  <input 
                    id="cohorte_codigo" 
                    placeholder="Código de cohorte"
                    className={inputClass(!!errors.cohorte_codigo)} 
                    aria-invalid={!!errors.cohorte_codigo} 
                    {...register('cohorte_codigo')} 
                  />
                  {errors.cohorte_codigo && (
                    <p className="text-xs text-red-600 mt-1">{errors.cohorte_codigo.message}</p>
                  )}
                </div>
              </div>
            </div>

            {err && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-red-700 font-medium">Error</p>
                <p className="text-red-600 text-sm mt-1">{err}</p>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
            <button
              type="button"
              onClick={() => reset({
                dni: '',
                apellidos: '',
                nombres: '',
                email_institucional: '',
                email_personal: '',
                celular: '',
                sexo: undefined,
                fecha_nacimiento: '',
                ep_sede_id: undefined,
                ingreso_periodo_id: undefined,
                codigo: '',
                ciclo_actual: undefined,
                cohorte_codigo: ''
              })}
              className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Limpiar formulario
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Guardando...
                </>
              ) : 'Registrar estudiante'}
            </button>
          </div>
        </form>

        {resp && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-green-800 mb-4">Estudiante registrado exitosamente</h3>
            <div className="bg-white p-4 rounded-md shadow-inner">
              <pre className="text-xs text-gray-700 overflow-auto">
                {JSON.stringify(resp, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}