import { Group, GroupByCode } from "interfaces/group";
import api from "./api";

export interface GroupMemberCheck {
  is_member: boolean;
  is_admin: boolean;
}

const groupService = {
  list: (): Promise<Group[]> =>
    api.get<Group[]>("clients/gathering-groups/").then((res) => res.data),
  retrieveByCode: (code: string): Promise<GroupByCode> =>
    api.get<GroupByCode>(`clients/gathering-groups/by-code/${code}/`).then((res) => res.data),
  create: (payload: { name: string; picture?: string }): Promise<Group> =>
    api.post<Group>("clients/gathering-groups/", payload).then((res) => res.data),
  retrieve: (id: string): Promise<Group> =>
    api.get<Group>(`clients/gathering-groups/${id}/`).then((res) => res.data),
  update: (id: string, payload: Partial<Pick<Group, "name" | "picture" | "is_public_group">>): Promise<Group> =>
    api.patch<Group>(`clients/gathering-groups/${id}/`, payload).then((res) => res.data),
  delete: (id: string): Promise<void> =>
    api.delete(`clients/gathering-groups/${id}/`).then(() => undefined),
  memberCheck: (id: string): Promise<GroupMemberCheck> =>
    api
      .get<GroupMemberCheck>(`clients/gathering-groups/${id}/member-check/`)
      .then((res) => res.data),
};

export default groupService;
