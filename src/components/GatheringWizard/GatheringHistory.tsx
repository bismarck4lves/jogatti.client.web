import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import Footer from "components/ui/Footer";
import MainButton from "components/ui/MainButton";
import ToolBox from "components/ui/ToolBox";
import { colors } from "theme";
import type { FormData } from "./steps";
import { buildReviewBlocks } from "./steps/reviewBlocks";

interface Props {
  onClose?: () => void;
  warningMessage?: string;
}

// Read-only counterpart of ReviewStep, shown instead of the editable wizard
// once the gathering's date has already passed — nothing here is editable,
// it's just a consult view with a single close action.
export default function GatheringHistory({ onClose, warningMessage }: Props) {
  const { getValues } = useFormContext<FormData>();
  const { t } = useTranslation();
  const blocks = buildReviewBlocks(getValues(), t);

  return (
    <>
      {warningMessage && (
        <Box sx={{ backgroundColor: colors.statusPendingBg, borderRadius: "12px", px: 2, py: 1.5, mb: 3 }}>
          <Copy text={warningMessage} color={colors.statusPending} size="normal" weight={600} />
        </Box>
      )}

      <Box sx={{ mb: 3 }}>
        <Copy text={t("gatheringWizard.history.title")} color={colors.textPrimary} size="xl" weight={600} />
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4 }}>
        {blocks.map((block) => (
          <ToolBox key={block.stepId}>
            <Flex justify="space-between" align="center" px={2} py={1.5}>
              <Copy text={t(block.titleKey)} color={colors.textPrimary} size="normal" weight={600} />
            </Flex>
            <Box sx={{ height: "1px", backgroundColor: colors.bgPage }} />
            <Box sx={{ px: 2, py: 1.5 }}>
              <Flex direction="column" gap={0.8}>
                {block.rows.map((row) => (
                  <Flex key={row.labelKey} justify="space-between">
                    <Copy text={t(row.labelKey)} color={colors.textMuted} size="xs" />
                    <Copy text={row.value} color={colors.textPrimary} size="xs" weight={600} />
                  </Flex>
                ))}
              </Flex>
            </Box>
          </ToolBox>
        ))}
      </Box>

      <Footer>
        <MainButton onClick={onClose}>{t("gatheringWizard.result.close")}</MainButton>
      </Footer>
    </>
  );
}
