import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * FR-05: "The system shall display a role-based dashboard based on
 * the logged-in user's role."
 * This is the single entry point ("/dashboard") that routes each
 * user to the dashboard matching their active role.
 */
export default function DashboardRouter() {
  const { activeRole } = useAuth();

  if (activeRole === 'PROPERTY_MANAGER') {
    return <Navigate to="/manager/dashboard" replace />;
  }
  return <Navigate to="/client/dashboard" replace />;
}
