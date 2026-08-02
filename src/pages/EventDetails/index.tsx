import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";

import siteMap from "routes/siteMap";

import Footer from "components/ui/Footer";
import ButtonNext from "components/ui/ButtonNext";
import PageToolbar from "components/ui/PageToolbar";
import ProtectedContainer from "components/ui/ProtectedContainer";

import Participants from "./components/Participants";
import SettingsTools from "./components/SettingsTools";
import GatheringDefinitions from "./components/GatheringDefinitions";
import MyPart from "./components/MyPart";
import { EventDetailsProvider, useEventDetails } from "./context";
import { getConfirmedCount, getOpenSpots } from "./utils";


function EventDetailsContent() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { queries, methods, stored } = useEventDetails();
  const goToPayment = () =>
    navigate(siteMap.protected.eventPayment.replace(":groupId", stored.groupId!).replace(":gatheringId", stored.gatheringId!));

  const { data: gathering } = queries.gathering;
  const { data: participants = [] } = queries.participants;

  if (!gathering) return null;

  const isParticipant = !!gathering.me;
  const openSpots = getOpenSpots(gathering.max_players, getConfirmedCount(participants));

  return (
    <ProtectedContainer layout="fixed">
      <Box sx={{ flexShrink: 0 }}>
        <PageToolbar
          title={t("eventDetails.toolbar.label", { id: gathering.id })}
          back={() => navigate(-1)}
          actions={<SettingsTools/>}
        />

        <GatheringDefinitions/>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 14 }}>
        <Participants/>
      </Box>

      <Footer>
        {isParticipant ? (
          <>
            <MyPart/>
            <ButtonNext onClick={goToPayment}>{t("eventDetails.pay")}</ButtonNext>
          </>
        ) : (
          <ButtonNext onClick={methods.join} loading={queries.join.isPending} fullWidth>
            {openSpots > 0 ? t("eventDetails.join") : t("eventDetails.joinWaitlist")}
          </ButtonNext>
        )}
      </Footer>
    </ProtectedContainer>
  );
}

export default function EventDetails() {
  return (
    <EventDetailsProvider>
      <EventDetailsContent />
    </EventDetailsProvider>
  );
}
