import * as yup from "yup";
import { useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";
import { fieldSx } from "../fieldStyles";
import type { FormData } from "./index";

export const whereStepSchema = yup.object({
  location: yup.string().required("Informe o local"),
  court: yup.string().required("Informe a quadra"),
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
        label="Local"
        fullWidth
        {...register("location")}
        error={!!errors.location}
        helperText={errors.location?.message}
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
