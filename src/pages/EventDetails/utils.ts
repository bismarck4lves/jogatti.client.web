import { CoreGathering, GatheringParticipant } from "services/gatheringService";

export function getConfirmedCount(participants: GatheringParticipant[]): number {
  return participants.filter((participant) => !participant.is_deleted && participant.is_primary).length;
}

export function getOpenSpots(maxPlayers: number | undefined, confirmedCount: number): number {
  return Math.max(0, (maxPlayers ?? 0) - confirmedCount);
}

export function getSplitAmount(gathering: CoreGathering, confirmedCount: number): number {
  const hours = gathering.duration_minutes / 60;
  const total = hours * Number(gathering.price_per_hour);
  const minRequired = gathering.min_players ?? 1;
  const divisor = confirmedCount < minRequired ? minRequired : confirmedCount;
  return total / Math.max(divisor, 1);
}
