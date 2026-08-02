import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Box } from "@mui/material";
import SocialSignInButtons from "components/Shared/SocialSignInButtons";
import MainContainer from "components/ui/MainContainer";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import { colors } from "theme";
import siteMap from "routes/siteMap";

function getSafeNext(next: string | null): string | null {
  if (!next) return null;
  if (!next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export default function Signin() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const next = getSafeNext(searchParams.get("next"));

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
                <Copy text={t("signin.headline")} size="display" weight={700} color={colors.textPrimary} />
                <Copy text={t("signin.headlineAccent")} size="display" weight={900} color={colors.accent} />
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
                <SocialSignInButtons onSignIn={() => navigate(next ?? siteMap.protected.home)} />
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
