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
  style?: CSSProperties;
  tabularNums?: boolean;
}

export default function Copy({
  text,
  color,
  size = "normal",
  italic = false,
  weight,
  font,
  style,
  tabularNums = false,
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
        fontVariantNumeric: tabularNums ? "tabular-nums" : undefined,
      }}
    >
      {text}
    </Typography>
  );
}
