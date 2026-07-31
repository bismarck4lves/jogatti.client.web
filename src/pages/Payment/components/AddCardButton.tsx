import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors, motion } from "theme";

interface Props {
  label: string;
  onClick?: () => void;
}

export default function AddCardButton({ label, onClick }: Props) {
  return (
    <Box
      onClick={onClick}
      sx={{
        border: `1.5px dashed ${colors.paymentTextMuted}`,
        borderRadius: "12px",
        py: 2,
        textAlign: "center",
        cursor: "pointer",
        opacity: 0.7,
        "&:hover": { opacity: 1 },
        transition: `opacity 0.15s ${motion.easing}`,
      }}
    >
      <Copy text={label} color={colors.paymentTextMuted} size="normal" />
    </Box>
  );
}
