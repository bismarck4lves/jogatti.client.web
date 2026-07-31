import { Box } from "@mui/material";
import Copy from "./Copy";
import { colors, motion } from "theme";

export interface TabItem<T extends string> {
  id: T;
  label: string;
}

interface Props<T extends string> {
  items: TabItem<T>[];
  selected: T;
  onChange: (id: T) => void;
}

export default function Tabs<T extends string>({ items, selected, onChange }: Props<T>) {
  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: colors.bgCard,
        borderRadius: "12px",
        p: 0.5,
        mb: 2.5,
      }}
    >
      {items.map(({ id, label }) => {
        const active = id === selected;
        return (
          <Box
            key={id}
            onClick={() => onChange(id)}
            sx={{
              flex: 1,
              textAlign: "center",
              py: 1,
              borderRadius: "10px",
              backgroundColor: active ? colors.bgPage : "transparent",
              cursor: "pointer",
              transition: `background-color 0.15s ${motion.easing}`,
            }}
          >
            <Copy
              text={label}
              color={active ? colors.textPrimary : colors.textMuted}
              size="xs"
              weight={active ? 600 : 400}
            />
          </Box>
        );
      })}
    </Box>
  );
}
