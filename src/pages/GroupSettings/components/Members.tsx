import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import List from "components/ui/List";
import { PersonOutlineIcon } from "components/ui/icons";
import { colors } from "theme";
import groupMemberService from "services/groupMemberService";
import groupMemberKeys from "queryKeys/groupMemberKeys";
import { getUserDisplayName } from "utils/displayText";

export default function Members() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const { data: members = [] } = useQuery({
    queryKey: groupMemberKeys.all(id!),
    queryFn: () => groupMemberService.list(id!),
    enabled: !!id,
  });

  const activeMembers = members.filter((member) => !member.is_deleted);

  return (
    <Flex direction="column" gap={1} mb={3}>
      <Copy text={t("groupSettings.members")} color={colors.textMuted} size="xxs" />

      <List
        data={activeMembers}
        keyExtractor={(member) => String(member.id)}
        emptyCase={<Copy text={t("groupSettings.noMembers")} color={colors.textSecondary} size="normal" />}
        renderItem={(member) => (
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
              <Avatar
                src={member.userprofile?.picture_url ?? undefined}
                sx={{ width: 36, height: 36, backgroundColor: colors.avatarConfirmed }}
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
        )}
      />
    </Flex>
  );
}
