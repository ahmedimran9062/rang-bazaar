import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function GuestRoute() {
  const { user, role } = useAuth();
  if (!user) return <Outlet />;
  return <Navigate to={role === "admin" || role === "vendor" ? "/dashboard" : "/"} replace />;
}
