import { Typography } from "@mui/material";
import { CSSProperties } from "@mui/material/styles/createMixins";
import { fontSizes, FontSize } from "theme";

interface Props {
  text: React.ReactNode;
  color?: string;
  size?: FontSize;
  italic?: boolean;
  weight?: number;
  font?: string;
  style?: CSSProperties
}

export default function Copy({
  text,
  color,
  size = "normal",
  italic = false,
  weight,
  font,
  style
}: Props) {
  return (
    <Typography
      style={style}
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
