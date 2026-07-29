import { Box } from "@mui/material";
import { colors } from "theme";

interface Props {
  children: React.ReactNode;
  backgroundColor?: string;
}

export default function Footer({ children, backgroundColor = colors.bgCard }: Props) {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor,
        px: 3,
        py: 2.5,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      {children}
    </Box>
  );
}
