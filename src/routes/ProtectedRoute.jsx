import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../customhooks/useAuth';
import useRouting from '../customhooks/useRouting';

const ProtectedRoute = ({ requiredRole, children }) => {
  const { isAuthenticated, user } = useAuth();
  const { location } = useRouting();

  if (!isAuthenticated) {
    return <Navigate to="/dang-nhap" state={{ from: location }} replace />;
  }

  if (requiredRole) {
    const userRole = String(user?.role || '').toUpperCase();
    if (userRole !== requiredRole.toUpperCase()) {
      return <Navigate to="/403" replace />;
    }
  }

  return children || <Outlet />;
};

export default ProtectedRoute;
