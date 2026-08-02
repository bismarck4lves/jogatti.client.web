import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Box, FormControlLabel, Switch } from "@mui/material";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import Copy from "components/ui/Copy";
import GatheringWizard from "components/GatheringWizard";
import { mapGatheringToFormData } from "components/GatheringWizard/mapGatheringToFormData";
import type { FormData } from "components/GatheringWizard/steps";
import gatheringService, { CoreGathering, GatheringLocation } from "services/gatheringService";
import gatheringKeys from "queryKeys/gatheringKeys";
import { colors } from "theme";
import { combineDateTimeToIso, toDateInputValue, toTimeInputValue } from "utils/date";
import type { PixKeyType } from "utils/pixKey";

// Same weekday and time of day as `original`, on the closest occurrence from `from` onward.
function getNextOccurrenceOfWeekday(original: Date, from: Date): Date {
  const result = new Date(from);
  result.setHours(original.getHours(), original.getMinutes(), 0, 0);
  const diff = (original.getDay() - result.getDay() + 7) % 7;
  result.setDate(result.getDate() + diff);
  return result;
}

// A new gathering inherits location/slots/payment setup from the last one, and
// projects its date to the next occurrence of the same weekday — cancel/pay
// deadlines keep the same offset they had from the original scheduled_at.
function getPrefillFromLastGathering(lastGathering: CoreGathering): Partial<FormData> {
  const { date, time, cancelUntilDate, cancelUntilTime, payUntilDate, payUntilTime, ...prefill } =
    mapGatheringToFormData(lastGathering);

  const originalScheduledAt = new Date(lastGathering.scheduled_at);
  const nextScheduledAt = getNextOccurrenceOfWeekday(originalScheduledAt, new Date());

  const nextCancelUntil = lastGathering.cancel_until
    ? new Date(nextScheduledAt.getTime() + new Date(lastGathering.cancel_until).getTime() - originalScheduledAt.getTime())
    : undefined;
  const nextPayUntil = lastGathering.pay_until
    ? new Date(nextScheduledAt.getTime() + new Date(lastGathering.pay_until).getTime() - originalScheduledAt.getTime())
    : undefined;

  return {
    ...prefill,
    date: toDateInputValue(nextScheduledAt.toISOString()),
    time: toTimeInputValue(nextScheduledAt.toISOString()),
    cancelUntilDate: nextCancelUntil ? toDateInputValue(nextCancelUntil.toISOString()) : undefined,
    cancelUntilTime: nextCancelUntil ? toTimeInputValue(nextCancelUntil.toISOString()) : undefined,
    payUntilDate: nextPayUntil ? toDateInputValue(nextPayUntil.toISOString()) : undefined,
    payUntilTime: nextPayUntil ? toTimeInputValue(nextPayUntil.toISOString()) : undefined,
  };
}

export default function NewGathering() {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [reuseLastGathering, setReuseLastGathering] = useState(false);
  const [isShowingResult, setIsShowingResult] = useState(false);

  const { data: lastGathering } = useQuery({
    queryKey: gatheringKeys.last(groupId!),
    queryFn: () => gatheringService.last(groupId!),
    enabled: !!groupId,
  });

  // The pix key always defaults to the last registered one, independent of the
  // "reuse last gathering" toggle below.
  const pixDefaults: Partial<FormData> | undefined = lastGathering
    ? { pixKey: lastGathering.pix_key, pixKeyType: lastGathering.pix_key_type as PixKeyType }
    : undefined;

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) => {
      const durationMinutes = data.durationUnit === "hours" ? data.duration * 60 : data.duration;
      return gatheringService.create(groupId!, {
        scheduled_at: new Date(`${data.date}T${data.time}`).toISOString(),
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
        gathering_group: Number(groupId),
        is_deleted: false,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: gatheringKeys.all(groupId!) });
    },
    onError: (error) => console.error("Failed to create gathering:", error),
  });

  return (
    <ProtectedContainer>
      {!isShowingResult && (
        <>
          <PageToolbar title={t("groupDetail.newGathering")} back={() => navigate(-1)} />

          {lastGathering && (
            <Box sx={{ mb: 2 }}>
              <FormControlLabel
                label={<Copy text={t("gatheringWizard.reuseLastGathering")} color={colors.textSecondary} size="normal" />}
                control={
                  <Switch
                    checked={reuseLastGathering}
                    onChange={(e) => setReuseLastGathering(e.target.checked)}
                  />
                }
              />
            </Box>
          )}
        </>
      )}

      <GatheringWizard
        defaultValues={reuseLastGathering && lastGathering ? getPrefillFromLastGathering(lastGathering) : pixDefaults}
        onSubmit={async (data) => {
          await mutateAsync(data);
        }}
        onFinish={() => navigate(-1)}
        onResultVisibleChange={setIsShowingResult}
      />
    </ProtectedContainer>
  );
}
