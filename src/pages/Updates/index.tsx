import { useTranslation } from "react-i18next";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import { colors } from "theme";

export default function Updates() {
  const { t } = useTranslation();

  return (
    <ProtectedContainer bottomNav>
      <PageToolbar title={t("updates.title")} />
      <Flex direction="column" align="center" justify="center" gap={1} py={10}>
        <Copy text={t("updates.comingSoon")} color={colors.textSecondary} size="normal" />
      </Flex>
    </ProtectedContainer>
  );
}
