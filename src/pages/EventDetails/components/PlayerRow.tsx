import { Box, Avatar } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";


const statusStyle = {
  PAGO: { color: colors.statusPago, backgroundColor: colors.statusPagoBg },
  PENDENTE: { color: colors.statusPendente, backgroundColor: colors.statusPendenteBg },
};

export function PlayerRow({
  initials,
  name,
  status,
  statusLabel,
  avatarColor,
}: {
  initials: string;
  name: string;
  status: "PAGO" | "PENDENTE";
  statusLabel?: string;
  avatarColor: string;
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
        <Avatar sx={{ width: 36, height: 36, backgroundColor: avatarColor, fontSize: "14px" }}>
          {initials}
        </Avatar>
        <Copy text={name} color={colors.textPrimary} size="normal" />
      </Box>
      <Box
        sx={{
          ...statusStyle[status],
          px: 1.2,
          py: 0.4,
          borderRadius: "6px",
        }}
      >
        <Copy text={statusLabel ?? status} color={statusStyle[status].color} size="xxs" weight={600} />
      </Box>
    </Box>
  );
}
