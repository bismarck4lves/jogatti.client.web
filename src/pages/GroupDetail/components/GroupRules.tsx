import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Box, CircularProgress, IconButton } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import BottomSheet from "components/ui/BottomSheet";
import ButtonPrimary from "components/ui/ButtonPrimary";
import TextField from "components/Shared/TextField";
import { AddIcon, DeleteOutlineIcon } from "components/ui/icons";
import groupRuleService from "services/groupRuleService";
import { useConfirmAction } from "components/Shared/ConfirmAction";
import { colors } from "theme";

const schema = yup.object({
  description: yup.string().required("Informe a descrição da regra"),
});

type FormData = yup.InferType<typeof schema>;

export default function GroupRules() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);

  const { data: rules = [] } = useQuery({
    queryKey: ["group", id, "rules"],
    queryFn: () => groupRuleService.list(id!),
    enabled: !!id,
  });

  const { control, handleSubmit, reset } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormData) => groupRuleService.create(id!, { description: data.description! }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["group", id, "rules"] });
      setSheetOpen(false);
      reset();
    },
  });

  const confirmation = useConfirmAction();

  const { mutate: deleteRule, variables: deletingRuleId } = useMutation({
    mutationFn: (ruleId: string) => groupRuleService.delete(id!, ruleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["group", id, "rules"] });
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

  return (
    <>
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
                <Copy text={rule.description} color={colors.textPrimary} size="normal" />
              </Box>
              {deletingRuleId === rule.id ? (
                <CircularProgress size={16} sx={{ color: colors.textMuted, mt: 0.3 }} />
              ) : (
                <IconButton
                  size="small"
                  onClick={() => handleDelete(rule.id)}
                  sx={{ color: colors.textMuted, p: 0 }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          ))
        )}
        <IconButton
          onClick={() => setSheetOpen(true)}
          size="small"
          sx={{
            alignSelf: "flex-start",
            backgroundColor: colors.bgCard,
            borderRadius: "10px",
            width: 36,
            height: 36,
            mt: 0.5,
            "&:hover": { backgroundColor: colors.bgCard },
          }}
        >
          <AddIcon sx={{ color: colors.textSecondary, fontSize: "18px" }} />
        </IconButton>
      </Flex>
      <BottomSheet
        open={sheetOpen}
        title={t("groupDetail.newRule")}
        onClose={() => { setSheetOpen(false); reset(); }}
        footer={
          <ButtonPrimary type="submit" form="new-rule-form">
            {isPending
              ? <CircularProgress size={20} sx={{ color: colors.textPrimary }} />
              : t("groupDetail.addRule")}
          </ButtonPrimary>
        }
      >
        <Box
          component="form"
          id="new-rule-form"
          onSubmit={handleSubmit((data) => mutate(data))}
          sx={{ pb: 2 }}
        >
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
      </BottomSheet>
    </>
  );
}
