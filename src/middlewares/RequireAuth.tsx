import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "services/authService";
import siteMap from "./siteMap";

export default function RequireAuth() {
  return isAuthenticated() ? <Outlet /> : <Navigate to={siteMap.public.signIn} replace />;
}
