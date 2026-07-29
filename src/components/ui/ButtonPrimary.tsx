import { Box } from "@mui/material";
import Copy from "./Copy";
import { colors } from "theme";

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  form?: string;
}

export default function ButtonPrimary({ children, onClick, type = "button", form }: Props) {
  return (
    <Box
      component="button"
      type={type}
      form={form}
      onClick={onClick}
      sx={{
        width: "100%",
        backgroundColor: colors.bgPage,
        borderRadius: "14px",
        py: 2,
        textAlign: "center",
        cursor: "pointer",
        border: "none",
        "&:active": { opacity: 0.8 },
        transition: "opacity 0.1s",
      }}
    >
      <Copy text={children} color={colors.textPrimary} size="lg" weight={600} />
    </Box>
  );
}
