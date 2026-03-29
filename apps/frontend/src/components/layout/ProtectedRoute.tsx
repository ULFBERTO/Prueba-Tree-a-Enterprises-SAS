import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types';

interface ProtectedRouteProps {
  /** Si se especifica, solo permite acceso a ese rol */
  requiredRole?: UserRole;
  children?: React.ReactNode;
}

/**
 * Ruta protegida.
 * - Si no hay sesión → redirige a /login
 * - Si se especifica requiredRole y el usuario no lo tiene → redirige a /dashboard
 */
export const ProtectedRoute = ({ requiredRole, children }: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
