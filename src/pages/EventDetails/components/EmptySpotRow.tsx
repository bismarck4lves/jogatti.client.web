import { Box, Avatar } from "@mui/material";
import Copy from "components/ui/Copy";
import { PersonOutlineIcon } from "components/ui/icons";
import { colors } from "theme";

export function EmptySpotRow({ label, showBorder = true }: { label: string; showBorder?: boolean }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        borderBottom: showBorder ? `1px dashed ${colors.textMuted}` : "none",
        px: 2,
        py: 1.5,
        mb: 1,
      }}
    >
      <Avatar
        sx={{
          width: 36,
          height: 36,
          backgroundColor: "transparent",
          border: `1px dashed ${colors.textMuted}`,
          color: colors.textMuted,
        }}
      >
        <PersonOutlineIcon fontSize="small" />
      </Avatar>
      <Copy text={label} color={colors.textMuted} size="normal" />
    </Box>
  );
}