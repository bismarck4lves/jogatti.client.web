import * as yup from "yup";
import { useFormContext } from "react-hook-form";
import { TextField, Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { isPastDateTime } from "utils/date";
import { fieldSx } from "../fieldStyles";
import type { FormData } from "./index";

export const cancellationStepSchema = yup.object({
  cancelUntilDate: yup.string(),
  cancelUntilTime: yup
    .string()
    .test("not-past", "Cancelar até não pode ser uma data/hora passada", function (val) {
      return !isPastDateTime(this.parent.cancelUntilDate, val);
    }),
});

export const cancellationStepFields = ["cancelUntilDate", "cancelUntilTime"] as const;

export default function CancellationStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormData>();

  return (
    <Box>
      <Box sx={{ mb: 1.5 }}>
        <Copy text="Cancelar até" color={colors.textSecondary} size="xs" />
      </Box>
      <Flex gap={1.5}>
        <TextField
          label="Data"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          {...register("cancelUntilDate")}
          error={!!errors.cancelUntilDate}
          helperText={errors.cancelUntilDate?.message}
          sx={fieldSx}
        />
        <TextField
          label="Hora"
          type="time"
          fullWidth
          InputLabelProps={{ shrink: true }}
          {...register("cancelUntilTime")}
          error={!!errors.cancelUntilTime}
          helperText={errors.cancelUntilTime?.message}
          sx={fieldSx}
        />
      </Flex>
    </Box>
  );
}
