import { GroupMember } from "interfaces/group";
import api from "./api";

const groupMemberService = {
  list: (groupId: string): Promise<GroupMember[]> =>
    api.get<GroupMember[]>(`clients/gathering-groups/${groupId}/members/`).then((res) => res.data),
  leave: (groupId: string): Promise<void> =>
    api.delete(`clients/gathering-groups/${groupId}/members/leave/`).then(() => undefined),
};

export default groupMemberService;
