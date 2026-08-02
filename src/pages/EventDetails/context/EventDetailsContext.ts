import { createContext } from "react";
import type { UseQueryResult, UseMutationResult } from "@tanstack/react-query";
import type { CoreGathering, GatheringParticipant } from "services/gatheringService";

export interface EventDetailsContextValue {
  queries: {
    gathering: UseQueryResult<CoreGathering>;
    participants: UseQueryResult<GatheringParticipant[]>;
    join: UseMutationResult<GatheringParticipant, Error, void>;
    leave: UseMutationResult<void, Error, void>;
  };
  methods: {
    join: () => void;
    leave: () => void;
  };
  stored: {
    groupId: string | null;
    gatheringId: string | undefined;
  };
}

export const EventDetailsContext = createContext<EventDetailsContextValue | null>(null);
