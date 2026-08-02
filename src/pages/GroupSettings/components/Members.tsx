import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, Box, Divider } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import List from "components/ui/List";
import { PersonOutlineIcon } from "components/ui/icons";
import { colors, avatarVariants } from "theme";
import groupMemberService from "services/groupMemberService";
import groupMemberKeys from "queryKeys/groupMemberKeys";
import { getUserDisplayName } from "utils/displayText";
import ToolBox from "components/ui/ToolBox";

export default function Members() {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();

  const { data: members = [] } = useQuery({
    queryKey: groupMemberKeys.all(groupId!),
    queryFn: () => groupMemberService.list(groupId!),
    enabled: !!groupId,
  });

  const activeMembers = members.filter((member) => !member.is_deleted);

  return (
    <Flex direction="column" gap={1} mb={3}>
      <Copy text={t("groupSettings.members")} color={colors.textMuted} size="xxs" />
      <ToolBox>
        <List
          data={activeMembers}
          keyExtractor={(member) => String(member.id)}
          emptyCase={<Copy text={t("groupSettings.noMembers")} color={colors.textSecondary} size="normal" />}
          renderItem={(member, index) => {
            const avatar = avatarVariants[member.is_group_manager ? "organizer" : "default"];

            return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Avatar
                    src={member.userprofile?.picture_url ?? undefined}
                    sx={{ width: 36, height: 36, backgroundColor: avatar.background, color: avatar.color }}
                  >
                    <PersonOutlineIcon fontSize="small" />
                  </Avatar>
                  <Copy text={getUserDisplayName(member.member)} color={colors.textPrimary} size="normal" />
                </Box>
                {member.is_group_manager && (
                  <Box sx={{ backgroundColor: colors.accentBg, px: 1.2, py: 0.4, borderRadius: "6px" }}>
                    <Copy text={t("groupSettings.manager")} color={colors.accent} size="xxs" weight={600} />
                  </Box>
                )}
              </Box>
              {index < activeMembers.length - 1 && <Divider />}
            </>
            );
          }}
        />
      </ToolBox>
    </Flex>
  );
}
