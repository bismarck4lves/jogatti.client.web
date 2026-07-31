import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import { PaymentMethod } from "interfaces/payment";
import { colors, motion } from "theme";

const labels: Record<PaymentMethod, string> = {
  PIX: "PIX",
  CREDIT: "CRÉDITO",
  DEBIT: "DÉBITO",
};

interface Props {
  methods: PaymentMethod[];
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export default function PaymentMethodTabs({ methods, selected, onChange }: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: colors.paymentBgTabBar,
        borderRadius: "12px",
        p: 0.5,
        mb: 3,
      }}
    >
      {methods.map((method) => {
        const isActive = method === selected;
        return (
          <Box
            key={method}
            onClick={() => onChange(method)}
            sx={{
              flex: 1,
              textAlign: "center",
              py: 1,
              borderRadius: "10px",
              backgroundColor: isActive ? colors.paymentText : "transparent",
              cursor: "pointer",
              transition: `background-color 0.15s ${motion.easing}`,
            }}
          >
            <Copy
              text={labels[method]}
              color={isActive ? colors.paymentBgPage : colors.paymentTextMuted}
              size="xs"
              weight={isActive ? 600 : 400}
            />
          </Box>
        );
      })}
    </Box>
  );
}
