import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "services/authService";
import siteMap from "./siteMap";

export default function GuestOnly() {
  return isAuthenticated() ? <Navigate to={siteMap.public.home} replace /> : <Outlet />;
}
