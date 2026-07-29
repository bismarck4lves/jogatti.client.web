import { Typography } from "@mui/material";
import { fontSizes, FontSize } from "theme";

interface Props {
  text: React.ReactNode;
  color?: string;
  size?: FontSize;
  italic?: boolean;
  weight?: number;
  font?: string;
}

export default function Copy({ text, color, size = "normal", italic = false, weight, font }: Props) {
  return (
    <Typography
      sx={{
        color,
        fontSize: fontSizes[size],
        fontStyle: italic ? "italic" : "normal",
        fontWeight: weight,
        fontFamily: font,
      }}
    >
      {text}
    </Typography>
  );
}
