import { ReactNode, useCallback, useMemo } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import gatheringService from "services/gatheringService";
import { useConfirmAction } from "components/Shared/ConfirmAction";
import { EventDetailsContext } from "./EventDetailsContext";

export function EventDetailsProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const groupId = searchParams.get("groupId");
  const queryClient = useQueryClient();
  const confirmation = useConfirmAction();

  // --- queries (useQuery / useMutation) ---
  const gathering = useQuery({
    queryKey: ["GATHERINGS_DETAIL", groupId, "gatherings", id],
    queryFn: () => gatheringService.retrieve(groupId!, id!),
    enabled: !!id && !!groupId,
  });

  const participants = useQuery({
    queryKey: ["group", groupId, "gatherings", id, "participants"],
    queryFn: () => gatheringService.participants(groupId!, id!),
    enabled: !!id && !!groupId,
  });

  const invalidateParticipation = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["group", groupId, "gatherings", id, "participants"] });
    queryClient.invalidateQueries({ queryKey: ["GATHERINGS_DETAIL", groupId, "gatherings", id] });
  }, [queryClient, groupId, id]);

  const join = useMutation({
    mutationFn: () => gatheringService.join(groupId!, id!),
    onSuccess: invalidateParticipation,
  });

  const leave = useMutation({
    mutationFn: () => gatheringService.leave(groupId!, id!),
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
      stored: { groupId, id },
    }),
    [gathering, participants, join, leave, handleJoin, handleLeave, groupId, id]
  );

  return <EventDetailsContext.Provider value={value}>{children}</EventDetailsContext.Provider>;
}
