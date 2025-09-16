import { useForm, type SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
});

type FormFields = z.infer<typeof schema>;

interface Props {
  onClose: () => void;
  onSubmit: (data: FormFields) => void | Promise<void>;
}

export default function PermissionModal({ onClose, onSubmit }: Props) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<FormFields>({ resolver: zodResolver(schema) });

  const submit: SubmitHandler<FormFields> = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-11/12 md:w-1/2 lg:w-[32rem]">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Crear Nuevo Permiso</h3>
        </div>
        <form onSubmit={handleSubmit(submit)} noValidate>
          <div className="p-4 space-y-3">
            <div>
              <label className="block text-sm mb-1" htmlFor="permissionName">Nombre del permiso</label>
              <input
                id="permissionName"
                className="w-full border rounded px-3 py-2"
                {...register('name')}
              />
              {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-2 p-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded bg-indigo-600 text-white disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
