import { Box, Avatar } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

export function MySpot({
  initials,
  name,
  leaveLabel,
  onLeave,
  isLeaving,
}: {
  initials: string;
  name: string;
  leaveLabel: string;
  onLeave: () => void;
  isLeaving?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.bgCard,
        borderRadius: "12px",
        px: 2,
        py: 1.5,
        mb: 1,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar sx={{ width: 36, height: 36, backgroundColor: colors.avatarMine, fontSize: "14px" }}>
          {initials}
        </Avatar>
        <Copy text={name} color={colors.textPrimary} size="normal" />
      </Box>
      <Box
        component="button"
        onClick={() => !isLeaving && onLeave()}
        sx={{
          backgroundColor: colors.statusPendenteBg,
          color: colors.statusPendente,
          border: "none",
          px: 1.2,
          py: 0.4,
          borderRadius: "6px",
          cursor: "pointer",
          opacity: isLeaving ? 0.6 : 1,
        }}
      >
        <Copy text={leaveLabel} color={colors.statusPendente} size="xxs" weight={600} />
      </Box>
    </Box>
  );
}
