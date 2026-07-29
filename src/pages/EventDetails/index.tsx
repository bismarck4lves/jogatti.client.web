import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";

import { colors } from "theme";
import siteMap from "routes/siteMap";

import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import Footer from "components/ui/Footer";
import ButtonNext from "components/ui/ButtonNext";
import PageToolbar from "components/ui/PageToolbar";
import MainContainer from "components/ui/MainContainer";

import Participants from "./components/Participants";
import SettingsTools from "./components/SettingsTools";
import GatheringDefinitions from "./components/GatheringDefinitions";
import { EventDetailsProvider, useEventDetails } from "./context";


// Not returned by the gathering endpoint yet — placeholders flagging what's still missing.
const splitPrice = "$splitPrice";

function EventDetailsContent() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const goToPayment = () => navigate(siteMap.public.eventPayment.replace(":id", id!));

  const { queries } = useEventDetails();
  const { data: gathering } = queries.gathering;

  if (!gathering) return null;

  return (
    <MainContainer>
      <PageToolbar
        title={t("eventDetails.toolbar.label", { id: gathering.id })}
        back={() => navigate(-1)}
        actions={<SettingsTools/>}
      />

      <GatheringDefinitions/>

      <Participants/>

      <Footer>
        <Flex direction="column">
          <Flex direction="column" mb={0.5}>
            <Copy text={t("eventDetails.myPart")} color={colors.textMuted} size="xxs" />
          </Flex>
          <Copy text={splitPrice} color={colors.textPrimary} size="xl" weight={700} />
        </Flex>
        <ButtonNext onClick={goToPayment}>{t("eventDetails.pay")}</ButtonNext>
      </Footer>
    </MainContainer>
  );
}

export default function EventDetails() {
  return (
    <EventDetailsProvider>
      <EventDetailsContent />
    </EventDetailsProvider>
  );
}
