import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, IconButton } from "@mui/material";
import List from "components/ui/List";
import ListSkeleton from "components/ui/ListSkeleton";
import ListItem from "components/Shared/ListItem";
import { DeleteOutlineIcon, GroupIcon } from "components/ui/icons";
import groupService from "services/groupService";
import siteMap from "routes/siteMap";
import { colors } from "theme";
import { Group } from "interfaces/group";
import { formatFriendlyDateTime } from "utils/date";
import groupKeys from "queryKeys/groupKeys";


export default function GatheringGroups() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: groups = [], isLoading } = useQuery({
    queryKey: groupKeys.lists(),
    queryFn: groupService.list,
  });

  const { mutate: deleteGroup } = useMutation({
    mutationFn: (id: string) => groupService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() });
    },
  });

  const goToGroup = (group: Group) => {
    if (group.status_member) {
      navigate(siteMap.protected.groupDetail.replace(":groupId", group.id));
    }
  }

  const getSubtitle = (group: Group) => {
    if (group.status_member === false) return t("home.leftGroup");

    if (group.status_member && group.closest_gathering_at) {
      const isFuture = new Date(group.closest_gathering_at).getTime() > Date.now();
      const date = formatFriendlyDateTime(group.closest_gathering_at);
      return isFuture ? t("home.nextGathering", { date }) : t("home.lastGathering", { date });
    }

    return undefined;
  }

  return (
    <List
      data={groups}
      keyExtractor={(g) => g.id}
      renderItem={(g) => (
        <ListItem
          variant="divider"
          label={g.name}
          subtitle={getSubtitle(g)}
          disabled={g.status_member === false}
          left={(
            <Avatar src={g.picture} sx={{ width: 40, height: 40, backgroundColor: colors.accentBg }}>
              <GroupIcon sx={{ color: colors.accent }} />
            </Avatar>
          )}
          right={
            g.status_member === false ? (
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteGroup(g.id);
                }}
                sx={{ p: 0.5 }}
              >
                <DeleteOutlineIcon sx={{ color: colors.error, fontSize: "20px" }} />
              </IconButton>
            ) : (<></>)
          }
          onClick={() => goToGroup(g)}
        />
      )}
      isLoading={isLoading}
      loadingCase={(
        <ListSkeleton amount={5} itemHeight={53} itemWidth="100%" />
      )}
    />
  );
}
