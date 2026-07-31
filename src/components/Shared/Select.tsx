import { useController, Control, FieldValues, Path } from "react-hook-form";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
  SelectProps,
} from "@mui/material";

export interface SelectOption<V extends string> {
  value: V;
  label: string;
}

type Props<T extends FieldValues, V extends string> = Omit<
  SelectProps,
  "name" | "value" | "onChange" | "error"
> & {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  options: SelectOption<V>[];
};

export default function Select<T extends FieldValues, V extends string>({
  name,
  control,
  label,
  options,
  fullWidth,
  ...props
}: Props<T, V>) {
  const { field, fieldState } = useController({ name, control });
  const labelId = `${name}-label`;

  return (
    <FormControl fullWidth={fullWidth} error={!!fieldState.error}>
      {label && <InputLabel id={labelId}>{label}</InputLabel>}
      <MuiSelect
        {...(props as SelectProps)}
        labelId={labelId}
        label={label}
        value={field.value ?? ""}
        onChange={(e) => field.onChange(e.target.value)}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
    </FormControl>
  );
}
