import { GroupMember } from "interfaces/group";
import api from "./api";

const groupMemberService = {
  list: (groupId: string): Promise<GroupMember[]> =>
    api.get<GroupMember[]>(`clients/gathering-groups/${groupId}/members/`).then((res) => res.data),
};

export default groupMemberService;
