import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Box, IconButton } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import ToolBox from "components/ui/ToolBox";
import { EditIcon } from "components/ui/icons";
import { colors } from "theme";
import { formatBRL } from "utils/currency";
import { combineDateTimeToIso, formatFriendlyDateTime } from "utils/date";
import { useWizardStep } from "../WizardStepContext";
import type { FormData, StepId } from "./index";
import StepFooter from "./StepFooter";

interface ReviewRow {
  labelKey: string;
  value: string;
}

interface ReviewBlock {
  stepId: StepId;
  titleKey: string;
  rows: ReviewRow[];
}

export default function ReviewStep() {
  const { getValues } = useFormContext<FormData>();
  const { goTo, submit, submitLabel } = useWizardStep();
  const { t } = useTranslation();
  const data = getValues();

  const yesNo = (value?: boolean) => (value ? t("gatheringWizard.review.yes") : t("gatheringWizard.review.no"));
  const dateTimeLabel = (date?: string, time?: string) => {
    const iso = combineDateTimeToIso(date, time);
    return iso ? formatFriendlyDateTime(iso) : "—";
  };

  // More players sharing the bill means a lower per-person cost, so the value
  // at maxPlayers is the low end of the range and minPlayers is the high end.
  const totalHours = data.durationUnit === "minutes" ? Number(data.duration || 0) / 60 : Number(data.duration || 0);
  const totalValue = Number(data.pricePerHour || 0) * totalHours;
  const perAtMaxPlayers = totalValue > 0 && data.maxPlayers ? totalValue / data.maxPlayers : undefined;
  const perAtMinPlayers = totalValue > 0 && data.minPlayers ? totalValue / data.minPlayers : undefined;
  const perParticipantValue =
    perAtMaxPlayers === undefined && perAtMinPlayers === undefined
      ? "—"
      : perAtMaxPlayers !== undefined && perAtMinPlayers !== undefined && Math.abs(perAtMaxPlayers - perAtMinPlayers) >= 0.005
      ? t("gatheringWizard.payment.rangeLabel", { low: formatBRL(perAtMaxPlayers), high: formatBRL(perAtMinPlayers) })
      : formatBRL((perAtMaxPlayers ?? perAtMinPlayers) as number);

  const blocks: ReviewBlock[] = [
    {
      stepId: "when",
      titleKey: "gatheringWizard.when.title",
      rows: [
        { labelKey: "gatheringWizard.when.dateLabel", value: dateTimeLabel(data.date, data.time) },
        {
          labelKey: "gatheringWizard.when.durationLabel",
          value: `${data.duration} ${t(
            data.durationUnit === "hours" ? "gatheringWizard.when.hours" : "gatheringWizard.when.minutes"
          )}`,
        },
      ],
    },
    {
      stepId: "where",
      titleKey: "gatheringWizard.where.title",
      rows: [
        { labelKey: "gatheringWizard.where.nameLabel", value: data.location?.name || "—" },
        { labelKey: "gatheringWizard.where.addressLabel", value: data.location?.address || "—" },
        { labelKey: "gatheringWizard.where.courtLabel", value: data.court || "—" },
      ],
    },
    {
      stepId: "slots",
      titleKey: "gatheringWizard.slots.title",
      rows: [
        { labelKey: "gatheringWizard.slots.maxLabel", value: data.maxPlayers?.toString() || "—" },
        { labelKey: "gatheringWizard.slots.minLabel", value: data.minPlayers?.toString() || "—" },
        { labelKey: "gatheringWizard.slots.waitlistLabel", value: yesNo(data.hasWaitlist) },
      ],
    },
    {
      stepId: "payment",
      titleKey: "gatheringWizard.payment.title",
      rows: [
        { labelKey: "gatheringWizard.payment.pixKeyLabel", value: data.pixKey || "—" },
        {
          labelKey: "gatheringWizard.payment.pixKeyTypeLabel",
          value: data.pixKeyType
            ? t(`gatheringWizard.payment.pixKeyTypes.${data.pixKeyType.toLowerCase()}`)
            : "—",
        },
        { labelKey: "gatheringWizard.payment.priceLabel", value: formatBRL(Number(data.pricePerHour || 0)) },
        { labelKey: "gatheringWizard.payment.perParticipant", value: perParticipantValue },
        { labelKey: "gatheringWizard.payment.payAfterConfirmationLabel", value: yesNo(data.payAfterConfirmation) },
        { labelKey: "gatheringWizard.payment.payUntilLabel", value: dateTimeLabel(data.payUntilDate, data.payUntilTime) },
      ],
    },
    {
      stepId: "cancellation",
      titleKey: "gatheringWizard.cancellation.title",
      rows: [
        {
          labelKey: "gatheringWizard.cancellation.cancelUntilLabel",
          value: dateTimeLabel(data.cancelUntilDate, data.cancelUntilTime),
        },
      ],
    },
  ];

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4 }}>
        {blocks.map((block) => (
          <ToolBox key={block.stepId}>
            <Flex justify="space-between" align="center" px={2} py={1.5}>
              <Copy text={t(block.titleKey)} color={colors.textPrimary} size="normal" weight={600} />
              <IconButton
                onClick={() => goTo(block.stepId)}
                size="small"
                aria-label={t("gatheringWizard.review.edit")}
                sx={{
                  backgroundColor: colors.bgPage,
                  borderRadius: "100%",
                  width: 32,
                  height: 32,
                  "&:hover": { backgroundColor: colors.bgPage },
                }}
              >
                <EditIcon sx={{ color: colors.textSecondary, fontSize: "16px" }} />
              </IconButton>
            </Flex>
            <Box sx={{ height: "1px", backgroundColor: colors.bgPage }} />
            <Box sx={{ px: 2, py: 1.5 }}>
              <Flex direction="column" gap={0.8}>
                {block.rows.map((row) => (
                  <Flex key={row.labelKey} justify="space-between">
                    <Copy text={t(row.labelKey)} color={colors.textMuted} size="xs" />
                    <Copy text={row.value} color={colors.textPrimary} size="xs" weight={600} />
                  </Flex>
                ))}
              </Flex>
            </Box>
          </ToolBox>
        ))}
      </Box>

      <StepFooter
        onBack={() => goTo("cancellation")}
        onNext={submit}
        nextLabel={submitLabel ?? t("gatheringWizard.createEvent")}
      />
    </>
  );
}
