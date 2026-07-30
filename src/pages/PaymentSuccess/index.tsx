import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import ProtectedContainer from "components/ui/ProtectedContainer";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import Footer from "components/ui/Footer";
import ButtonPrimary from "components/ui/ButtonPrimary";
import { CheckCircleIcon } from "components/ui/icons";
import { colors } from "theme";
import siteMap from "routes/siteMap";
import paymentService from "services/paymentService";
import paymentKeys from "queryKeys/paymentKeys";
import ReceiptRow from "./components/ReceiptRow";

export default function PaymentSuccess() {
  const { id, groupId } = useParams<{ id: string; groupId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: receipt } = useQuery({
    queryKey: paymentKeys.receipt(id!),
    queryFn: () => paymentService.confirm(id!),
    enabled: !!id,
  });

  if (!receipt) return null;

  const goToEvent = () =>
    navigate(siteMap.protected.eventDetails.replace(":groupId", groupId!).replace(":id", id!));

  return (
    <ProtectedContainer backgroundColor={colors.paymentBgPage}>
      <Flex direction="column" align="center" mb={4} mt={4} gap={2}>
        <CheckCircleIcon sx={{ fontSize: 64, color: "#5A9E6F" }} />

        <Flex direction="column" align="center" gap={0}>
          <Copy
            text={t("paymentSuccess.headline")}
            color={colors.paymentText}
            size="xxl"
            weight={700}
            font="Georgia, serif"
          />
          <Copy
            text={t("paymentSuccess.headlineAccent")}
            color={colors.accent}
            size="xxl"
            weight={700}
            font="Georgia, serif"
            italic
          />
        </Flex>

        <Flex direction="column" align="center" gap={0.5}>
          <Copy text={t("paymentSuccess.subtitle1")} color={colors.paymentTextMuted} size="xs" />
          <Copy text={t("paymentSuccess.subtitle2")} color={colors.paymentTextMuted} size="xs" />
        </Flex>
      </Flex>

      <Box sx={{ backgroundColor: colors.paymentBgRow, borderRadius: "16px", px: 2.5, mb: 4 }}>
        <ReceiptRow label={t("paymentSuccess.receipt.event")} value={receipt.eventTitle} />
        <ReceiptRow label={t("paymentSuccess.receipt.when")} value={receipt.when} />
        <ReceiptRow label={t("paymentSuccess.receipt.location")} value={receipt.location} />
        <ReceiptRow label={t("paymentSuccess.receipt.method")} value={receipt.method} />
        <ReceiptRow label={t("paymentSuccess.receipt.transaction")} value={receipt.transactionId} />
        <ReceiptRow label={t("paymentSuccess.receipt.total")} value={receipt.total} last highlight />
      </Box>

      <Footer backgroundColor={colors.bgPage}>
        <ButtonPrimary onClick={goToEvent}>{t("paymentSuccess.backToEvent")}</ButtonPrimary>
      </Footer>
    </ProtectedContainer>
  );
}
