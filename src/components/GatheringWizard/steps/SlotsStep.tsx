import * as yup from "yup";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Box } from "@mui/material";
import TextField from "components/Shared/TextField";
import Toggle from "components/Shared/Toggle";
import Flex from "components/ui/Flex";
import type { FormData } from "./index";
import { useWizardStep } from "../WizardStepContext";
import StepFooter from "./StepFooter";

export const createSlotsStepSchema = (t: TFunction) =>
  yup.object({
    maxPlayers: yup
      .number()
      .transform((value, original) => (original === "" ? undefined : value))
      .typeError(t("gatheringWizard.validation.requiredNumber"))
      .min(2),
    minPlayers: yup
      .number()
      .transform((value, original) => (original === "" ? undefined : value))
      .typeError(t("gatheringWizard.validation.requiredNumber"))
      .min(2)
      .test("min-max", t("gatheringWizard.validation.minMaxPlayers"), function (val) {
        return !val || val <= (this.parent.maxPlayers ?? Infinity);
      }),
    hasWaitlist: yup.boolean().default(false),
  });

export const slotsStepFields = ["maxPlayers", "minPlayers", "hasWaitlist"] as const;

export default function SlotsStep() {
  const { control } = useFormContext<FormData>();
  const { t } = useTranslation();
  const { goTo, editable } = useWizardStep();

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4, opacity: editable ? 1 : 0.6, pointerEvents: editable ? "auto" : "none" }}>
        <Flex gap={1.5}>
          <TextField name="minPlayers" control={control} label={t("gatheringWizard.slots.minLabel")} type="number" fullWidth />
          <TextField name="maxPlayers" control={control} label={t("gatheringWizard.slots.maxLabel")} type="number" fullWidth />
        </Flex>
        <Toggle name="hasWaitlist" control={control} label={t("gatheringWizard.slots.waitlistLabel")} />
      </Box>

      <StepFooter onBack={() => goTo("where")} onNext={() => goTo("payment", slotsStepFields)} />
    </>
  );
}
