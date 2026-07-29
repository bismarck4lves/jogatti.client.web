import { Box } from "@mui/material";
import { colors } from "theme";

interface MainContainerProps {
  children: React.ReactNode;
  backgroundColor?: string;
  footer?: boolean;
  layout?: "scroll" | "fixed";
}

export default function MainContainer({
  children,
  backgroundColor = colors.bgPage,
  footer = true,
  layout = "scroll",
}: MainContainerProps) {
  if (layout === "fixed") {
    return (
      <Box
        sx={{
          height: "100dvh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          backgroundColor,
          px: 2.5,
          pt: 3,
        }}
      >
        {children}
      </Box>
    );
  }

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
