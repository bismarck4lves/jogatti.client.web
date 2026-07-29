import groupKeys from "./groupKeys";

const joinRequestKeys = {
  all: (groupId: string) => [...groupKeys.detail(groupId), "join-requests"] as const,
  me: (groupId: string) => [...joinRequestKeys.all(groupId), "me"] as const,
};

export default joinRequestKeys;
