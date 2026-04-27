import { useAuthStore } from "~/features/auth/store";
import type { Role } from "../types";
import { Navigate, Outlet, useLocation } from "react-router";

interface PrivateRouteProps {
  allowedRoles?: Role[];
}

export const PrivateRoute = ({ allowedRoles }: PrivateRouteProps) => {
  const { token, user } = useAuthStore();
  const location = useLocation();

  if (!token) 
    return <Navigate to="/login" state={{ from: location}} replace/>;

  if (allowedRoles && user && !allowedRoles.includes(user.role))
    return <Navigate to="/" replace/>;

  return <Outlet />;
}