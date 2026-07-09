import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Guards authenticated routes and enforces role access.
 * FR-05: dashboard components vary by role — this is the gate that
 * decides which dashboard a user is allowed to land on.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, activeRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requiredRole && activeRole !== requiredRole) {
    const fallback = activeRole === 'PROPERTY_MANAGER' ? '/manager/dashboard' : '/dashboard';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
