import groupKeys from "./groupKeys";

const groupMemberKeys = {
  all: (groupId: string) => [...groupKeys.detail(groupId), "members"] as const,
};

export default groupMemberKeys;
