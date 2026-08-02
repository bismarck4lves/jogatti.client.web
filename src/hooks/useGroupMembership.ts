import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import groupService from "services/groupService";
import groupKeys from "queryKeys/groupKeys";

export function useGroupMembership(groupId?: string) {
  const { groupId: groupIdParam } = useParams<{ groupId?: string }>();
  const resolvedId = groupId ?? groupIdParam;

  const { data, isLoading } = useQuery({
    queryKey: groupKeys.memberCheck(resolvedId!),
    queryFn: () => groupService.memberCheck(resolvedId!),
    enabled: !!resolvedId,
  });

  return { isMember: data?.is_member ?? false, isAdmin: data?.is_admin ?? false, isLoading };
}
