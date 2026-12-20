import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Logged-out visitors go to the login page and come back here afterwards.
// roles: only these roles may enter; everyone else is sent to the place that fits their role.
export default function ProtectedRoute({ roles }) {
  const { user, role } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && !roles.includes(role)) {
    const isStaff = role === "admin" || role === "vendor";
    return <Navigate to={isStaff ? "/dashboard" : "/"} replace />;
  }

  return <Outlet />;
}
