import { Box } from "@mui/material";
import { ArrowForwardIcon } from "components/ui/icons";
import Copy from "./Copy";
import { colors } from "theme";

interface Props {
  onClick?: () => void;
  children: React.ReactNode;
}

export default function ButtonNext({ onClick, children }: Props) {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        backgroundColor: colors.textPrimary,
        borderRadius: "12px",
        px: 2.5,
        py: 1.2,
        cursor: "pointer",
      }}
    >
      <Copy text={children} color={colors.bgPage} size="normal" weight={600} />
      <ArrowForwardIcon sx={{ color: colors.bgPage, fontSize: "18px" }} />
    </Box>
  );
}
