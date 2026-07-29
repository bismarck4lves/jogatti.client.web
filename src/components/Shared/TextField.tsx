import { useController, Control, FieldValues, Path } from "react-hook-form";
import { TextField as MuiTextField, TextFieldProps } from "@mui/material";
import { colors } from "theme";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    color: colors.textPrimary,
    borderRadius: "12px",
    "& fieldset": { borderColor: colors.textMuted },
    "&:hover fieldset": { borderColor: colors.textSecondary },
    "&.Mui-focused fieldset": { borderColor: colors.accent },
  },
  "& .MuiInputLabel-root": { color: colors.textMuted },
  "& .MuiInputLabel-root.Mui-focused": { color: colors.accent },
  "& .MuiFormHelperText-root": { color: colors.statusPendente },
};

type Props<T extends FieldValues> = Omit<TextFieldProps, "name" | "error" | "helperText"> & {
  name: Path<T>;
  control: Control<T>;
};

export default function TextField<T extends FieldValues>({ name, control, ...props }: Props<T>) {
  const { field, fieldState } = useController({ name, control });

  return (
    <MuiTextField
      {...props}
      {...field}
      error={!!fieldState.error}
      helperText={fieldState.error?.message}
      sx={{ ...fieldSx, ...props.sx }}
    />
  );
}
