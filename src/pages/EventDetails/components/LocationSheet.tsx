import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import BottomSheet from "components/ui/BottomSheet";
import ButtonPrimary from "components/ui/ButtonPrimary";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";

import { GatheringLocation } from "services/gatheringService";
import { colors } from "theme";

interface Props {
  location: GatheringLocation;
  open: boolean;
  onClose: () => void;
}

export default function LocationSheet({ location, open, onClose }: Props) {
  const { t } = useTranslation();

  return (
    <BottomSheet open={open} title={t("eventDetails.cards.location")} onClose={onClose}>
      <Box sx={{ pb: 3 }}>
        <Flex gap={1.5} align="center" mb={location.address ? 2 : 3}>
          <Copy text={location.name} color={colors.textPrimary} size="lg" weight={600} />
        </Flex>

        {location.address && (
          <Box sx={{ mb: 3 }}>
            <Copy text={location.address} color={colors.textSecondary} size="normal" />
          </Box>
        )}

        {location.map_url && (
          <ButtonPrimary onClick={() => window.open(location.map_url, "_blank", "noopener,noreferrer")}>
            {t("eventDetails.locationSheet.openMap")}
          </ButtonPrimary>
        )}
      </Box>
    </BottomSheet>
  );
}
