import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import * as yup from "yup";
import { Box } from "@mui/material";
import TextField from "components/Shared/TextField";
import Toggle from "components/Shared/Toggle";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { isPastDateTime } from "utils/date";
import { isValidPixKey, PixKeyType } from "utils/pixKey";
import type { FormData } from "./index";
import PixFields from "./PixFields";
import { useWizardStep } from "../WizardStepContext";
import StepFooter from "./StepFooter";
// Simulação de valores temporariamente desativada — ver PaymentSimulation.tsx
// import { useQuery } from "@tanstack/react-query";
// import paymentMethodService from "services/paymentMethodService";
// import paymentMethodKeys from "queryKeys/paymentMethodKeys";
// import PaymentSimulation from "./PaymentSimulation";

export type PaymentMethod = "PIX" | "CREDIT" | "DEBIT";

export const createPaymentStepSchema = (t: TFunction) =>
  yup.object({
    pixKey: yup
      .string()
      .required(t("gatheringWizard.validation.pixKeyRequired"))
      .test("valid-pix-key", t("gatheringWizard.validation.pixKeyInvalid"), function (val) {
        const type = this.parent.pixKeyType as PixKeyType | undefined;
        if (!val || !type) return true;
        return isValidPixKey(val, type);
      }),
    pixKeyType: yup.string<PixKeyType>().required(t("gatheringWizard.validation.pixKeyTypeRequired")),
    pricePerHour: yup
      .number()
      .typeError(t("gatheringWizard.validation.requiredNumber"))
      .min(0)
      .required(t("gatheringWizard.validation.priceRequired")),
    payAfterConfirmation: yup.boolean().default(false),
    payUntilDate: yup.string(),
    payUntilTime: yup.string().test("not-past", t("gatheringWizard.validation.payUntilPast"), function (val) {
      return !isPastDateTime(this.parent.payUntilDate, val);
    }),
  });

export const paymentStepFields = [
  "pixKey",
  "pixKeyType",
  "pricePerHour",
  "payAfterConfirmation",
  "payUntilDate",
  "payUntilTime",
] as const;

export default function PaymentStep() {
  const { control } = useFormContext<FormData>();
  const { t } = useTranslation();
  const { goTo, editable } = useWizardStep();

  // Simulação de valores temporariamente desativada — ver PaymentSimulation.tsx
  // const { data: fees } = useQuery({
  //   queryKey: paymentMethodKeys.fees(),
  //   queryFn: paymentMethodService.fees,
  // });

  // const duration = watch("duration");
  // const durationUnit = watch("durationUnit");
  // const pricePerHour = watch("pricePerHour");
  // const maxPlayers = watch("maxPlayers");
  // const minPlayers = watch("minPlayers");

  // const totalHours = durationUnit === "minutes" ? Number(duration || 0) / 60 : Number(duration || 0);
  // const totalValue = Number(pricePerHour || 0) * totalHours;

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4, opacity: editable ? 1 : 0.6, pointerEvents: editable ? "auto" : "none" }}>
        <PixFields />

        <TextField name="pricePerHour" control={control} label={t("gatheringWizard.payment.priceLabel")} type="number" fullWidth />

        <Toggle
          name="payAfterConfirmation"
          control={control}
          label={t("gatheringWizard.payment.payAfterConfirmationLabel")}
        />

        <Box>
          <Box sx={{ mb: 1.5 }}>
            <Copy text={t("gatheringWizard.payment.payUntilLabel")} color={colors.textSecondary} size="xs" />
          </Box>
          <Flex gap={1.5}>
            <TextField name="payUntilDate" control={control} label={t("gatheringWizard.payment.dateLabel")} type="date" fullWidth InputLabelProps={{ shrink: true }} />
            <TextField name="payUntilTime" control={control} label={t("gatheringWizard.payment.timeLabel")} type="time" fullWidth InputLabelProps={{ shrink: true }} />
          </Flex>
        </Box>

        {/* Simulação de valores temporariamente desativada — ver PaymentSimulation.tsx
        <PaymentSimulation
          fees={fees}
          pricePerHour={Number(pricePerHour || 0)}
          totalHours={totalHours}
          totalValue={totalValue}
          maxPlayers={maxPlayers}
          minPlayers={minPlayers}
        /> */}
      </Box>

      <StepFooter onBack={() => goTo("slots")} onNext={() => goTo("cancellation", paymentStepFields)} />
    </>
  );
}
