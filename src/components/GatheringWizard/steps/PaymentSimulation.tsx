import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { formatDurationHours } from "utils/date";
import { formatBRL } from "utils/currency";
import type { PaymentMethod } from "./PaymentStep";
import type { PaymentMethodFees } from "interfaces/paymentMethod";

const PAYMENT_METHODS: { id: PaymentMethod; labelKey: string; feeKey: "pix" | "credit" | "debit" }[] = [
  { id: "PIX", labelKey: "gatheringWizard.payment.methods.pix", feeKey: "pix" },
  { id: "CREDIT", labelKey: "gatheringWizard.payment.methods.credit", feeKey: "credit" },
  { id: "DEBIT", labelKey: "gatheringWizard.payment.methods.debit", feeKey: "debit" },
];

type PaymentSimulationProps = {
  fees?: PaymentMethodFees;
  selectedMethods: PaymentMethod[];
  pricePerHour: number;
  totalHours: number;
  totalValue: number;
  maxPlayers?: number;
  minPlayers?: number;
};

function participantRangeLabel(
  t: (key: string, options?: Record<string, unknown>) => string,
  low?: number,
  high?: number
): string {
  if (low === undefined && high === undefined) return "—";
  if (low !== undefined && high !== undefined) {
    if (Math.abs(low - high) < 0.005) return formatBRL(low);
    return t("gatheringWizard.payment.rangeLabel", { low: formatBRL(low), high: formatBRL(high) });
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

export default function PaymentSimulation({
  fees,
  selectedMethods,
  pricePerHour,
  totalHours,
  totalValue,
  maxPlayers,
  minPlayers,
}: PaymentSimulationProps) {
  const { t } = useTranslation();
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

  const bringToFront = (method: PaymentMethod) => {
    setOrder((prev) => [method, ...prev.filter((m) => m !== method)]);
  };

  const simulations = useMemo(
    () =>
      order.map((method) => {
        const config = PAYMENT_METHODS.find((m) => m.id === method)!;
        const feeInfo = fees?.[config.feeKey];
        const fee = !feeInfo ? 0 : feeInfo.type === "fixed" ? feeInfo.fixedFee : totalValue * (feeInfo.percentFee / 100);
        const totalWithFee = totalValue + fee;
        const perMax = maxPlayers ? totalWithFee / maxPlayers : undefined;
        const perMin = minPlayers ? totalWithFee / minPlayers : undefined;
        return { method, label: t(config.labelKey), fee, totalWithFee, perMax, perMin };
      }),
    [order, fees, totalValue, maxPlayers, minPlayers]
  );

  if (simulations.length === 0) return null;

  return (
    <Box>
      <Box sx={{ mb: 1.5 }}>
        <Copy text={t("gatheringWizard.payment.simulationTitle")} color={colors.textSecondary} size="xs" />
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
                  <SimulationRow label={t("gatheringWizard.payment.hourValue")} value={formatBRL(Number(pricePerHour || 0))} />
                  <SimulationRow label={t("gatheringWizard.payment.totalHours")} value={formatDurationHours(totalHours)} />
                  <SimulationRow label={t("gatheringWizard.payment.totalValue")} value={formatBRL(totalValue)} />
                  <SimulationRow label={t("gatheringWizard.payment.serviceFee")} value={formatBRL(fee)} />
                  <Box sx={{ mt: 1 }}>
                    <Copy text={t("gatheringWizard.payment.perParticipant")} color={colors.textMuted} size="xxs" />
                    <Copy
                      text={participantRangeLabel(t, perMax, perMin)}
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
  );
}
