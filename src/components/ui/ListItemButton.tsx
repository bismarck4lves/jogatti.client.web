import { Box, CircularProgress } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

interface Props {
  text: string;
  color: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  borderBottom?: boolean;
  left?: React.ReactNode;
  right?: React.ReactNode;
}

export default function ListItemButton({ text, color, onClick, disabled = false, loading = false, borderBottom = false, left, right }: Props) {
  return (
    <Box
      onClick={disabled ? undefined : onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.2,
        px: 2,
        py: 1.8,
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.5 : 1,
        borderBottom: borderBottom ? `1px solid ${colors.bgPage}` : "none",
        "&:active": { opacity: disabled ? 0.5 : 0.7 },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
        {left}
        {loading
          ? <CircularProgress size={18} sx={{ color }} />
          : <Copy text={text} color={color} size="normal" weight={700} />}
      </Box>
      {right}
    </Box>
  );
}
