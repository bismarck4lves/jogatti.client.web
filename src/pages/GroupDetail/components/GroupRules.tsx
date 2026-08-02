import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Box, CircularProgress, IconButton, Stack, TextField as MuiTextField } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import BottomSheet from "components/ui/BottomSheet";
import MainButton from "components/ui/MainButton";
import TextField from "components/Shared/TextField";
import { AddIcon, DeleteOutlineIcon, EditIcon, CheckIcon, CloseIcon } from "components/ui/icons";
import groupRuleService from "services/groupRuleService";
import groupRuleKeys from "queryKeys/groupRuleKeys";
import { useGroupMembership } from "hooks/useGroupMembership";
import { useConfirmAction } from "components/Shared/ConfirmAction";
import { colors, fontSizes } from "theme";
import { formatWhatsappText } from "utils/whatsappText";

const schema = yup.object({
  description: yup.string().required("Informe a descrição da regra"),
});

type FormData = yup.InferType<typeof schema>;

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function GroupRules({ open, onClose }: Props) {
  const { groupId } = useParams<{ groupId: string }>();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { isAdmin } = useGroupMembership(groupId);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const { data: rules = [] } = useQuery({
    queryKey: groupRuleKeys.all(groupId!),
    queryFn: () => groupRuleService.list(groupId!),
    enabled: !!groupId,
  });

  const { control, handleSubmit, reset } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormData) => groupRuleService.create(groupId!, { description: data.description! }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupRuleKeys.all(groupId!) });
      setSheetOpen(false);
      reset();
    },
  });

  const confirmation = useConfirmAction();

  const { mutate: deleteRule, variables: deletingRuleId } = useMutation({
    mutationFn: (ruleId: string) => groupRuleService.delete(groupId!, ruleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupRuleKeys.all(groupId!) });
    },
  });

  const { mutate: updateRule, isPending: isUpdating } = useMutation({
    mutationFn: (data: { ruleId: string; description: string }) =>
      groupRuleService.update(groupId!, data.ruleId, { description: data.description }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupRuleKeys.all(groupId!) });
      setEditingRuleId(null);
    },
  });

  const handleDelete = (ruleId: string) => {
    confirmation.open({
      title: "Remover regra",
      message: "Tem certeza que deseja remover esta regra?",
      confirmButton: { label: "Remover" },
      cancelButton: { label: "Cancelar" },
    }).then((confirmed) => {
      if (confirmed) deleteRule(ruleId);
    });
  };

  const handleEditStart = (ruleId: string, description: string) => {
    setEditingRuleId(ruleId);
    setEditValue(description);
  };

  const handleEditCancel = () => {
    setEditingRuleId(null);
    setEditValue("");
  };

  const handleEditConfirm = () => {
    if (!editingRuleId || !editValue.trim()) return;
    updateRule({ ruleId: editingRuleId, description: editValue.trim() });
  };

  return (
    <BottomSheet
      open={open}
      title={t("groupDetail.tabs.rules")}
      onClose={onClose}
      footer={
        isAdmin ? (
          <Stack direction="row" justifyContent="flex-end">
            <IconButton
              onClick={() => setSheetOpen(true)}
              size="small"
              sx={{
                backgroundColor: colors.accent,
                borderRadius: "100%",
                width: 56,
                height: 56,
                "&:hover": { backgroundColor: colors.bgCard },
              }}
            >
              <AddIcon sx={{ color: colors.textPrimary, fontSize: "18px" }} />
            </IconButton>
          </Stack>
        ) : undefined
      }
    >
      <Box sx={{ minHeight: "40vh" }}>
      <Flex direction="column" gap={1.5}>
        {rules.length === 0 ? (
          <Copy text={t("groupDetail.noRules")} color={colors.textSecondary} size="normal" />
        ) : (
          rules.map((rule, i) => (
            <Box
              key={rule.id}
              sx={{
                backgroundColor: colors.bgCard,
                borderRadius: "12px",
                px: 2.5,
                py: 1.8,
                display: "flex",
                gap: 2,
                alignItems: "flex-start",
              }}
            >
              <Copy text={`${i + 1}`} color={colors.accent} size="xs" weight={700} />
              <Box sx={{ flex: 1 }}>
                {editingRuleId === rule.id ? (
                  <MuiTextField
                    autoFocus
                    fullWidth
                    multiline
                    variant="standard"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    disabled={isUpdating}
                    sx={{
                      "& .MuiInputBase-root": {
                        color: colors.textPrimary,
                        fontSize: fontSizes.normal,
                      },
                      "& .MuiInput-underline:before": { borderBottomColor: colors.textMuted },
                      "& .MuiInput-underline:hover:before": { borderBottomColor: colors.textSecondary },
                      "& .MuiInput-underline:after": { borderBottomColor: colors.accent },
                    }}
                  />
                ) : (
                  <Copy
                    text={formatWhatsappText(rule.description)}
                    color={colors.textPrimary}
                    size="normal"
                    style={{ whiteSpace: "pre-line" }}
                  />
                )}
              </Box>
              {isAdmin && (
                editingRuleId === rule.id ? (
                  isUpdating ? (
                    <CircularProgress size={16} sx={{ color: colors.textMuted, mt: 0.3 }} />
                  ) : (
                    <Stack direction="row" gap={0.5}>
                      <IconButton
                        size="small"
                        onClick={handleEditConfirm}
                        sx={{ color: colors.accent, p: 0 }}
                      >
                        <CheckIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={handleEditCancel}
                        sx={{ color: colors.textMuted, p: 0 }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  )
                ) : deletingRuleId === rule.id ? (
                  <CircularProgress size={16} sx={{ color: colors.textMuted, mt: 0.3 }} />
                ) : (
                  <Stack direction="row" gap={0.5}>
                    <IconButton
                      size="small"
                      onClick={() => handleEditStart(rule.id, rule.description)}
                      sx={{ color: colors.textMuted, p: 0 }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(rule.id)}
                      sx={{ color: colors.textMuted, p: 0 }}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                )
              )}
            </Box>
          ))
        )}
      </Flex>
      </Box>
      <BottomSheet
        open={sheetOpen}
        title={t("groupDetail.newRule")}
        onClose={() => { setSheetOpen(false); reset(); }}
        footer={
          <MainButton type="submit" form="new-rule-form" loading={isPending}>
            {t("groupDetail.addRule")}
          </MainButton>
        }
      >
        <Box
          component="form"
          id="new-rule-form"
          onSubmit={handleSubmit((data) => mutate(data))}
          sx={{ pb: 2}}
        >
          <Box sx={{ mt: 3.75 }}>
            <TextField
              name="description"
              label={t("groupDetail.ruleLabel")}
              control={control}
              fullWidth
              multiline
              rows={3}
              autoFocus
            />
          </Box>
        </Box>
      </BottomSheet>
    </BottomSheet>
  );
}
