import { colors } from "theme";

export const fieldSx = {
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

export const switchSx = {
  "& .MuiSwitch-switchBase.Mui-checked": { color: colors.accent },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: colors.accent },
};

export const checkboxSx = {
  color: colors.textMuted,
  "&.Mui-checked": { color: colors.accent },
};
