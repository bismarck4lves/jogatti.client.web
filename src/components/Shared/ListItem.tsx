import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

interface Props {
  label: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  onClick?: () => void;
  variant?: "card" | "divider";
  disabled?: boolean;
  labelTabularNums?: boolean;
}

export default function ListItem({ label, subtitle, left, right, onClick, variant = "card", disabled = false, labelTabularNums = false }: Props) {
  const isDivider = variant === "divider";

  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: isDivider ? "transparent" : colors.bgCard,
        borderRadius: isDivider ? 0 : "14px",
        borderBottom: isDivider ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
        px: isDivider ? 0 : 2.5,
        py: 2,
        mb: isDivider ? 0 : 1.5,
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "default" : onClick ? "pointer" : "default",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
        {left}
        <Box sx={{ minWidth: 0 }}>
          <Copy text={label} color={colors.textPrimary} size="normal" weight={isDivider ? 700 : 500} tabularNums={labelTabularNums} />
          {subtitle && (
            <Copy text={subtitle} color={colors.textMuted} size="xs" />
          )}
        </Box>
      </Box>
      {right}
    </Box>
  );
}
