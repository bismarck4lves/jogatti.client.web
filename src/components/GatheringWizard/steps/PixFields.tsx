import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import TextField from "components/Shared/TextField";
import Select, { SelectOption } from "components/Shared/Select";
import { detectPixKeyType, PixKeyType } from "utils/pixKey";
import type { FormData } from "./index";

export default function PixFields() {
  const { control, watch, setValue } = useFormContext<FormData>();
  const { t } = useTranslation();
  const pixKey = watch("pixKey");

  useEffect(() => {
    const detected = detectPixKeyType(pixKey ?? "");
    if (detected) setValue("pixKeyType", detected, { shouldValidate: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pixKey]);

  const options: SelectOption<PixKeyType>[] = [
    { value: "CPF", label: t("gatheringWizard.payment.pixKeyTypes.cpf") },
    { value: "CNPJ", label: t("gatheringWizard.payment.pixKeyTypes.cnpj") },
    { value: "EMAIL", label: t("gatheringWizard.payment.pixKeyTypes.email") },
    { value: "PHONE", label: t("gatheringWizard.payment.pixKeyTypes.phone") },
    { value: "RANDOM", label: t("gatheringWizard.payment.pixKeyTypes.random") },
  ];

  return (
    <Box>
      <TextField name="pixKey" control={control} label={t("gatheringWizard.payment.pixKeyLabel")} fullWidth />
      <Box sx={{ mt: 1.5 }}>
        <Select
          name="pixKeyType"
          control={control}
          label={t("gatheringWizard.payment.pixKeyTypeLabel")}
          options={options}
          fullWidth
        />
      </Box>
    </Box>
  );
}
