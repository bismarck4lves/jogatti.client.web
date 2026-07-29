import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import ButtonPrimary from "components/ui/ButtonPrimary";
import { useConfirmAction } from "components/Shared/ConfirmAction";
import { logout } from "services/authService";
import siteMap from "routes/siteMap";
import { colors } from "theme";

export default function Account() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const confirmation = useConfirmAction();

  const handleLogout = () => {
    confirmation
      .open({
        title: t("account.logoutConfirm.title"),
        message: t("account.logoutConfirm.message"),
        confirmButton: { label: t("account.logoutConfirm.confirm") },
        cancelButton: { label: t("account.logoutConfirm.cancel") },
      })
      .then(async (confirmed) => {
        if (!confirmed) return;
        await logout();
        navigate(siteMap.public.signIn);
      });
  };

  return (
    <ProtectedContainer bottomNav>
      <PageToolbar title={t("account.title")} />
      <Flex direction="column" align="center" justify="center" gap={1} py={10}>
        <Copy text={t("account.comingSoon")} color={colors.textSecondary} size="normal" />
      </Flex>
      <ButtonPrimary onClick={handleLogout}>{t("account.logout")}</ButtonPrimary>
    </ProtectedContainer>
  );
}
