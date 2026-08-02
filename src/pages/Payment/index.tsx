import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import Footer from "components/ui/Footer";
import List from "components/ui/List";
import MainButton from "components/ui/MainButton";
import { colors } from "theme";
import siteMap from "routes/siteMap";
import { PaymentMethod } from "interfaces/payment";
import paymentService from "services/paymentService";
import paymentKeys from "queryKeys/paymentKeys";
import AmountCard from "./components/AmountCard";
import PaymentMethodTabs from "./components/PaymentMethodTabs";
import SavedCardRow from "./components/SavedCardRow";
import AddCardButton from "./components/AddCardButton";
import PixPayment from "./components/PixPayment";

const PAYMENT_METHODS: PaymentMethod[] = ["PIX", "CREDIT", "DEBIT"];

export default function Payment() {
  const { gatheringId, groupId } = useParams<{ gatheringId: string; groupId: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const goToSuccess = () =>
    navigate(siteMap.protected.paymentSuccess.replace(":groupId", groupId!).replace(":gatheringId", gatheringId!));

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("CREDIT");
  const [selectedCardId, setSelectedCardId] = useState<string>("1");

  const { data: payment } = useQuery({
    queryKey: paymentKeys.detail(gatheringId!),
    queryFn: () => paymentService.retrieve(gatheringId!),
    enabled: !!gatheringId,
  });

  if (!payment) return null;

  return (
    <ProtectedContainer backgroundColor={colors.paymentBgPage}>
      <PageToolbar title={t("payment.title")} back={() => navigate(-1)} variant="light" />

      <AmountCard
        label={t("payment.youPay")}
        amount={payment.amount}
        breakdown={payment.breakdown}
      />

      <PaymentMethodTabs
        methods={PAYMENT_METHODS}
        selected={selectedMethod}
        onChange={setSelectedMethod}
      />

      {selectedMethod === "PIX" ? (
        <PixPayment hash={payment.pix.hash} />
      ) : (
        <>
          <Flex direction="column" mb={1}>
            <Copy text={t("payment.savedCards")} color={colors.paymentTextMuted} size="xxs" />
          </Flex>

          <List
            data={payment.savedCards}
            keyExtractor={(card) => card.id}
            renderItem={(card) => (
              <SavedCardRow
                card={card}
                selected={selectedCardId === card.id}
                onSelect={() => setSelectedCardId(card.id)}
              />
            )}
          />

          <AddCardButton label={t("payment.addCard")} />
        </>
      )}

      <Footer backgroundColor={colors.bgPage}>
        <MainButton onClick={goToSuccess} variant="accent">{t("payment.confirm")}</MainButton>
      </Footer>
    </ProtectedContainer>
  );
}
