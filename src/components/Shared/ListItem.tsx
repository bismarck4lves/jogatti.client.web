import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

interface Props {
  label: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  onClick?: () => void;
}

export default function ListItem({ label, left, right, onClick }: Props) {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.bgCard,
        borderRadius: "14px",
        px: 2.5,
        py: 2,
        mb: 1.5,
        cursor: onClick ? "pointer" : "default",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        {left}
        <Copy text={label} color={colors.textPrimary} size="normal" weight={500} />
      </Box>
      {right}
    </Box>
  );
}
