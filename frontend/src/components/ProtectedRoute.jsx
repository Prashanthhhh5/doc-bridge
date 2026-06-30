import { Navigate, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useUser();
  const location = useLocation();

  if (loading) return <div className="loader" />;
  if (!currentUser) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
};

export default ProtectedRoute;
