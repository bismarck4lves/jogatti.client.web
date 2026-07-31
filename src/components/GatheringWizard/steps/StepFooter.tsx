import { useTranslation } from "react-i18next";
import Footer from "components/ui/Footer";
import Action from "./Action";

interface StepFooterProps {
  onBack?: () => void;
  onNext: () => void | Promise<void>;
  nextLabel?: string;
}

export default function StepFooter({ onBack, onNext, nextLabel }: StepFooterProps) {
  const { t } = useTranslation();

  return (
    <Footer>
      {onBack && <Action variant="back" label={t("gatheringWizard.back")} onClick={onBack} />}
      <Action variant="primary" label={nextLabel ?? t("gatheringWizard.next")} onClick={onNext} />
    </Footer>
  );
}
