import * as yup from "yup";
import { Controller, useFormContext } from "react-hook-form";
import { TextField, Switch, FormControlLabel } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { fieldSx, switchSx } from "../fieldStyles";
import type { FormData } from "./index";

export const slotsStepSchema = yup.object({
  maxPlayers: yup
    .number()
    .transform((value, original) => (original === "" ? undefined : value))
    .typeError("Informe um número")
    .min(2),
  minPlayers: yup
    .number()
    .transform((value, original) => (original === "" ? undefined : value))
    .typeError("Informe um número")
    .min(2)
    .test("min-max", "Mínimo não pode ser maior que o máximo", function (val) {
      return !val || val <= (this.parent.maxPlayers ?? Infinity);
    }),
  hasWaitlist: yup.boolean().default(false),
});

export const slotsStepFields = ["maxPlayers", "minPlayers", "hasWaitlist"] as const;

export default function SlotsStep() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<FormData>();

  return (
    <>
      <Flex gap={1.5}>
        <TextField
          label="Máximo"
          type="number"
          fullWidth
          {...register("maxPlayers")}
          error={!!errors.maxPlayers}
          helperText={errors.maxPlayers?.message}
          sx={fieldSx}
        />
        <TextField
          label="Mínimo"
          type="number"
          fullWidth
          {...register("minPlayers")}
          error={!!errors.minPlayers}
          helperText={errors.minPlayers?.message}
          sx={fieldSx}
        />
      </Flex>
      <Controller
        name="hasWaitlist"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            label={<Copy text="Tem lista de espera?" color={colors.textSecondary} size="normal" />}
            control={<Switch checked={field.value ?? false} onChange={field.onChange} sx={switchSx} />}
          />
        )}
      />
    </>
  );
}
