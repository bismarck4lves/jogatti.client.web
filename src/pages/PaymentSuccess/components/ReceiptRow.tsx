import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

interface Props {
  label: string;
  value: string;
  last?: boolean;
  highlight?: boolean;
}

export default function ReceiptRow({ label, value, last = false, highlight = false }: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 2,
        borderBottom: last ? "none" : `1px solid ${colors.paymentBgTabBar}`,
      }}
    >
      <Copy text={label} color={colors.paymentTextMuted} size="xxs" />
      <Copy
        text={value}
        color={colors.paymentText}
        size={highlight ? "lg" : "normal"}
        weight={highlight ? 700 : 500}
        tabularNums
      />
    </Box>
  );
}
