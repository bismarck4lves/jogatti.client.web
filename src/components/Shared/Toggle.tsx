import { useController, Control, FieldValues, Path } from "react-hook-form";
import { FormControlLabel, Switch, SwitchProps } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

type Props<T extends FieldValues> = Omit<SwitchProps, "name" | "checked" | "onChange"> & {
  name: Path<T>;
  control: Control<T>;
  label: string;
};

export default function Toggle<T extends FieldValues>({ name, control, label, ...props }: Props<T>) {
  const { field } = useController({ name, control });

  return (
    <FormControlLabel
      label={<Copy text={label} color={colors.textSecondary} size="normal" />}
      control={
        <Switch
          {...props}
          checked={!!field.value}
          onChange={(e) => field.onChange(e.target.checked)}
        />
      }
    />
  );
}
