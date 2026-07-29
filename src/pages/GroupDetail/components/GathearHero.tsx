import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { ArrowForwardIcon } from "components/ui/icons";
import { colors } from "theme";
import { useTranslation } from "react-i18next";
import { CoreGathering } from "services/gatheringService";

interface Props {
  gathering: CoreGathering;
  onClick: () => void;
}

function formatScheduledAt(scheduledAt: string) {
  const date = new Date(scheduledAt);
  const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(date).toUpperCase().replace(".", "");
  const timeLabel = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date).replace(":", "h");
  return { dateLabel, timeLabel };
}

export default function GathearHero({ gathering, onClick }: Props) {
  const { t } = useTranslation();
  const { dateLabel, timeLabel } = formatScheduledAt(gathering.scheduled_at);

  return (
    <Box
      onClick={onClick}
      sx={{
        backgroundColor: colors.bgCard,
        borderRadius: "20px",
        p: 3,
        mb: 4,
        cursor: "pointer",
      }}
    >
      <Flex justify="space-between" align="flex-start">
        <Flex direction="column" gap={2.5} flex={1}>
          <Copy
            text={t("groupDetail.nextPlay")}
            color={colors.accent}
            size="xxs"
          />

          <Copy
            text={gathering.location}
            color={colors.textPrimary}
            size="xxl"
            weight={700}
            font="Georgia, serif"
          />

          <Flex direction="column" gap={0.3}>
            <Copy text={dateLabel} color={colors.textMuted} size="xs" />
            <Copy text={timeLabel} color={colors.textSecondary} size="xl" weight={700} />
          </Flex>
        </Flex>

        <ArrowForwardIcon sx={{ color: colors.accent, fontSize: "22px", mt: 0.5 }} />
      </Flex>
    </Box>
  );
}
