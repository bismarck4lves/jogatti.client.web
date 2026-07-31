import { Box, Avatar } from "@mui/material";
import Copy from "components/ui/Copy";
import { PersonOutlineIcon } from "components/ui/icons";
import { colors, avatarVariants } from "theme";
import { formatFriendlyDateTime } from "utils/date";


const statusStyle = {
  PAGO: { color: colors.statusPaid, backgroundColor: colors.statusPaidBg },
  PENDENTE: { color: colors.statusPending, backgroundColor: colors.statusPendingBg },
};

export function PlayerRow({
  pictureUrl,
  name,
  joinedAt,
  status,
  statusLabel,
  isMe,
  leaveLabel,
  onLeave,
  isLeaving,
}: {
  pictureUrl?: string | null;
  name: string;
  joinedAt?: string;
  status: "PAGO" | "PENDENTE";
  statusLabel?: string;
  isMe?: boolean;
  leaveLabel?: string;
  onLeave?: () => void;
  isLeaving?: boolean;
}) {
  const avatar = avatarVariants[isMe ? "you" : "default"];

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
        <Avatar src={pictureUrl ?? undefined} sx={{ width: 36, height: 36, backgroundColor: avatar.background, color: avatar.color }}>
          <PersonOutlineIcon fontSize="small" />
        </Avatar>
        <Box>
          <Copy text={name} color={colors.textPrimary} size="normal" />
          {joinedAt && <Copy text={formatFriendlyDateTime(joinedAt)} color={colors.textMuted} size="xxs" />}
        </Box>
      </Box>
      {isMe && onLeave ? (
        <Box
          component="button"
          onClick={() => !isLeaving && onLeave()}
          sx={{
            backgroundColor: colors.statusPendingBg,
            color: colors.statusPending,
            border: "none",
            px: 1.2,
            py: 0.4,
            borderRadius: "6px",
            cursor: "pointer",
            opacity: isLeaving ? 0.6 : 1,
          }}
        >
          <Copy text={leaveLabel ?? ""} color={colors.statusPending} size="xxs" weight={600} />
        </Box>
      ) : (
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
      )}
    </Box>
  );
}
