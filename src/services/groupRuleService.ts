import { GroupRule } from "interfaces/group";
import api from "./api";

const groupRuleService = {
  list: (groupId: string): Promise<GroupRule[]> =>
    api.get<GroupRule[]>(`clients/gathering-groups/${groupId}/rules/`).then((res) => res.data),
  create: (groupId: string, payload: { description: string }): Promise<GroupRule> =>
    api
      .post<GroupRule>(`clients/gathering-groups/${groupId}/rules/`, {
        ...payload,
        gathering_group: Number(groupId),
      })
      .then((res) => res.data),
  update: (groupId: string, ruleId: string, payload: { description: string }): Promise<GroupRule> =>
    api
      .patch<GroupRule>(`clients/gathering-groups/${groupId}/rules/${ruleId}/`, payload)
      .then((res) => res.data),
  delete: (groupId: string, ruleId: string): Promise<void> =>
    api.delete(`clients/gathering-groups/${groupId}/rules/${ruleId}/`),
};

export default groupRuleService;
