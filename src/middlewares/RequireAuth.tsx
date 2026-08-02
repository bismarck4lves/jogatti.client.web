import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthenticated } from "services/authService";
import siteMap from "routes/siteMap";

export default function RequireAuth() {
  const location = useLocation();

  if (isAuthenticated()) return <Outlet />;

  const next = encodeURIComponent(`${location.pathname}${location.search}`);
  return <Navigate to={`${siteMap.public.signIn}?next=${next}`} replace />;
}
