import { Box } from "@mui/material";
import Copy from "./Copy";
import { colors } from "theme";

interface Props {
  label: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export default function Card({ label, children, icon, onClick }: Props) {
  return (
    <Box
      onClick={onClick}
      sx={{ backgroundColor: colors.bgCard, borderRadius: "12px", p: 2, cursor: onClick ? "pointer" : "default" }}
    >
      <Box sx={{ mb: 0.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Copy text={label} color={colors.textMuted} size="xxs" />
        {icon}
      </Box>
      <Copy text={children} color={colors.textPrimary} size="normal" weight={500} />
    </Box>
  );
}
