import * as yup from "yup";
import { useFormContext } from "react-hook-form";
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

export const createCancellationStepSchema = (t: TFunction) =>
  yup.object({
    cancelUntilDate: yup.string(),
    cancelUntilTime: yup
      .string()
      .test("not-past", t("gatheringWizard.validation.cancelUntilPast"), function (val) {
        return !isPastDateTime(this.parent.cancelUntilDate, val);
      }),
  });

export const cancellationStepFields = ["cancelUntilDate", "cancelUntilTime"] as const;

export default function CancellationStep() {
  const { control } = useFormContext<FormData>();
  const { t } = useTranslation();
  const { goTo, editable } = useWizardStep();

  return (
    <>
      <Box sx={{ mb: 4, opacity: editable ? 1 : 0.6, pointerEvents: editable ? "auto" : "none" }}>
        <Box sx={{ mb: 1.5 }}>
          <Copy text={t("gatheringWizard.cancellation.cancelUntilLabel")} color={colors.textSecondary} size="xs" />
        </Box>
        <Flex gap={1.5}>
          <TextField name="cancelUntilDate" control={control} label={t("gatheringWizard.cancellation.dateLabel")} type="date" fullWidth InputLabelProps={{ shrink: true }} />
          <TextField name="cancelUntilTime" control={control} label={t("gatheringWizard.cancellation.timeLabel")} type="time" fullWidth InputLabelProps={{ shrink: true }} />
        </Flex>
      </Box>

      <StepFooter onBack={() => goTo("payment")} onNext={() => goTo("review", cancellationStepFields)} />
    </>
  );
}
