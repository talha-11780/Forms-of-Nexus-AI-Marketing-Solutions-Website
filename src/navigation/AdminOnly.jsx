import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminOnly({ children }) {
  const { isLoggedIn, userAccess } = useAuth();

  return isLoggedIn && userAccess === "admin"
    ? children
    : <Navigate to="/admin/login" replace />;
}

export default AdminOnly;
