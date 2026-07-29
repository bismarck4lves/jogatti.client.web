import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Avatar, Box, IconButton } from "@mui/material";
import BottomSheet from "components/ui/BottomSheet";
import Copy from "components/ui/Copy";
import GroupForm, { GroupFormHandle, GroupFormValues } from "components/Shared/GroupForm";
import { useGlobalLoading } from "components/Shared/GlobalLoading";
import { EditIcon, GroupIcon } from "components/ui/icons";
import { Group } from "interfaces/group";
import groupService from "services/groupService";
import groupKeys from "queryKeys/groupKeys";
import { colors } from "theme";

interface Props {
  group: Group;
}

export default function GroupInfo({ group }: Props) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { startGlobalLoading, closeGlobalLoading } = useGlobalLoading();
  const formRef = useRef<GroupFormHandle>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: (data: GroupFormValues) =>
      groupService.update(group.id, { name: data.name!, picture: data.picture, is_public_group: data.is_public_group }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.detail(group.id) });
      setOpen(false);
    },
  });

  useEffect(() => {
    if (isPending) {
      startGlobalLoading({ helperText: t("groupSettings.saving"), maxLoading: 8000 });
    } else {
      closeGlobalLoading();
    }
  }, [isPending, startGlobalLoading, closeGlobalLoading, t]);

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, py: 1.8 }}>
        <Avatar src={group.picture} sx={{ width: 48, height: 48, backgroundColor: colors.accentBg, flexShrink: 0 }}>
          <GroupIcon sx={{ color: colors.accent }} />
        </Avatar>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Copy
            text={group.name}
            color={colors.textPrimary}
            size="lg"
            weight={700}
            style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
          />
        </Box>

        <IconButton
          onClick={() => setOpen(true)}
          size="small"
          sx={{
            backgroundColor: colors.bgCard,
            borderRadius: "100%",
            width: 36,
            height: 36,
            "&:hover": { backgroundColor: colors.bgCard },
          }}
        >
          <EditIcon sx={{ color: colors.textSecondary, fontSize: "18px" }} />
        </IconButton>
      </Box>

      <BottomSheet
        open={open}
        title={t("groupSettings.editTitle")}
        onClose={() => setOpen(false)}
        variant="formProgress"
        onConfirm={() => formRef.current?.submit()}
      >
        <GroupForm ref={formRef} group={group} showVisibilityToggle onSubmit={mutate} />
      </BottomSheet>
    </>
  );
}
