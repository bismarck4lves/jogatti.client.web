import { useController, Control, FieldValues, Path } from "react-hook-form";
import { TextField as MuiTextField, TextFieldProps } from "@mui/material";

type Props<T extends FieldValues> = Omit<TextFieldProps, "name" | "error" | "helperText"> & {
  name: Path<T>;
  control: Control<T>;
};

export default function TextField<T extends FieldValues>({ name, control, InputLabelProps, ...props }: Props<T>) {
  const { field, fieldState } = useController({ name, control });
  const hasValue = field.value !== undefined && field.value !== null && field.value !== "";

  return (
    <MuiTextField
      {...props}
      {...field}
      error={!!fieldState.error}
      helperText={fieldState.error?.message}
      InputLabelProps={{ shrink: hasValue ? true : undefined, ...InputLabelProps }}
    />
  );
}
