import { Box } from "@mui/material";
import { CSSProperties } from "react";

interface Props {
  children: React.ReactNode;
  direction?: "row" | "column";
  gap?: number;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  flex?: number;
  width?: CSSProperties["width"];
  mb?: number;
  mt?: number;
  p?: number;
  px?: number;
  py?: number;
}

export default function Flex({ children, direction = "row", gap, align, justify, flex, width, mb, mt, p, px, py }: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: direction,
        alignItems: align,
        justifyContent: justify,
        gap,
        flex,
        width,
        mb,
        mt,
        p,
        px,
        py,
      }}
    >
      {children}
    </Box>
  );
}
