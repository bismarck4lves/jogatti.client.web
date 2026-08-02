import { ReactNode, useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import gatheringService from "services/gatheringService";
import gatheringKeys from "queryKeys/gatheringKeys";
import { useConfirmAction } from "components/Shared/ConfirmAction";
import { EventDetailsContext } from "./EventDetailsContext";

export function EventDetailsProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { gatheringId, groupId } = useParams<{ gatheringId: string; groupId: string }>();
  const queryClient = useQueryClient();
  const confirmation = useConfirmAction();

  // --- queries (useQuery / useMutation) ---
  const gathering = useQuery({
    queryKey: gatheringKeys.detail(groupId!, gatheringId!),
    queryFn: () => gatheringService.retrieve(groupId!, gatheringId!),
    enabled: !!gatheringId && !!groupId,
  });

  const participants = useQuery({
    queryKey: gatheringKeys.participants(groupId!, gatheringId!),
    queryFn: () => gatheringService.participants(groupId!, gatheringId!),
    enabled: !!gatheringId && !!groupId,
    refetchInterval: 30 * 1000, // list changes often as people join/leave, refresh faster than the app default
  });

  const invalidateParticipation = useCallback(() => {
    // detail is a prefix of participants, so this invalidates both
    queryClient.invalidateQueries({ queryKey: gatheringKeys.detail(groupId!, gatheringId!) });
  }, [queryClient, groupId, gatheringId]);

  const join = useMutation({
    mutationFn: () => gatheringService.join(groupId!, gatheringId!),
    onSuccess: invalidateParticipation,
  });

  const leave = useMutation({
    mutationFn: () => gatheringService.leave(groupId!, gatheringId!),
    onSuccess: invalidateParticipation,
  });

  // --- methods ---
  const handleJoin = useCallback(() => {
    if (!join.isPending) join.mutate();
  }, [join]);

  const handleLeave = useCallback(() => {
    confirmation
      .open({
        title: t("eventDetails.leaveConfirm.title"),
        message: t("eventDetails.leaveConfirm.message"),
        confirmButton: { label: t("eventDetails.leaveConfirm.confirm") },
        cancelButton: { label: t("eventDetails.leaveConfirm.cancel") },
      })
      .then((confirmed) => {
        if (confirmed) leave.mutate();
      });
  }, [confirmation, t, leave]);

  // --- montagem do value (memoizado) ---
  const value = useMemo(
    () => ({
      queries: { gathering, participants, join, leave },
      methods: { join: handleJoin, leave: handleLeave },
      stored: { groupId, gatheringId },
    }),
    [gathering, participants, join, leave, handleJoin, handleLeave, groupId, gatheringId]
  );

  return <EventDetailsContext.Provider value={value}>{children}</EventDetailsContext.Provider>;
}
