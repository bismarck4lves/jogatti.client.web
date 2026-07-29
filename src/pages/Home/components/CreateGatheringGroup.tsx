import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import BottomSheet from "components/ui/BottomSheet";
import GroupForm, { GroupFormHandle, GroupFormValues } from "components/Shared/GroupForm";
import { useGlobalLoading } from "components/Shared/GlobalLoading";
import { AddIcon } from "components/ui/icons";
import groupService from "services/groupService";
import { colors } from "theme";
import groupKeys from "queryKeys/groupKeys";

export default function CreateGatheringGroup() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { startGlobalLoading, closeGlobalLoading } = useGlobalLoading();
  const formRef = useRef<GroupFormHandle>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: (data: GroupFormValues) => groupService.create({ name: data.name!, picture: data.picture }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() });
      onClose();
    },
  });

  useEffect(() => {
    if (isPending) {
      startGlobalLoading({ helperText: t("home.creatingGroup"), maxLoading: 8000 });
    } else {
      closeGlobalLoading();
    }
  }, [isPending, startGlobalLoading, closeGlobalLoading, t]);

  const onClose = () => {
    setOpen(false);
    formRef.current?.reset();
  };

  return (
    <>
      <IconButton
        onClick={() => setOpen(true)}
        size="small"
        sx={{
          backgroundColor: colors.accent,
          borderRadius: "100%",
          width: 36,
          height: 36,
          "&:hover": { backgroundColor: colors.accent, opacity: 0.9 },
        }}
      >
        <AddIcon sx={{ color: colors.textPrimary, fontSize: "20px" }} />
      </IconButton>

      <BottomSheet
        open={open}
        title={t("home.newGroup")}
        onClose={onClose}
        variant="formProgress"
        onConfirm={() => formRef.current?.submit()}
      >
        <GroupForm ref={formRef} onSubmit={mutate} />
      </BottomSheet>
    </>
  );
}
