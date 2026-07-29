import * as yup from "yup";
import { useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";
import { fieldSx } from "../fieldStyles";
import type { FormData } from "./index";

export const whereStepSchema = yup.object({
  location: yup
    .object({
      name: yup.string().required("Informe o nome do local"),
      address: yup.string(),
      map_url: yup.string(),
    })
    .required(),
  court: yup.string(),
});

export const whereStepFields = ["location", "court"] as const;

export default function WhereStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormData>();

  return (
    <>
      <TextField
        label="Nome do local"
        fullWidth
        {...register("location.name")}
        error={!!errors.location?.name}
        helperText={errors.location?.name?.message}
        sx={fieldSx}
      />
      <TextField
        label="Endereço (opcional)"
        fullWidth
        {...register("location.address")}
        error={!!errors.location?.address}
        helperText={errors.location?.address?.message}
        sx={fieldSx}
      />
      <TextField
        label="Link do mapa (opcional)"
        fullWidth
        {...register("location.map_url")}
        error={!!errors.location?.map_url}
        helperText={errors.location?.map_url?.message}
        sx={fieldSx}
      />
      <TextField
        label="Quadra"
        fullWidth
        {...register("court")}
        error={!!errors.court}
        helperText={errors.court?.message}
        sx={fieldSx}
      />
    </>
  );
}
