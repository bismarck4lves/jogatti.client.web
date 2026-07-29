import { Box } from "@mui/material";
import { colors } from "theme";

interface Props {
  children: React.ReactNode;
  backgroundColor?: string;
  footer?: boolean;
}

export default function MainContainer({ children, backgroundColor = colors.bgPage, footer = true }: Props) {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        backgroundColor,
        px: 2.5,
        pt: 3,
        pb: footer ? 14 : 3,
      }}
    >
      {children}
    </Box>
  );
}
