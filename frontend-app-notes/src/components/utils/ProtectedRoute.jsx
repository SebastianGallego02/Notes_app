import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


const ProtectedRoute = ({ redirectPath = '/login' }) => {
  const { token } = useAuth();
    console.log(token);
  if (!token) {
    return <Navigate to={redirectPath} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
