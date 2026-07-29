import { createContext, useContext, useMemo, ReactNode } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import gatheringService, { CoreGathering } from "services/gatheringService";

interface EventDetailsContextValue {
  queries: {
    gathering: UseQueryResult<CoreGathering>;
  };
}

const EventDetailsContext = createContext<EventDetailsContextValue | null>(null);

export function EventDetailsProvider({ children }: { children: ReactNode }) {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const groupId = searchParams.get("groupId");

  const gathering = useQuery({
    queryKey: ["GATHERINGS_DETAIL", groupId, "gatherings", id],
    queryFn: () => gatheringService.retrieve(groupId!, id!),
    enabled: !!id && !!groupId,
  });

  const value = useMemo(() => ({ queries: { gathering } }), [gathering]);

  return <EventDetailsContext.Provider value={value}>{children}</EventDetailsContext.Provider>;
}

export function useEventDetails() {
  const ctx = useContext(EventDetailsContext);
  if (!ctx) {
    throw new Error("useEventDetails deve ser usado dentro de <EventDetailsProvider>");
  }
  return ctx;
}
