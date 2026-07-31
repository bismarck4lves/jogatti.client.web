import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { CircularProgress } from "@mui/material";
import MainContainer from "components/ui/MainContainer";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import { getMe } from "services/authService";
import siteMap from "routes/siteMap";
import { colors } from "theme";

export default function Impersonate() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { isSuccess, isError } = useQuery({
    queryKey: ["impersonate", token],
    queryFn: () => getMe(token!),
    enabled: !!token,
    retry: false,
  });

  useEffect(() => {
    if (!isSuccess || !token) return;
    localStorage.setItem("token", token);
    localStorage.removeItem("refreshToken");
    navigate(siteMap.protected.home, { replace: true });
  }, [isSuccess, token, navigate]);

  const showError = !token || isError;

  return (
    <MainContainer footer={false}>
      <Flex direction="column" justify="center" align="center" py={10} gap={3} px={2}>
        {showError
          ? <Copy text={t("impersonate.invalidToken")} size="normal" color={colors.textSecondary} />
          : <CircularProgress sx={{ color: colors.accent }} />}
      </Flex>
    </MainContainer>
  );
}
