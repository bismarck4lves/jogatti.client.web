import { Box } from "@mui/material";
import Copy from "./Copy";
import { colors, fontFamilies, radii } from "theme";

interface Props {
  children: React.ReactNode;
}

// Spec do brand book (docs/jogatti_brand_book_3.html, `.tag`): chip informativo
// neutro (não é um status) — mono, borda + superfície, radius de pill (24px).
// Diferente do Badge (status: confirmed/pending/waitlist/danger/you).
export default function Tag({ children }: Props) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        backgroundColor: colors.bgCard,
        border: `1px solid ${colors.border}`,
        borderRadius: `${radii.pill}px`,
        px: "14px",
        py: "8px",
      }}
    >
      <Copy
        text={children}
        color={colors.textSecondary}
        size="xs"
        style={{ fontFamily: fontFamilies.mono }}
      />
    </Box>
  );
}
