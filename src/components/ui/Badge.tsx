import { Box } from "@mui/material";
import Copy from "./Copy";
import { radii } from "theme";

interface Props {
  children: React.ReactNode;
  color: string;
  backgroundColor: string;
  fullWidth?: boolean;
}

export default function Badge({ children, color, backgroundColor, fullWidth = false }: Props) {
  return (
    <Box
      sx={{
        display: fullWidth ? "flex" : "inline-flex",
        alignItems: "center",
        backgroundColor,
        borderRadius: `${radii.pill}px`,
        px: 1.5,
        py: 0.5,
      }}
    >
      <Copy text={children} color={color} size="xs" weight={500} />
    </Box>
  );
}
