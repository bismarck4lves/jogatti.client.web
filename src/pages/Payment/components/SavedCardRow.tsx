import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { SavedCard } from "interfaces/payment";
import { colors, motion } from "theme";

interface Props {
  card: SavedCard;
  selected: boolean;
  onSelect: () => void;
}

export default function SavedCardRow({ card, selected, onSelect }: Props) {
  return (
    <Box
      onClick={onSelect}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.paymentBgRow,
        borderRadius: "12px",
        px: 2,
        py: 1.8,
        mb: 1.5,
        cursor: "pointer",
        border: `1.5px solid ${selected ? colors.paymentText : "transparent"}`,
        transition: `border-color 0.15s ${motion.easing}`,
      }}
    >
      <Flex align="center" gap={1.5}>
        <Box
          sx={{
            backgroundColor: card.brandColor,
            borderRadius: "6px",
            px: 1,
            py: 0.4,
            minWidth: 36,
            textAlign: "center",
          }}
        >
          <Copy text={card.brand} color={colors.textPrimary} size="xxs" weight={700} />
        </Box>
        <Copy text={`${card.brand} ***${card.lastFour}`} color={colors.paymentText} size="normal" />
      </Flex>

      <Box
        sx={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          border: `2px solid ${selected ? colors.paymentText : colors.paymentTextMuted}`,
          backgroundColor: selected ? colors.paymentText : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: `all 0.15s ${motion.easing}`,
        }}
      >
        {selected && (
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: colors.paymentBgRow }} />
        )}
      </Box>
    </Box>
  );
}
