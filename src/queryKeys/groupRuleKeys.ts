import groupKeys from "./groupKeys";

const groupRuleKeys = {
  all: (groupId: string) => [...groupKeys.detail(groupId), "rules"] as const,
};

export default groupRuleKeys;
