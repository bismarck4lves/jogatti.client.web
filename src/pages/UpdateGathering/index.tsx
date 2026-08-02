import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import GatheringWizard from "components/GatheringWizard";
import { mapGatheringToFormData } from "components/GatheringWizard/mapGatheringToFormData";
import type { FormData } from "components/GatheringWizard/steps";
import gatheringService, { GatheringLocation } from "services/gatheringService";
import gatheringKeys from "queryKeys/gatheringKeys";
import { combineDateTimeToIso } from "utils/date";

export default function UpdateGathering() {
  const { groupId, gatheringId } = useParams<{ groupId: string; gatheringId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isShowingResult, setIsShowingResult] = useState(false);

  const { data: gathering } = useQuery({
    queryKey: gatheringKeys.detail(groupId!, gatheringId!),
    queryFn: () => gatheringService.retrieve(groupId!, gatheringId!),
    enabled: !!groupId && !!gatheringId,
  });

  const isPastGathering = !!gathering && new Date(gathering.scheduled_at) < new Date();

  function parseDateToForm(date, time) {
    return new Date(`${date}T${time}`).toISOString()
  }
  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) => {
      const durationMinutes = data.durationUnit === "hours" ? data.duration * 60 : data.duration;

      return gatheringService.update(groupId!, gatheringId!, {
        scheduled_at: parseDateToForm(data.date, data.time),
        duration_minutes: durationMinutes,
        location: data.location as GatheringLocation,
        court: data.court,
        max_players: data.maxPlayers,
        min_players: data.minPlayers,
        has_waitlist: data.hasWaitlist ?? false,
        pay_after_confirmation: data.payAfterConfirmation ?? false,
        pix_key: data.pixKey,
        pix_key_type: data.pixKeyType,
        price_per_hour: data.pricePerHour.toFixed(2),
        cancel_until: combineDateTimeToIso(data.cancelUntilDate, data.cancelUntilTime),
        pay_until: combineDateTimeToIso(data.payUntilDate, data.payUntilTime),
        is_deleted: false,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: gatheringKeys.all(groupId!) });
    },
    onError: (error) => console.error("Failed to update gathering:", error),
  });

  return (
    <ProtectedContainer>
      {!isShowingResult && <PageToolbar title={t("groupDetail.editGathering")} back={() => navigate(-1)} />}

      <GatheringWizard
        defaultValues={gathering ? mapGatheringToFormData(gathering) : undefined}
        onSubmit={async (data) => {
          await mutateAsync(data);
        }}
        onFinish={() => navigate(-1)}
        submitLabel={t("gatheringWizard.saveChanges")}
        loadingMessage={t("gatheringWizard.result.loadingEdit")}
        successMessage={t("gatheringWizard.result.successEdit")}
        editable={!isPastGathering}
        warningMessage={isPastGathering ? t("gatheringWizard.pastGatheringWarning") : undefined}
        onResultVisibleChange={setIsShowingResult}
      />
    </ProtectedContainer>
  );
}
