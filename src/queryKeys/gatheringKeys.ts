import groupKeys from "./groupKeys";

const gatheringKeys = {
  all: (groupId: string) => [...groupKeys.detail(groupId), "gatherings"] as const,
  lists: (groupId: string) => [...gatheringKeys.all(groupId), "list"] as const,
  details: (groupId: string) => [...gatheringKeys.all(groupId), "detail"] as const,
  detail: (groupId: string, gatheringId: string) => [...gatheringKeys.details(groupId), gatheringId] as const,
  next: (groupId: string) => [...gatheringKeys.all(groupId), "next"] as const,
  last: (groupId: string) => [...gatheringKeys.all(groupId), "last"] as const,
  participants: (groupId: string, gatheringId: string) =>
    [...gatheringKeys.detail(groupId, gatheringId), "participants"] as const,
};

export default gatheringKeys;
