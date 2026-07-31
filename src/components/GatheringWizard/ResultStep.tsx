import { useTranslation } from "react-i18next";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import Footer from "components/ui/Footer";
import MainButton from "components/ui/MainButton";
import LoadingDots from "components/ui/LoadingDots";
import { colors } from "theme";
import SuccessCheckAnimation from "./SuccessCheckAnimation";

export type ResultPhase = "submitting" | "success" | "error";

interface Props {
  phase: ResultPhase;
  loadingMessage?: string;
  successMessage?: string;
  onClose?: () => void;
  onRetry?: () => void;
}

export default function ResultStep({ phase, loadingMessage, successMessage, onClose, onRetry }: Props) {
  const { t } = useTranslation();

  return (
    <>
      <Flex direction="column" align="center" justify="center" gap={2} mt={12}>
        {phase === "submitting" && (
          <>
            <LoadingDots size={40} color={colors.accent} />
            <Copy text={loadingMessage ?? t("gatheringWizard.result.loading")} color={colors.textSecondary} size="normal" />
          </>
        )}

        {phase === "success" && (
          <>
            <SuccessCheckAnimation size={96} color={colors.statusPaid} />
            <Copy
              text={successMessage ?? t("gatheringWizard.result.success")}
              color={colors.textPrimary}
              size="xl"
              weight={700}
              style={{ textAlign: "center" }}
            />
          </>
        )}

        {phase === "error" && (
          <Copy
            text={t("gatheringWizard.result.error")}
            color={colors.statusPending}
            size="normal"
            style={{ textAlign: "center" }}
          />
        )}
      </Flex>

      {phase === "success" && (
        <Footer>
          <MainButton onClick={onClose}>{t("gatheringWizard.result.close")}</MainButton>
        </Footer>
      )}

      {phase === "error" && (
        <Footer>
          <MainButton onClick={onRetry}>{t("gatheringWizard.back")}</MainButton>
        </Footer>
      )}
    </>
  );
}
