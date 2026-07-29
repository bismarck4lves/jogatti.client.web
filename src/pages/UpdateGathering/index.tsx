import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import GatheringWizard from "components/GatheringWizard";
import { mapGatheringToFormData } from "components/GatheringWizard/mapGatheringToFormData";
import type { FormData } from "components/GatheringWizard/steps";
import gatheringService from "services/gatheringService";
import { combineDateTimeToIso } from "utils/date";

export default function UpdateGathering() {
  const { id: groupId, gatheringId } = useParams<{ id: string; gatheringId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: gathering } = useQuery({
    queryKey: ["GATHERING_DETAIL", groupId, gatheringId],
    queryFn: () => gatheringService.retrieve(groupId!, gatheringId!),
    enabled: !!groupId && !!gatheringId,
  });

  const isPastGathering = !!gathering && new Date(gathering.scheduled_at) < new Date();

  function parseDateToForm(date, time) {
    return new Date(`${date}T${time}`).toISOString()
  }
  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormData) => {
      const durationMinutes = data.durationUnit === "hours" ? data.duration * 60 : data.duration;

      return gatheringService.update(groupId!, gatheringId!, {
        scheduled_at: parseDateToForm(data.date, data.time),
        duration_minutes: durationMinutes,
        location: data.location,
        court: data.court,
        max_players: data.maxPlayers,
        min_players: data.minPlayers,
        has_waitlist: data.hasWaitlist ?? false,
        pay_after_confirmation: data.payAfterConfirmation ?? false,
        payment_methods: data.paymentMethods.join(","),
        price_per_hour: data.pricePerHour.toFixed(2),
        cancel_until: combineDateTimeToIso(data.cancelUntilDate, data.cancelUntilTime),
        pay_until: combineDateTimeToIso(data.payUntilDate, data.payUntilTime),
        is_deleted: false,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["group", groupId, "gatherings"] });
      queryClient.invalidateQueries({ queryKey: ["GATHERING_DETAIL", groupId, gatheringId] });
      navigate(-1);
    },
    onError: (error) => console.error("Failed to update gathering:", error),
  });

  return (
    <ProtectedContainer>
      <PageToolbar title={t("groupDetail.editGathering")} back={() => navigate(-1)} />

      <GatheringWizard
        defaultValues={gathering ? mapGatheringToFormData(gathering) : undefined}
        onSubmit={(data) => mutate(data)}
        isPending={isPending}
        submitLabel="Salvar alterações"
        editable={!isPastGathering}
        warningMessage={isPastGathering ? "Não é possível editar eventos já realizados" : undefined}
      />
    </ProtectedContainer>
  );
}
