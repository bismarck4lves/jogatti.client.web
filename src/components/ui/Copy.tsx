import { Typography } from "@mui/material";
import { CSSProperties } from "@mui/material/styles/createMixins";
import { fontSizes, fontFamilies, FontSize } from "theme";

// xxl/display são os tamanhos de headline — usam a fonte --display (Familjen
// Grotesk) do brand book; os demais tamanhos (corpo/UI) usam --sans (Geist).
const displaySizes: readonly FontSize[] = ["xxl", "display"];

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
        fontFamily: font ?? (displaySizes.includes(size) ? fontFamilies.display : fontFamilies.sans),
        fontVariantNumeric: tabularNums ? "tabular-nums" : undefined,
      }}
    >
      {text}
    </Typography>
  );
}
