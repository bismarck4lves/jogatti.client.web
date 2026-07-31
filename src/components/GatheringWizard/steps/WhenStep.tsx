import * as yup from "yup";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Box } from "@mui/material";
import TextField from "components/Shared/TextField";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { isPastDateTime } from "utils/date";
import type { FormData } from "./index";
import { useWizardStep } from "../WizardStepContext";
import StepFooter from "./StepFooter";

export type DurationUnit = "hours" | "minutes";

export const createWhenStepSchema = (t: TFunction) =>
  yup.object({
    date: yup.string().required(t("gatheringWizard.validation.dateRequired")),
    time: yup
      .string()
      .required(t("gatheringWizard.validation.timeRequired"))
      .test("not-past", t("gatheringWizard.validation.dateTimePast"), function (val) {
        return !isPastDateTime(this.parent.date, val);
      }),
    duration: yup
      .number()
      .typeError(t("gatheringWizard.validation.requiredNumber"))
      .min(1)
      .required(t("gatheringWizard.validation.durationRequired")),
    durationUnit: yup.string<DurationUnit>().required(),
  });

export const whenStepFields = ["date", "time", "duration", "durationUnit"] as const;

export default function WhenStep() {
  const { control } = useFormContext<FormData>();
  const { t } = useTranslation();
  const { goTo, editable } = useWizardStep();

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4, opacity: editable ? 1 : 0.6, pointerEvents: editable ? "auto" : "none" }}>
        <Flex gap={1.5}>
          <TextField name="date" control={control} label={t("gatheringWizard.when.dateLabel")} type="date" fullWidth InputLabelProps={{ shrink: true }} />
          <TextField name="time" control={control} label={t("gatheringWizard.when.timeLabel")} type="time" fullWidth InputLabelProps={{ shrink: true }} />
        </Flex>

        <Box>
          <Box sx={{ mb: 1.5 }}>
            <Copy text={t("gatheringWizard.when.durationLabel")} color={colors.textSecondary} size="xs" />
          </Box>
          <Flex gap={1.5} align="flex-start">
            <TextField name="duration" control={control} label={t("gatheringWizard.when.quantityLabel")} fullWidth/>
            <Controller
              name="durationUnit"
              control={control}
              render={({ field }) => (
                <Flex gap={1} mt={1}>
                  {(["hours", "minutes"] as DurationUnit[]).map((unit) => {
                    const active = field.value === unit;
                    const label = unit === "hours" ? t("gatheringWizard.when.hours") : t("gatheringWizard.when.minutes");
                    return (
                      <Box
                        key={unit}
                        onClick={() => field.onChange(unit)}
                        sx={{
                          px: 1.5,
                          py: 1.2,
                          borderRadius: "10px",
                          border: `1.5px solid ${active ? colors.accent : colors.textMuted}`,
                          backgroundColor: active ? colors.accentBg : "transparent",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          transition: "all 0.15s",
                        }}
                      >
                        <Copy text={label} color={active ? colors.accent : colors.textMuted} size="xs" weight={active ? 600 : 400} />
                      </Box>
                    );
                  })}
                </Flex>
              )}
            />
          </Flex>
        </Box>
      </Box>

      <StepFooter onNext={() => goTo("where", whenStepFields)} />
    </>
  );
}
