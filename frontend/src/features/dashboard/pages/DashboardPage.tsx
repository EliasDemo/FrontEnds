import { useState } from 'react';

// Componentes de iconos (puedes reemplazar con una librería de iconos)
const UsersIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const AcademicIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const CoordinatorIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const StatsIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const ActivityIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Datos de ejemplo para las métricas
  const metrics = [
    { title: 'Total de Usuarios', value: '2,458', change: '+3%', icon: <UsersIcon />, color: 'bg-blue-500' },
    { title: 'Facultades', value: '12', change: '+2', icon: <AcademicIcon />, color: 'bg-green-500' },
    { title: 'Sedes', value: '8', change: '+1', icon: <LocationIcon />, color: 'bg-purple-500' },
    { title: 'Coordinadores', value: '24', change: '+4%', icon: <CoordinatorIcon />, color: 'bg-orange-500' },
  ];

  // Datos de ejemplo para las actividades recientes
  const recentActivities = [
    { user: 'María López', action: 'registró nuevo estudiante', time: 'Hace 5 min' },
    { user: 'Carlos Ruiz', action: 'actualizó información de facultad', time: 'Hace 12 min' },
    { user: 'Ana Mendoza', action: 'asignó nuevo coordinador', time: 'Hace 30 min' },
    { user: 'Pedro Vargas', action: 'creó nueva sede', time: 'Hace 1 hora' },
    { user: 'Luisa Torres', action: 'generó reporte de usuarios', time: 'Hace 2 horas' },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Panel de Administración</h2>
        <p className="text-gray-600">Gestiona usuarios, facultades, sedes y coordinadores</p>
      </div>

      {/* Filtros y búsqueda */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="flex space-x-2">
          <button
            className={`px-4 py-2 rounded-lg ${activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setActiveTab('overview')}
          >
            Resumen
          </button>
          <button
            className={`px-4 py-2 rounded-lg ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setActiveTab('users')}
          >
            Usuarios
          </button>
          <button
            className={`px-4 py-2 rounded-lg ${activeTab === 'faculties' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setActiveTab('faculties')}
          >
            Facultades
          </button>
        </div>
        
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar..."
            className="pl-10 pr-4 py-2 w-full md:w-64 border rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
          />
          <svg className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{metric.value}</h3>
                <span className="text-xs font-medium text-green-500 bg-green-100 px-2 py-1 rounded-full mt-2 inline-block">
                  {metric.change}
                </span>
              </div>
              <div className={`p-3 rounded-full ${metric.color} text-white`}>
                {metric.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gráficos y contenido principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Gráfico principal */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Registros mensuales</h3>
            <select className="text-sm border rounded-lg px-3 py-1">
              <option>Últimos 30 días</option>
              <option>Últimos 90 días</option>
              <option>Este año</option>
            </select>
          </div>
          
          {/* Espacio para gráfico (simulado) */}
          <div className="h-80 bg-gradient-to-b from-indigo-50 to-blue-50 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <StatsIcon className="w-12 h-12 mx-auto mb-2" />
              <p>Visualización de gráfico</p>
              <p className="text-sm">(Aquí iría un gráfico de registros)</p>
            </div>
          </div>
        </div>

        {/* Actividad reciente */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Actividad Reciente</h3>
            <ActivityIcon className="w-5 h-5 text-gray-500" />
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-800">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 text-center text-indigo-600 hover:text-indigo-800 text-sm font-medium">
            Ver toda la actividad
          </button>
        </div>
      </div>

      {/* Tabla de usuarios (ejemplo) */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Usuarios Recientes</h3>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
            Ver todos
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b">
                <th className="pb-3">Usuario</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Rol</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-medium mr-3">
                      ML
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">María López</p>
                      <p className="text-sm text-gray-500">Coordinadora</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">maria.lopez@ejemplo.edu</td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Coordinador</span>
                </td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Activo</span>
                </td>
                <td className="py-4">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium mr-3">
                    Editar
                  </button>
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                    Eliminar
                  </button>
                </td>
              </tr>
              <tr>
                <td className="py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-medium mr-3">
                      CR
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Carlos Ruiz</p>
                      <p className="text-sm text-gray-500">Administrador</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">carlos.ruiz@ejemplo.edu</td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Admin</span>
                </td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Activo</span>
                </td>
                <td className="py-4">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium mr-3">
                    Editar
                  </button>
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                    Eliminar
                  </button>
                </td>
              </tr>
              <tr>
                <td className="py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-medium mr-3">
                      AM
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Ana Mendoza</p>
                      <p className="text-sm text-gray-500">Decana</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">ana.mendoza@ejemplo.edu</td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Decano</span>
                </td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Activo</span>
                </td>
                <td className="py-4">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium mr-3">
                    Editar
                  </button>
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                    Eliminar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;