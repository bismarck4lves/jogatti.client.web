import * as yup from "yup";
import { Controller, useFormContext } from "react-hook-form";
import { TextField, Switch, FormControlLabel, Typography, Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { fieldSx, switchSx } from "../fieldStyles";
import type { FormData } from "./index";

export type PaymentMethod = "PIX" | "CREDIT" | "DEBIT";

const PAYMENT_METHODS: { id: PaymentMethod; label: string }[] = [
  { id: "PIX", label: "PIX" },
  { id: "CREDIT", label: "Crédito" },
  { id: "DEBIT", label: "Débito" },
];

export const paymentStepSchema = yup.object({
  paymentMethods: yup
    .array()
    .of(yup.string<PaymentMethod>().required())
    .min(1, "Selecione ao menos um método")
    .required(),
  pricePerHour: yup.number().typeError("Informe um número").min(0).required("Informe o valor por hora"),
  payAfterConfirmation: yup.boolean().default(false),
  payUntilDate: yup.string().required("Informe a data limite de pagamento"),
  payUntilTime: yup.string().required("Informe a hora limite de pagamento"),
});

export const paymentStepFields = [
  "paymentMethods",
  "pricePerHour",
  "payAfterConfirmation",
  "payUntilDate",
  "payUntilTime",
] as const;

export default function PaymentStep() {
  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FormData>();

  const selectedMethods = watch("paymentMethods") ?? [];

  const toggleMethod = (method: PaymentMethod) => {
    const updated = selectedMethods.includes(method)
      ? selectedMethods.filter((m) => m !== method)
      : [...selectedMethods, method];
    setValue("paymentMethods", updated, { shouldValidate: true });
  };

  return (
    <>
      <Box>
        <Copy text="Cobrar em" color={colors.textSecondary} size="xs" />
        <Flex gap={1} mt={1}>
          {PAYMENT_METHODS.map(({ id, label }) => {
            const active = selectedMethods.includes(id);
            return (
              <Box
                key={id}
                onClick={() => toggleMethod(id)}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  py: 1.2,
                  borderRadius: "10px",
                  border: `1.5px solid ${active ? colors.accent : colors.textMuted}`,
                  backgroundColor: active ? colors.accentBg : "transparent",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <Copy
                  text={label}
                  color={active ? colors.accent : colors.textMuted}
                  size="xs"
                  weight={active ? 600 : 400}
                />
              </Box>
            );
          })}
        </Flex>
        {errors.paymentMethods && (
          <Typography sx={{ color: colors.statusPendente, fontSize: 11, mt: 0.5 }}>
            {errors.paymentMethods.message}
          </Typography>
        )}
      </Box>

      <TextField
        label="Valor por hora (R$)"
        type="number"
        fullWidth
        {...register("pricePerHour")}
        error={!!errors.pricePerHour}
        helperText={errors.pricePerHour?.message}
        sx={fieldSx}
      />

      <Controller
        name="payAfterConfirmation"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            label={<Copy text="Pagar após confirmação do admin" color={colors.textSecondary} size="normal" />}
            control={<Switch checked={field.value ?? false} onChange={field.onChange} sx={switchSx} />}
          />
        )}
      />

      <Box>
        <Box sx={{ mb: 1.5 }}>
          <Copy text="Pagar até" color={colors.textSecondary} size="xs" />
        </Box>
        <Flex gap={1.5}>
          <TextField
            label="Data"
            type="date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register("payUntilDate")}
            error={!!errors.payUntilDate}
            helperText={errors.payUntilDate?.message}
            sx={fieldSx}
          />
          <TextField
            label="Hora"
            type="time"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register("payUntilTime")}
            error={!!errors.payUntilTime}
            helperText={errors.payUntilTime?.message}
            sx={fieldSx}
          />
        </Flex>
      </Box>
    </>
  );
}
