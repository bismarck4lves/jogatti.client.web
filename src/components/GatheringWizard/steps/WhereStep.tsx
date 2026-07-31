import * as yup from "yup";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Box } from "@mui/material";
import TextField from "components/Shared/TextField";
import type { FormData } from "./index";
import { useWizardStep } from "../WizardStepContext";
import StepFooter from "./StepFooter";

export const createWhereStepSchema = (t: TFunction) =>
  yup.object({
    location: yup
      .object({
        name: yup.string().required(t("gatheringWizard.validation.locationNameRequired")),
        address: yup.string(),
        map_url: yup.string(),
      })
      .required(),
    court: yup.string(),
  });

export const whereStepFields = ["location", "court"] as const;

export default function WhereStep() {
  const { control } = useFormContext<FormData>();
  const { t } = useTranslation();
  const { goTo, editable } = useWizardStep();

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4, opacity: editable ? 1 : 0.6, pointerEvents: editable ? "auto" : "none" }}>
        <TextField name="location.name" control={control} label={t("gatheringWizard.where.nameLabel")} fullWidth />
        <TextField name="location.address" control={control} label={t("gatheringWizard.where.addressLabel")} fullWidth />
        <TextField name="location.map_url" control={control} label={t("gatheringWizard.where.mapLabel")} fullWidth />
        <TextField name="court" control={control} label={t("gatheringWizard.where.courtLabel")} fullWidth />
      </Box>

      <StepFooter onBack={() => goTo("when")} onNext={() => goTo("slots", whereStepFields)} />
    </>
  );
}
