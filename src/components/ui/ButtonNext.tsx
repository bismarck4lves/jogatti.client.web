import { Box, CircularProgress } from "@mui/material";
import { ArrowForwardIcon } from "components/ui/icons";
import Copy from "./Copy";
import { colors, radii } from "theme";

interface Props {
  onClick?: () => void;
  children: React.ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

export default function ButtonNext({ onClick, children, loading = false, fullWidth = false }: Props) {
  return (
    <Box
      onClick={loading ? undefined : onClick}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: fullWidth ? "center" : undefined,
        gap: 1,
        width: fullWidth ? "100%" : undefined,
        backgroundColor: colors.textPrimary,
        borderRadius: `${radii.control}px`,
        px: 2.5,
        py: "14px",
        cursor: loading ? "default" : "pointer",
        opacity: loading ? 0.8 : 1,
      }}
    >
      {loading ? (
        <CircularProgress size={16} sx={{ color: colors.bgPage }} />
      ) : (
        <>
          <Copy text={children} color={colors.bgPage} size="normal" weight={500} />
          <ArrowForwardIcon sx={{ color: colors.bgPage, fontSize: "18px" }} />
        </>
      )}
    </Box>
  );
}
