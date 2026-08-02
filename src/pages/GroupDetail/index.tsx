import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, Box } from "@mui/material";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import Copy from "components/ui/Copy";
import { AddIcon, GroupIcon } from "components/ui/icons";
import { colors } from "theme";
import groupService from "services/groupService";
import groupKeys from "queryKeys/groupKeys";
import siteMap from "routes/siteMap";
import { useGroupMembership } from "hooks/useGroupMembership";
import GroupRules from "./components/GroupRules";
import GroupGatherings from "./components/GroupGatherings";
import Gathear from "./components/Gathear";
import ToolBox from "components/ui/ToolBox";
import GavelIcon from '@mui/icons-material/Gavel';
import ListItemButton from "components/ui/ListItemButton";
import Flex from "components/ui/Flex";

export default function GroupDetail() {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [rulesOpen, setRulesOpen] = useState(false);
  const { isAdmin } = useGroupMembership(groupId);

  const { data: group } = useQuery({
    queryKey: groupKeys.detail(groupId!),
    queryFn: () => groupService.retrieve(groupId!),
    enabled: !!groupId,
  });

  if (!group) return null;

  const membersCount = group.members_count ?? 0;

  return (
    <ProtectedContainer footer={false}>
      <PageToolbar
        content={
          <Box
            onClick={() => navigate(siteMap.protected.groupSettings.replace(":groupId", group.id))}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              cursor: "pointer",
              minWidth: 0
            }}
          >
            <Avatar
              src={group.picture}
              sx={{
                width: 36,
                height: 36,
                backgroundColor: colors.accentBg,
                flexShrink: 0
              }}
            >
              <GroupIcon
                sx={{
                  color: colors.accent,
                  fontSize: "18px"
                }}
              />
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Copy
                text={group.name}
                color={colors.textPrimary}
                size="normal"
                weight={700}
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              />
              <Copy
                text={membersCount === 1 ? `${membersCount} membro` : `${membersCount} membros`}
                color={colors.textMuted}
                size="xxs"
              />
            </Box>
          </Box>
        }
        back={() => navigate(-1)}
      />
      <Flex direction="column" gap={3}>
        <ToolBox>
          {isAdmin && (
            <ListItemButton
              left={<AddIcon
                sx={{
                  color: colors.textSecondary,
                  fontSize: "18px"
                }}
              />}
              text={t("groupDetail.newGathering")}
              color={colors.textPrimary}
              borderBottom
              onClick={() => navigate(siteMap.protected.newGathering.replace(":groupId", group.id))}
            />
          )}
          <ListItemButton
            left={<GavelIcon sx={{ color: colors.textSecondary, fontSize: "18px" }} />}
            text={t("groupDetail.tabs.rules")}
            color={colors.textPrimary}
            onClick={() => setRulesOpen(true)}
          />
        </ToolBox>

        <Gathear />

        <ToolBox>
          <GroupGatherings />
        </ToolBox>
      </Flex>
      <GroupRules open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </ProtectedContainer>
  );
}
