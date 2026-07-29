import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import List from "components/ui/List";
import ListSkeleton from "components/ui/ListSkeleton";
import ListItem from "components/Shared/ListItem";
import { ArrowForwardIcon } from "components/ui/icons";
import groupService from "services/groupService";
import siteMap from "routes/siteMap";
import { colors } from "theme";


export default function GatheringGroups() {
  const navigate = useNavigate();

  const { data: groups = [], isLoading } = useQuery({
    queryKey: ["GATHERING_GROUPS"],
    queryFn: groupService.list,
  });

  const goToGroup = (id: string) =>
    navigate(siteMap.public.groupDetail.replace(":id", id));

  return (
    <List
      data={groups}
      keyExtractor={(g) => g.id}
      renderItem={(g) => (
        <ListItem
          label={g.name}
          right={<ArrowForwardIcon sx={{ color: colors.textMuted, fontSize: "18px" }} />}
          onClick={() => goToGroup(g.id)}
        />
      )}
      isLoading={isLoading}
      loadingCase={(
        <ListSkeleton amount={5} itemHeight={53} itemWidth="100%" />
      )}
    />
  );
}
