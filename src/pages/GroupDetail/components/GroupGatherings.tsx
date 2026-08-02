import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import List from "components/ui/List";
import ListSkeleton from "components/ui/ListSkeleton";
import ListItem from "components/Shared/ListItem";
import gatheringService from "services/gatheringService";
import gatheringKeys from "queryKeys/gatheringKeys";
import { colors } from "theme";
import siteMap from "routes/siteMap";
import { Box } from "@mui/material";

function formatGatheringDate(scheduledAt: string) {
  const date = new Date(scheduledAt);
  const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).format(date).replace(".", "");
  const timeLabel = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
  return `${dateLabel} • ${timeLabel}`;
}

export default function GroupGatherings() {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate()

  const { data: gatherings = [], isLoading } = useQuery({
    queryKey: gatheringKeys.lists(groupId!),
    queryFn: () => gatheringService.list(groupId!),
    enabled: !!groupId,
  });

  return (
    <List
      data={gatherings}
      keyExtractor={(gathering) => String(gathering.id)}
      isLoading={isLoading}
      loadingCase={<ListSkeleton amount={3} itemHeight={64} itemWidth="100%" />}
      emptyCase={<>
        <Box sx={{
          p: 3,
          textAlign: "center",
        }}>

          <Copy text={t("groupDetail.noHistory")} color={colors.textSecondary} size="normal" />
        </Box>
      </>
      }
      renderItem={(gathering) => (
        <ListItem
          onClick={() => {
            navigate(siteMap.protected.eventDetails.replace(":groupId", groupId!).replace(":gatheringId", String(gathering.id)))
          }}
          label={formatGatheringDate(gathering.scheduled_at)}
          labelTabularNums
          right={
            <Flex direction="column" align="flex-end" gap={0.3}>
              <Copy text={gathering.location.name} color={colors.textPrimary} size="xs" weight={500} />
              {gathering.court && (
                <Copy text={t("groupDetail.courtLabel", { court: gathering.court })} color={colors.textMuted} size="xxs" />
              )}
            </Flex>
          }
        />
      )}
    />
  );
}
