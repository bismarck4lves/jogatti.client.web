import { Navigate, Outlet } from "react-router-dom";
import { useGroupMembership } from "hooks/useGroupMembership";
import siteMap from "routes/siteMap";

export default function RequireGroupMember() {
  const { isMember, isLoading } = useGroupMembership();

  if (isLoading) return null;

  return isMember ? <Outlet /> : <Navigate to={siteMap.protected.home} replace />;
}
