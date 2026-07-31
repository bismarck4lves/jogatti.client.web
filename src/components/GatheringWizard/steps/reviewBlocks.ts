import type { TFunction } from "i18next";
import { formatBRL } from "utils/currency";
import { combineDateTimeToIso, formatFriendlyDateTime } from "utils/date";
import type { FormData, StepId } from "./index";

export interface ReviewRow {
  labelKey: string;
  value: string;
}

export interface ReviewBlock {
  stepId: StepId;
  titleKey: string;
  rows: ReviewRow[];
}

export function buildReviewBlocks(data: FormData, t: TFunction): ReviewBlock[] {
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

  return [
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
}
