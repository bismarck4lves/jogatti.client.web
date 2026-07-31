import { Box } from "@mui/material";
import Copy from "./Copy";
import { fontFamilies, radii } from "theme";

export type BadgeVariant = "confirmed" | "pending" | "waitlist" | "danger" | "you";

interface Props {
  children: React.ReactNode;
  variant?: BadgeVariant;
  fullWidth?: boolean;
}

// Spec do brand book (docs/jogatti_brand_book_3.html, seção "Badges de status"):
// confirmed = pago/verde, pending = âmbar, waitlist = azul info, danger = cancelado,
// you = "VOCÊ" em ink sólido.
const variants: Record<BadgeVariant, { background: string; color: string }> = {
  confirmed: { background: "rgba(127,176,105,0.15)", color: "#4A8B2C" },
  pending: { background: "rgba(232,184,111,0.15)", color: "#8C6B3F" },
  waitlist: { background: "rgba(91,138,181,0.15)", color: "#2E5C8C" },
  danger: { background: "rgba(199,90,74,0.15)", color: "#A8442F" },
  you: { background: "#0A0A0B", color: "#FBFAF7" },
};

export default function Badge({ children, variant = "confirmed", fullWidth = false }: Props) {
  const { background, color } = variants[variant];

  return (
    <Box
      sx={{
        display: fullWidth ? "flex" : "inline-flex",
        alignItems: "center",
        backgroundColor: background,
        borderRadius: `${radii.badge}px`,
        px: "10px",
        py: "5px",
      }}
    >
      <Copy
        text={children}
        color={color}
        size="xxs"
        weight={600}
        style={{
          fontFamily: fontFamilies.mono,
          textTransform: "uppercase",
          letterSpacing: "0.3px",
        }}
      />
    </Box>
  );
}
