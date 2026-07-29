import { Box } from "@mui/material";
import Copy from "./Copy";
import { colors } from "theme";

interface Props {
  label: string;
  children: React.ReactNode;
}

export default function Card({ label, children }: Props) {
  return (
    <Box sx={{ backgroundColor: colors.bgCard, borderRadius: "12px", p: 2 }}>
      <Box sx={{ mb: 0.5 }}>
        <Copy text={label} color={colors.textMuted} size="xxs" />
      </Box>
      <Copy text={children} color={colors.textPrimary} size="normal" weight={500} />
    </Box>
  );
}
