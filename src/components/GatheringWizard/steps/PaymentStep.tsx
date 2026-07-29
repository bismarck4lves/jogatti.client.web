import { useEffect, useMemo, useState } from "react";
import * as yup from "yup";
import { useQuery } from "@tanstack/react-query";
import { Controller, useFormContext } from "react-hook-form";
import { TextField, Switch, FormControlLabel, Checkbox, Typography, Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import paymentMethodService from "services/paymentMethodService";
import paymentMethodKeys from "queryKeys/paymentMethodKeys";
import { colors } from "theme";
import { isPastDateTime, formatDurationHours } from "utils/date";
import { formatBRL } from "utils/currency";
import { fieldSx, switchSx, checkboxSx } from "../fieldStyles";
import type { FormData } from "./index";
import ToolBox from "components/ui/ToolBox";

export type PaymentMethod = "PIX" | "CREDIT" | "DEBIT";

const PAYMENT_METHODS: { id: PaymentMethod; label: string; feeKey: "pix" | "credit" | "debit" }[] = [
  { id: "PIX", label: "PIX", feeKey: "pix" },
  { id: "CREDIT", label: "Crédito", feeKey: "credit" },
  { id: "DEBIT", label: "Débito", feeKey: "debit" },
];

export const paymentStepSchema = yup.object({
  paymentMethods: yup
    .array()
    .of(yup.string<PaymentMethod>().required())
    .min(1, "Selecione ao menos um método")
    .required(),
  pricePerHour: yup.number().typeError("Informe um número").min(0).required("Informe o valor por hora"),
  payAfterConfirmation: yup.boolean().default(false),
  payUntilDate: yup.string(),
  payUntilTime: yup.string().test("not-past", "Pagar até não pode ser uma data/hora passada", function (val) {
    return !isPastDateTime(this.parent.payUntilDate, val);
  }),
});

export const paymentStepFields = [
  "paymentMethods",
  "pricePerHour",
  "payAfterConfirmation",
  "payUntilDate",
  "payUntilTime",
] as const;

function participantRangeLabel(low?: number, high?: number): string {
  if (low === undefined && high === undefined) return "—";
  if (low !== undefined && high !== undefined) {
    if (Math.abs(low - high) < 0.005) return formatBRL(low);
    return `de ${formatBRL(low)} a ${formatBRL(high)}`;
  }
  return formatBRL((low ?? high) as number);
}

function SimulationRow({ label, value }: { label: string; value: string }) {
  return (
    <Flex justify="space-between">
      <Copy text={label} color={colors.textMuted} size="xs" />
      <Copy text={value} color={colors.textPrimary} size="xs" weight={600} />
    </Flex>
  );
}

export default function PaymentStep() {
  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FormData>();

  const { data: fees } = useQuery({
    queryKey: paymentMethodKeys.fees(),
    queryFn: paymentMethodService.fees,
  });

  const selectedMethods = watch("paymentMethods") ?? [];
  const duration = watch("duration");
  const durationUnit = watch("durationUnit");
  const pricePerHour = watch("pricePerHour");
  const maxPlayers = watch("maxPlayers");
  const minPlayers = watch("minPlayers");

  const [order, setOrder] = useState<PaymentMethod[]>([]);
  const selectedKey = selectedMethods.join(",");

  useEffect(() => {
    setOrder((prev) => {
      const kept = prev.filter((m) => selectedMethods.includes(m));
      const added = selectedMethods.filter((m) => !prev.includes(m));
      return [...added, ...kept];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKey]);

  const toggleMethod = (method: PaymentMethod) => {
    const updated = selectedMethods.includes(method)
      ? selectedMethods.filter((m) => m !== method)
      : [...selectedMethods, method];
    setValue("paymentMethods", updated, { shouldValidate: true });
  };

  const bringToFront = (method: PaymentMethod) => {
    setOrder((prev) => [method, ...prev.filter((m) => m !== method)]);
  };

  const totalHours = durationUnit === "minutes" ? Number(duration || 0) / 60 : Number(duration || 0);
  const totalValue = Number(pricePerHour || 0) * totalHours;

  const simulations = useMemo(
    () =>
      order.map((method) => {
        const config = PAYMENT_METHODS.find((m) => m.id === method)!;
        const feeInfo = fees?.[config.feeKey];
        const fee = !feeInfo ? 0 : feeInfo.type === "fixed" ? feeInfo.fixedFee : totalValue * (feeInfo.percentFee / 100);
        const totalWithFee = totalValue + fee;
        const perMax = maxPlayers ? totalWithFee / maxPlayers : undefined;
        const perMin = minPlayers ? totalWithFee / minPlayers : undefined;
        return { method, label: config.label, fee, totalWithFee, perMax, perMin };
      }),
    [order, fees, totalValue, maxPlayers, minPlayers]
  );

  return (
    <>
      <Box>
        <Copy text="Cobrar em" color={colors.textSecondary} size="xs" />
        <Box sx={{ mt: 1 }}>
          <ToolBox>

            {PAYMENT_METHODS.map(({ id, label }) => (
              <FormControlLabel
                key={id}
                label={<Copy text={label} color={colors.textSecondary} size="normal" />}
                control={
                  <Checkbox
                    checked={selectedMethods.includes(id)}
                    onChange={() => toggleMethod(id)}
                    sx={checkboxSx}
                  />
                }
                sx={{ display: "flex", ml: 0 }}
              />
            ))}
          </ToolBox>
        </Box>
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

      {simulations.length > 0 && (
        <Box>
          <Box sx={{ mb: 1.5 }}>
            <Copy text="Simulação de valores" color={colors.textSecondary} size="xs" />
          </Box>
          <Box sx={{ position: "relative", height: 236, mb: 1 }}>
            {simulations.map(({ method, label, fee, perMax, perMin }, idx) => {
              const isFront = idx === 0;
              const side = idx % 2 === 1 ? 1 : -1;
              const rank = Math.ceil(idx / 2);
              const translateX = isFront ? 0 : side * (rank * 34 + 30);
              const translateY = isFront ? 0 : rank * 16;
              const rotate = isFront ? 0 : side * rank * 4;
              const scale = isFront ? 1 : 1 - rank * 0.06;

              return (
                <Box
                  key={method}
                  onClick={() => !isFront && bringToFront(method)}
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    width: "60%",
                    height: "100%",
                    borderRadius: "16px",
                    overflow: "hidden",
                    cursor: isFront ? "default" : "pointer",
                    zIndex: simulations.length - idx,
                    transformOrigin: "center",
                    transform: `translate(calc(-50% + ${translateX}px), ${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                    transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease",
                    boxShadow: isFront ? "0 14px 28px rgba(0,0,0,0.4)" : "0 6px 14px rgba(0,0,0,0.25)",
                  }}
                >
                  <Box sx={{ backgroundColor: colors.accent, py: 1.5, textAlign: "center" }}>
                    <Copy text={label} color={colors.bgPage} size="xl" weight={700} />
                  </Box>
                  <Box sx={{ backgroundColor: colors.bgCard, p: 2, height: "calc(100% - 52px)" }}>
                    <Flex direction="column" gap={0.9}>
                      <SimulationRow label="Valor hora" value={formatBRL(Number(pricePerHour || 0))} />
                      <SimulationRow label="Total de horas" value={formatDurationHours(totalHours)} />
                      <SimulationRow label="Valor total" value={formatBRL(totalValue)} />
                      <SimulationRow label="Taxa de serviço" value={formatBRL(fee)} />
                      <Box sx={{ mt: 1 }}>
                        <Copy text="Valor por participante" color={colors.textMuted} size="xxs" />
                        <Copy
                          text={participantRangeLabel(perMax, perMin)}
                          color={colors.accent}
                          size="lg"
                          weight={700}
                        />
                      </Box>
                    </Flex>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </>
  );
}
