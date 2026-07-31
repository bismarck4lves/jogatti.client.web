import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { ArrowForwardIcon } from "components/ui/icons";
import { colors } from "theme";
import { Gathering } from "interfaces/group";

interface Props {
  gathering: Gathering;
  onClick: () => void;
}

export default function NextGatheringCard({ gathering, onClick }: Props) {
  return (
    <Box
      onClick={onClick}
      sx={{
        backgroundColor: colors.bgCard,
        borderRadius: "16px",
        px: 2.5,
        py: 2.5,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Flex direction="column" gap={0.5}>
        <Copy text={gathering.title} color={colors.textPrimary} size="lg" weight={600} />
        <Copy text={gathering.when} color={colors.textMuted} size="xs" tabularNums />
      </Flex>
      <ArrowForwardIcon sx={{ color: colors.accent, fontSize: "20px", ml: 2, flexShrink: 0 }} />
    </Box>
  );
}
