import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "services/authService";
import siteMap from "routes/siteMap";

export default function GuestOnly() {
  return isAuthenticated() ? <Navigate to={siteMap.protected.home} replace /> : <Outlet />;
}
