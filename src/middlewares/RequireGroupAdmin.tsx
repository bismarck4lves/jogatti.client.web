import { Navigate, Outlet, useParams } from "react-router-dom";
import { useGroupMembership } from "hooks/useGroupMembership";
import siteMap from "routes/siteMap";

export default function RequireGroupAdmin() {
  const { groupId } = useParams<{ groupId: string }>();
  const { isAdmin, isLoading } = useGroupMembership();

  if (isLoading) return null;

  return isAdmin ? <Outlet /> : <Navigate to={siteMap.protected.groupDetail.replace(":groupId", groupId!)} replace />;
}
