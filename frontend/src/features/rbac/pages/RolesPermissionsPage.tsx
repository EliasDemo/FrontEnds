import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import RoleModal from '../components/RoleModal';
import PermissionModal from '../components/PermissionModal';
import {
  assignPermissionToRole,
  assignRole,
  createPermission,
  createRole,
  listRoles,
} from '../api';
import type { Role } from '../types';

export default function RolesPermissionsPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  // forms sencillos para asignaciones
  const [assignUserId, setAssignUserId] = useState<number | ''>('');
  const [assignRoleName, setAssignRoleName] = useState<string>('');
  const [assignPermRoleId, setAssignPermRoleId] = useState<number | ''>('');
  const [assignPermissionName, setAssignPermissionName] = useState<string>('');

  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listRoles();
      setRoles(data);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        setError(e.response?.data?.message ?? e.message);
      } else if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('No se pudieron cargar los roles');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const totalRoles = roles.length;
  const totalPermisosAprox = useMemo(
    () => roles.reduce((acc, r) => acc + (r.permissions?.length ?? 0), 0),
    [roles]
  );

  // Handlers
  const handleCreateRole = async ({ name }: { name: string }) => {
    setError(null);
    setInfo(null);
    try {
      await createRole({ name });
      setInfo('Rol creado correctamente.');
      setShowRoleModal(false);
      await load();
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) setError(e.response?.data?.message ?? e.message);
      else if (e instanceof Error) setError(e.message);
      else setError('No se pudo crear el rol');
    }
  };

  const handleCreatePermission = async ({ name }: { name: string }) => {
    setError(null);
    setInfo(null);
    try {
      await createPermission({ name });
      setInfo('Permiso creado correctamente.');
      setShowPermissionModal(false);
      // no hay endpoint de listado de permisos; si el backend lo añade, recarga aquí
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) setError(e.response?.data?.message ?? e.message);
      else if (e instanceof Error) setError(e.message);
      else setError('No se pudo crear el permiso');
    }
  };

  const handleAssignRole = async () => {
    setError(null);
    setInfo(null);
    if (assignUserId === '' || !assignRoleName) {
      setError('Completa usuario y rol.');
      return;
    }
    try {
      await assignRole(Number(assignUserId), assignRoleName);
      setInfo('Rol asignado correctamente.');
      setAssignUserId('');
      setAssignRoleName('');
      await load();
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) setError(e.response?.data?.message ?? e.message);
      else if (e instanceof Error) setError(e.message);
      else setError('No se pudo asignar el rol');
    }
  };

  const handleAssignPermission = async () => {
    setError(null);
    setInfo(null);
    if (assignPermRoleId === '' || !assignPermissionName) {
      setError('Completa rol y permiso.');
      return;
    }
    try {
      await assignPermissionToRole(Number(assignPermRoleId), assignPermissionName);
      setInfo('Permiso asignado al rol correctamente.');
      setAssignPermRoleId('');
      setAssignPermissionName('');
      await load();
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) setError(e.response?.data?.message ?? e.message);
      else if (e instanceof Error) setError(e.message);
      else setError('No se pudo asignar el permiso');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Gestión de Roles y Permisos
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Administra los roles del sistema y sus permisos asociados
            </p>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4 space-x-3">
            <button
              onClick={() => setShowRoleModal(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Nuevo Rol
            </button>
            <button
              onClick={() => setShowPermissionModal(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Nuevo Permiso
            </button>
          </div>
        </div>

        {/* Alertas */}
        {(error || info) && (
          <div className="mb-6">
            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error</h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>{error}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {info && (
              <div className="rounded-md bg-green-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">Éxito</h3>
                    <div className="mt-2 text-sm text-green-700">
                      <p>{info}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tarjetas de resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                  <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Total de Roles</dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900">{totalRoles}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                  <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Permisos (aprox.)</dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900">{totalPermisosAprox}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-purple-500 rounded-md p-3">
                  <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Usuarios con Rol</dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900">—</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Listado de roles */}
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Lista de Roles</h3>
              <button
                onClick={() => void load()}
                disabled={loading}
                className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Cargando...
                  </>
                ) : 'Actualizar'}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Permisos</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {roles.map((role) => (
                    <tr key={role.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{role.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                          {role.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {role.permissions && role.permissions.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {role.permissions.map((p) => (
                              <span key={p.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                {p.name}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {roles.length === 0 && !loading && (
                    <tr>
                      <td colSpan={3} className="px-6 py-8 text-center text-sm text-gray-500">
                        No hay roles registrados en el sistema.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Panel de acciones */}
          <div className="space-y-6">
            {/* Asignar rol a usuario */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Asignar rol a usuario</h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">Asigna un rol existente a un usuario específico</p>
              </div>
              <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label htmlFor="assignUserId" className="block text-sm font-medium text-gray-700 mb-1">
                      ID de usuario
                    </label>
                    <input
                      id="assignUserId"
                      type="number"
                      className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                      placeholder="ID de usuario"
                      value={assignUserId}
                      onChange={(e) => setAssignUserId(e.target.value === '' ? '' : Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label htmlFor="assignRoleName" className="block text-sm font-medium text-gray-700 mb-1">
                      Rol a asignar
                    </label>
                    <select
                      id="assignRoleName"
                      className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                      value={assignRoleName}
                      onChange={(e) => setAssignRoleName(e.target.value)}
                    >
                      <option value="">Seleccione un rol...</option>
                      {roles.map((r) => (
                        <option key={r.id} value={r.name}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => void handleAssignRole()}
                    disabled={assignUserId === '' || !assignRoleName}
                  >
                    Asignar rol al usuario
                  </button>
                </div>
              </div>
            </div>

            {/* Asignar permiso a rol */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Asignar permiso a un rol</h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">Asigna un permiso específico a un rol del sistema</p>
              </div>
              <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label htmlFor="assignPermRoleId" className="block text-sm font-medium text-gray-700 mb-1">
                      Rol destino
                    </label>
                    <select
                      id="assignPermRoleId"
                      className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                      value={assignPermRoleId}
                      onChange={(e) => setAssignPermRoleId(e.target.value === '' ? '' : Number(e.target.value))}
                    >
                      <option value="">Seleccione un rol...</option>
                      {roles.map((r) => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="assignPermissionName" className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre del permiso
                    </label>
                    <input
                      id="assignPermissionName"
                      type="text"
                      className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                      placeholder="Ejemplo: posts.publish"
                      value={assignPermissionName}
                      onChange={(e) => setAssignPermissionName(e.target.value)}
                    />
                  </div>
                  <button
                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => void handleAssignPermission()}
                    disabled={assignPermRoleId === '' || !assignPermissionName}
                  >
                    Asignar permiso al rol
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  * Si el permiso no existe en el sistema, primero debes crearlo usando el botón "Nuevo Permiso".
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modales */}
        {showRoleModal && (
          <RoleModal
            onClose={() => setShowRoleModal(false)}
            onSubmit={handleCreateRole}
          />
        )}
        {showPermissionModal && (
          <PermissionModal
            onClose={() => setShowPermissionModal(false)}
            onSubmit={handleCreatePermission}
          />
        )}
      </div>
    </div>
  );
}