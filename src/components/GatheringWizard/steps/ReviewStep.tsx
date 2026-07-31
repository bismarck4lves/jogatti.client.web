import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Box, IconButton } from "@mui/material";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import ToolBox from "components/ui/ToolBox";
import { EditIcon } from "components/ui/icons";
import { colors } from "theme";
import { useWizardStep } from "../WizardStepContext";
import type { FormData } from "./index";
import { buildReviewBlocks } from "./reviewBlocks";
import StepFooter from "./StepFooter";

export default function ReviewStep() {
  const { getValues } = useFormContext<FormData>();
  const { goTo, submit, submitLabel } = useWizardStep();
  const { t } = useTranslation();
  const blocks = buildReviewBlocks(getValues(), t);

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4 }}>
        {blocks.map((block) => (
          <ToolBox key={block.stepId}>
            <Flex justify="space-between" align="center" px={2} py={1.5}>
              <Copy text={t(block.titleKey)} color={colors.textPrimary} size="normal" weight={600} />
              <IconButton
                onClick={() => goTo(block.stepId)}
                size="small"
                aria-label={t("gatheringWizard.review.edit")}
                sx={{
                  backgroundColor: colors.bgPage,
                  borderRadius: "100%",
                  width: 32,
                  height: 32,
                  "&:hover": { backgroundColor: colors.bgPage },
                }}
              >
                <EditIcon sx={{ color: colors.textSecondary, fontSize: "16px" }} />
              </IconButton>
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

      <StepFooter
        onBack={() => goTo("cancellation")}
        onNext={submit}
        nextLabel={submitLabel ?? t("gatheringWizard.createEvent")}
      />
    </>
  );
}
