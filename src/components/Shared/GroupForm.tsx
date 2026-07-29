import { forwardRef, useEffect, useImperativeHandle } from "react";
import { useTranslation } from "react-i18next";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Box, Switch } from "@mui/material";
import Copy from "components/ui/Copy";
import TextField from "components/Shared/TextField";
import UploadAvatar from "components/Shared/UploadAvatar";
import { GroupIcon } from "components/ui/icons";
import { Group } from "interfaces/group";
import { colors } from "theme";

const switchSx = {
  "& .MuiSwitch-switchBase.Mui-checked": { color: colors.accent },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: colors.accent },
};

const schema = yup.object({
  name: yup.string().required("Informe o nome do grupo"),
  picture: yup.string().nullable().optional(),
  is_public_group: yup.boolean().optional(),
});

export type GroupFormValues = yup.InferType<typeof schema>;

export interface GroupFormHandle {
  submit: () => void;
  reset: () => void;
}

interface Props {
  group?: Group;
  showVisibilityToggle?: boolean;
  onSubmit: (data: GroupFormValues) => void;
}

const GroupForm = forwardRef<GroupFormHandle, Props>(function GroupForm(
  { group, showVisibilityToggle = true, onSubmit },
  ref
) {
  const { t } = useTranslation();

  const { control, handleSubmit, reset } = useForm<GroupFormValues>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (group) {
      reset({ name: group.name, picture: group.picture, is_public_group: group.is_public_group });
    }
  }, [group, reset]);

  useImperativeHandle(ref, () => ({
    submit: () => handleSubmit(onSubmit)(),
    reset: () => reset(),
  }));

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 3, pb: 2 }}
    >
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Controller
          name="picture"
          control={control}
          render={({ field }) => (
            <UploadAvatar
              value={field.value}
              onChange={field.onChange}
              fallback={<GroupIcon sx={{ color: colors.accent, fontSize: 43 }} />}
              size={96}
            />
          )}
        />
      </Box>

      <TextField
        name="name"
        label={t("groupSettings.nameLabel")}
        control={control}
        fullWidth
        autoFocus
      />

      {showVisibilityToggle && (
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Copy text={t("groupSettings.publicGroupLabel")} color={colors.textPrimary} size="normal" />
            <Controller
              name="is_public_group"
              control={control}
              render={({ field }) => (
                <Switch
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  sx={switchSx}
                />
              )}
            />
          </Box>
          <Copy text={t("groupSettings.publicGroupHint")} color={colors.textMuted} size="xxs" />
        </Box>
      )}
    </Box>
  );
});

export default GroupForm;
