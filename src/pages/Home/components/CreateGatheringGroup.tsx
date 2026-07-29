import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Box, Button, CircularProgress } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import BottomSheet from "components/ui/BottomSheet";
import ButtonPrimary from "components/ui/ButtonPrimary";
import TextField from "components/Shared/TextField";
import UploadAvatar from "components/Shared/UploadAvatar";
import groupService from "services/groupService";
import { colors } from "theme";

const schema = yup.object({
  name: yup.string().required("Informe o nome do grupo"),
  picture: yup.string().optional(),
});

type FormData = yup.InferType<typeof schema>;

export default function CreateGatheringGroup() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    watch,
    reset,
  } = useForm<FormData>({ resolver: yupResolver(schema) });

  const name = watch("name");

  const { mutate, isPending } = useMutation({
    mutationFn: groupService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GATHERING_GROUPS"] });
      onClose();
    },
  });

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const onSubmit = (data: FormData) => mutate({ name: data.name!, picture: data.picture });

  return (
    <>
      <Button onClick={() => setOpen(true)}>Novo grupo</Button>

      <BottomSheet
        open={open}
        title="Novo grupo"
        onClose={onClose}
        footer={
          <ButtonPrimary type="submit" form="create-gathering-group-form">
            {isPending ? <CircularProgress size={20} sx={{ color: colors.textPrimary }} /> : "Criar grupo"}
          </ButtonPrimary>
        }
      >
        <Box
          component="form"
          id="create-gathering-group-form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{ pb: 2 }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
            <Controller
              name="picture"
              control={control}
              render={({ field }) => (
                <UploadAvatar
                  value={field.value}
                  onChange={field.onChange}
                  fallbackText={name?.trim().charAt(0).toUpperCase()}
                  size={96}
                />
              )}
            />
          </Box>

          <TextField
            name="name"
            label="Nome do grupo"
            fullWidth
            control={control}
          />
        </Box>
      </BottomSheet>
    </>
  );
}
