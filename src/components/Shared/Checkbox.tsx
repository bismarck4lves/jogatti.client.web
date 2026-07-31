import { useController, Control, FieldValues, Path } from "react-hook-form";
import { FormControlLabel, Checkbox as MuiCheckbox, CheckboxProps } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

type Props<T extends FieldValues, V extends string | number> = Omit<CheckboxProps, "name" | "checked" | "onChange"> & {
  name: Path<T>;
  control: Control<T>;
  value: V;
  label: string;
};

export default function Checkbox<T extends FieldValues, V extends string | number>({
  name,
  control,
  value,
  label,
  ...props
}: Props<T, V>) {
  const { field } = useController({ name, control });
  const selected: V[] = field.value ?? [];
  const checked = selected.includes(value);

  const toggle = () => {
    field.onChange(checked ? selected.filter((item) => item !== value) : [...selected, value]);
  };

  return (
    <FormControlLabel
      label={<Copy text={label} color={colors.textSecondary} size="normal" />}
      control={<MuiCheckbox {...props} checked={checked} onChange={toggle} />}
      sx={{ display: "flex", ml: 0 }}
    />
  );
}
