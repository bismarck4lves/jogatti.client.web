import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import SocialSignInButtons from "components/Shared/SocialSignInButtons";
import MainContainer from "components/ui/MainContainer";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import { colors } from "theme";
import siteMap from "routes/siteMap";

export default function Signin() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <MainContainer backgroundColor={colors.bgSignin} footer={false}>
      <Box sx={{
        flexDirection: "column",
        minHeight: "calc(100dvh - 48px)"
      }}>
        <div style={{
          marginTop: 30
        }}>
          <Flex
            direction="column"
            gap={8}
          >
            <Flex
              direction="column"
              flex={1}
              justify="center"
              gap={2}
              px={1}
            >
              <Flex direction="column">
                <Copy text={t("signin.headline")} size="display" weight={700} color={colors.textPrimary} font="Georgia, serif" />
                <Copy text={t("signin.headlineAccent")} size="display" weight={700} color={colors.accent} font="Georgia, serif" />
              </Flex>
              <Copy text={t("signin.subtitle")} size="normal" color={colors.textSecondary} />
            </Flex>
            <div style={{
              marginTop: 30
            }}>
              <Flex

                direction="column"
                gap={3}
              >
                <SocialSignInButtons onSignIn={() => navigate(siteMap.protected.home)} />
                <Copy
                  style={{ textAlign: "center" }}
                  text={t("signin.terms")} size="xxs" color={colors.textMuted} />
              </Flex>
            </div>
          </Flex>
        </div>
      </Box>
    </MainContainer>
  );
}
