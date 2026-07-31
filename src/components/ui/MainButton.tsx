import { Box, CircularProgress } from "@mui/material";
import Copy from "./Copy";
import { colors, radii, motion } from "theme";

export type MainButtonVariant = "primary" | "accent" | "ghost" | "danger";

interface Props {
  children?: React.ReactNode;
  contetValue?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  form?: string;
  loading?: boolean;
  variant?: MainButtonVariant;
}

// Spec do brand book (docs/jogatti_brand_book_3.html): primary = ink sobre claro,
// accent = âmbar para urgência/celebração, ghost = ação secundária, danger = destruição irreversível.
// O "ghost" do brand book assume texto/borda escuros sobre fundo claro; adaptado aqui para
// texto/borda claros já que o app roda em dark mode (bgPage é quase preto).
const variants: Record<MainButtonVariant, { background: string; color: string; border?: string }> = {
  primary: { background: colors.bgPage, color: colors.textPrimary },
  accent: { background: colors.accent, color: colors.bgPage },
  ghost: { background: "transparent", color: colors.textPrimary, border: `1px solid ${colors.borderStrong}` },
  danger: { background: colors.error, color: colors.textPrimary },
};

export default function MainButton({
  children,
  contetValue,
  onClick,
  type = "button",
  form,
  loading = false,
  variant = "primary",
}: Props) {
  const { background, color, border } = variants[variant];

  return (
    <Box
      component="button"
      type={type}
      form={form}
      onClick={onClick}
      sx={{
        width: "100%",
        backgroundColor: background,
        border: border ?? "none",
        borderRadius: `${radii.control}px`,
        py: "14px",
        textAlign: "center",
        cursor: "pointer",
        transition: `transform ${motion.duration.tap} ${motion.tapEasing}`,
        "&:active": { transform: "scale(0.98)" },
      }}
    >
      {loading
        ? <CircularProgress size={20} sx={{ color }} />
        : <Copy text={contetValue || children} color={color} size="normal" weight={500} />}
    </Box>
  );
}
