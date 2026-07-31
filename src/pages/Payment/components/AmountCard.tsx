import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors, fontSizes } from "theme";

interface Props {
  label: string;
  amount: string;
  breakdown: string;
}

export default function AmountCard({ label, amount, breakdown }: Props) {
  return (
    <Box
      sx={{
        backgroundColor: colors.bgPage,
        borderRadius: "16px",
        py: 3.5,
        px: 3,
        textAlign: "center",
        mb: 3,
      }}
    >
      <Flex direction="column" align="center" gap={0.5}>
        <Copy text={label} color={colors.textSecondary} size="xs" />
        <Box sx={{ fontSize: fontSizes.display, fontWeight: 700, color: colors.textPrimary, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>
          {amount}
        </Box>
        <Copy text={breakdown} color={colors.textSecondary} size="xs" tabularNums />
      </Flex>
    </Box>
  );
}
