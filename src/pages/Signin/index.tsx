import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppleButton from "./components/AppleButton";
import GoogleButton from "./components/GoogleButton";
import siteMap from "../../routes/siteMap";
import MainContainer from "components/ui/MainContainer";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import { colors } from "theme";

const invitedName = "Carlos";
const inviterName = "Lucas Andrade";
const dayName = "domingo";

export default function Signin() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <MainContainer backgroundColor={colors.bgSignin} footer={false}>
      <Flex direction="column" justify="center" align="center" py={6} gap={10} px={1}>
        <Flex direction="column">
          <Flex direction="column" mb={1}>
            <Copy text={t("signin.headline")} size="display" weight={700} color={colors.textPrimary} font="Georgia, serif" />
          </Flex>
          <Copy text={`${invitedName}.`} size="display" weight={700} color={colors.accent} italic font="Georgia, serif" />
          <Flex direction="column" mt={2}>
            <Copy text={t("signin.eventDescription", { inviterName, dayName })} size="normal" color={colors.textSecondary} />
          </Flex>
        </Flex>

        <Flex direction="column" gap={2}>
          <AppleButton onClick={() => navigate(siteMap.public.home)} />
          <GoogleButton />
        </Flex>
      </Flex>
    </MainContainer>
  );
}
