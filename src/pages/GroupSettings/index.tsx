import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import ToolBox from "components/ui/ToolBox";
import ListItemButton from "components/ui/ListItemButton";
import { useConfirmAction } from "components/Shared/ConfirmAction";
import groupService from "services/groupService";
import groupMemberService from "services/groupMemberService";
import groupKeys from "queryKeys/groupKeys";
import siteMap from "routes/siteMap";
import { colors } from "theme";
import GroupActions from "./components/GroupActions";
import JoinRequests from "./components/JoinRequests";
import Members from "./components/Members";
import GroupInfo from "./components/GroupInfo";

export default function GroupSettings() {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: group } = useQuery({
    queryKey: groupKeys.detail(groupId!),
    queryFn: () => groupService.retrieve(groupId!),
    enabled: !!groupId,
  });

  const confirmation = useConfirmAction();

  const { mutate: leaveGroup, isPending: isLeaving } = useMutation({
    mutationFn: () => groupMemberService.leave(groupId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() });
      navigate(siteMap.protected.home);
    },
  });

  const handleLeaveGroup = () => {
    confirmation
      .open({
        title: t("groupSettings.leaveConfirm.title"),
        message: t("groupSettings.leaveConfirm.message"),
        confirmButton: { label: t("groupSettings.leaveConfirm.confirm") },
        cancelButton: { label: t("groupSettings.leaveConfirm.cancel") },
      })
      .then((confirmed) => {
        if (confirmed) leaveGroup();
      });
  };

  const { mutate: deleteGroup, isPending: isDeleting } = useMutation({
    mutationFn: () => groupService.delete(groupId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() });
      navigate(siteMap.protected.home);
    },
  });

  const handleDeleteGroup = () => {
    confirmation
      .open({
        title: t("groupSettings.deleteConfirm.title"),
        message: t("groupSettings.deleteConfirm.message"),
        confirmButton: { label: t("groupSettings.deleteConfirm.confirm") },
        cancelButton: { label: t("groupSettings.deleteConfirm.cancel") },
      })
      .then((confirmed) => {
        if (confirmed) deleteGroup();
      });
  };

  return (
    <ProtectedContainer>
      <PageToolbar title={t("groupSettings.title")} back={() => navigate(-1)} />
      <ToolBox>
        {group && <GroupInfo group={group} />}
        {group && <GroupActions group={group} />}
      </ToolBox>

      <Box sx={{ mt: 4 }}>

        <JoinRequests />
        <Members />

        <ToolBox>
          <ListItemButton
            text={t("groupSettings.leaveGroup")}
            color={colors.error}
            onClick={handleLeaveGroup}
            disabled={group?.status_member === false}
            loading={isLeaving}
            borderBottom
          />

          <ListItemButton
            text={t("groupSettings.deleteGroup")}
            color={colors.error}
            onClick={handleDeleteGroup}
            loading={isDeleting}
          />
        </ToolBox>
      </Box>
    </ProtectedContainer>
  );
}
