import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import ButtonPrimary from "components/ui/ButtonPrimary";
import { colors } from "theme";

interface ActionProps {
  variant: "back" | "primary";
  label: string;
  onClick: () => void | Promise<void>;
}

export default function Action({ variant, label, onClick }: ActionProps) {
  if (variant === "back") {
    return (
      <Box onClick={onClick} sx={{ px: 1, py: 1.6, cursor: "pointer", flexShrink: 0 }}>
        <Copy text={label} color={colors.textMuted} size="normal" weight={600} />
      </Box>
    );
  }

  return (
    <Box sx={{ flex: 1 }}>
      <ButtonPrimary type="button" onClick={onClick}>
        {label}
      </ButtonPrimary>
    </Box>
  );
}
