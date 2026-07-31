import { Box, CircularProgress } from "@mui/material";
import Copy from "./Copy";
import { colors, radii } from "theme";

interface Props {
  children?: React.ReactNode;
  contetValue?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  form?: string;
  loading?: boolean;
}

export default function ButtonPrimary({ children, contetValue, onClick, type = "button", form, loading = false }: Props) {
  return (
    <Box
      component="button"
      type={type}
      form={form}
      onClick={onClick}
      sx={{
        width: "100%",
        backgroundColor: colors.bgPage,
        borderRadius: `${radii.control}px`,
        py: 2,
        textAlign: "center",
        cursor: "pointer",
        border: "none",
        "&:active": { opacity: 0.8 },
        transition: "opacity 0.1s",
      }}
    >
      {loading
        ? <CircularProgress size={20} sx={{ color: colors.textPrimary }} />
        : <Copy text={contetValue || children} color={colors.textPrimary} size="lg" weight={600} />}
    </Box>
  );
}
