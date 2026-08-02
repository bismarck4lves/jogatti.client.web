import { useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, Box, IconButton } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import List from "components/ui/List";
import { CheckIcon, CloseIcon } from "components/ui/icons";
import { colors, avatarVariants } from "theme";
import joinRequestService from "services/joinRequestService";
import joinRequestKeys from "queryKeys/joinRequestKeys";
import groupMemberKeys from "queryKeys/groupMemberKeys";
import { getInitials, getUserDisplayName } from "utils/displayText";

export default function JoinRequests() {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: requests = [] } = useQuery({
    queryKey: joinRequestKeys.all(groupId!),
    queryFn: () => joinRequestService.list(groupId!),
    enabled: !!groupId,
  });

  const { mutate: decide, isPending: isDeciding } = useMutation({
    mutationFn: ({ requestId, approved }: { requestId: number; approved: boolean }) =>
      joinRequestService.decide(groupId!, requestId, { approved }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: joinRequestKeys.all(groupId!) });
      queryClient.invalidateQueries({ queryKey: groupMemberKeys.all(groupId!) });
    },
  });

  if (requests.length === 0) return null;

  return (
    <Flex direction="column" gap={1} mb={3}>
      <Copy text={t("groupSettings.joinRequests.title")} color={colors.textMuted} size="xxs" />

      <List
        data={requests}
        keyExtractor={(request) => String(request.id)}
        renderItem={(request) => (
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
              <Avatar sx={{ width: 36, height: 36, backgroundColor: avatarVariants.default.background, color: avatarVariants.default.color, fontSize: "14px" }}>
                {getInitials(request.candidate.first_name, request.candidate.last_name)}
              </Avatar>
              <Flex direction="column">
                <Copy text={getUserDisplayName(request.candidate)} color={colors.textPrimary} size="normal" />
                <Copy
                  text={new Date(request.requested_at).toLocaleDateString("pt-BR")}
                  color={colors.textMuted}
                  size="xxs"
                />
              </Flex>
            </Box>

            <Flex gap={1}>
              <IconButton
                size="small"
                disabled={isDeciding}
                onClick={() => decide({ requestId: request.id, approved: true })}
                sx={{ backgroundColor: colors.accentBg, width: 32, height: 32 }}
              >
                <CheckIcon sx={{ color: colors.accent, fontSize: "18px" }} />
              </IconButton>
              <IconButton
                size="small"
                disabled={isDeciding}
                onClick={() => decide({ requestId: request.id, approved: false })}
                sx={{ backgroundColor: colors.bgPage, width: 32, height: 32 }}
              >
                <CloseIcon sx={{ color: colors.textSecondary, fontSize: "18px" }} />
              </IconButton>
            </Flex>
          </Box>
        )}
      />
    </Flex>
  );
}
