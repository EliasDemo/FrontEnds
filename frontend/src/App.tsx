import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './features/auth/pages/LoginPage';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import ProtectedRoute from './routes/ProtectedRoute';
import AppLayout from './components/layout/AppLayout';
import RegistroEstudiantePage from './features/registration/estudiante/pages/RegistroEstudiantePage'; // 👈
import RolesPermissionsPage from './features/rbac/pages/RolesPermissionsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="registro" element={<RegistroEstudiantePage />} /> {/* 👈 nueva pestaña */}
          <Route path="roles-permissions" element={<RolesPermissionsPage />} /> {/* 👈 NUEVA */}
        
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
