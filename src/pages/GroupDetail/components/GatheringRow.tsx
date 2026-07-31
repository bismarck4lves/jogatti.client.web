import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { Gathering } from "interfaces/group";

interface Props {
  gathering: Gathering;
  onClick: () => void;
}

export default function GatheringRow({ gathering, onClick }: Props) {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.bgCard,
        borderRadius: "12px",
        px: 2.5,
        py: 1.8,
        mb: 1.5,
        cursor: "pointer",
      }}
    >
      <Flex direction="column" gap={0.3}>
        <Copy text={gathering.title} color={colors.textPrimary} size="normal" weight={500} />
        <Copy text={gathering.when} color={colors.textMuted} size="xs" tabularNums />
      </Flex>
    </Box>
  );
}
