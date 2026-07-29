import * as yup from "yup";
import { Controller, useFormContext } from "react-hook-form";
import { TextField, Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { isPastDateTime } from "utils/date";
import { fieldSx } from "../fieldStyles";
import type { FormData } from "./index";

export type DurationUnit = "hours" | "minutes";

export const whenStepSchema = yup.object({
  date: yup.string().required("Informe a data"),
  time: yup
    .string()
    .required("Informe a hora")
    .test("not-past", "A data e hora não podem estar no passado", function (val) {
      return !isPastDateTime(this.parent.date, val);
    }),
  duration: yup.number().typeError("Informe um número").min(1).required("Informe a duração"),
  durationUnit: yup.string<DurationUnit>().required(),
});

export const whenStepFields = ["date", "time", "duration", "durationUnit"] as const;

export default function WhenStep() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<FormData>();

  return (
    <>
      <Flex gap={1.5}>
        <TextField
          label="Data"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          {...register("date")}
          error={!!errors.date}
          helperText={errors.date?.message}
          sx={fieldSx}
        />
        <TextField
          label="Hora"
          type="time"
          fullWidth
          InputLabelProps={{ shrink: true }}
          {...register("time")}
          error={!!errors.time}
          helperText={errors.time?.message}
          sx={fieldSx}
        />
      </Flex>

      <Box>
        <Box sx={{ mb: 1.5 }}>
          <Copy text="Duração" color={colors.textSecondary} size="xs" />
        </Box>
        <Flex gap={1.5} align="flex-start">
          <TextField
            label="Quantidade"
            type="number"
            fullWidth
            {...register("duration")}
            error={!!errors.duration}
            helperText={errors.duration?.message}
            sx={fieldSx}
          />
          <Controller
            name="durationUnit"
            control={control}
            render={({ field }) => (
              <Flex gap={1} mt={1}>
                {(["hours", "minutes"] as DurationUnit[]).map((unit) => {
                  const active = field.value === unit;
                  const label = unit === "hours" ? "horas" : "minutos";
                  return (
                    <Box
                      key={unit}
                      onClick={() => field.onChange(unit)}
                      sx={{
                        px: 1.5,
                        py: 1.2,
                        borderRadius: "10px",
                        border: `1.5px solid ${active ? colors.accent : colors.textMuted}`,
                        backgroundColor: active ? colors.accentBg : "transparent",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        transition: "all 0.15s",
                      }}
                    >
                      <Copy
                        text={label}
                        color={active ? colors.accent : colors.textMuted}
                        size="xs"
                        weight={active ? 600 : 400}
                      />
                    </Box>
                  );
                })}
              </Flex>
            )}
          />
        </Flex>
      </Box>
    </>
  );
}
