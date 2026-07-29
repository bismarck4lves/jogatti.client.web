import { useState } from "react";
import { useTranslation } from "react-i18next";

import { colors } from "theme";
import { formatTargetDate } from "utils/date";

import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import Card from "components/ui/Card";
import Badge from "components/ui/Badge";
import { PlaceIcon } from "components/ui/icons";

import { useEventDetails } from "../context";
import LocationSheet from "./LocationSheet";


const eventType = "";

function GatheringDefinitions() {
    const { t } = useTranslation();
    const { queries } = useEventDetails();
    const { data: gathering } = queries.gathering;
    const [locationSheetOpen, setLocationSheetOpen] = useState(false);

    if (!gathering) return null;

    const { date, time } = formatTargetDate(gathering.scheduled_at);

    return (
        <>
            <Flex direction="column" align="flex-start" mb={2}>
                <Badge color={colors.badgeText} backgroundColor={colors.badgeBg}>
                    {t("eventDetails.badge", { eventType, maxPlayers: gathering.max_players })}
                </Badge>
            </Flex>
            <Flex direction="column" mb={1.5}>
                <Copy text={gathering?.gathering_group?.name} color={colors.textPrimary} size="xxl" weight={700} />
            </Flex>
            <Flex direction="column" mb={3}>
                <Copy
                    text={t("eventDetails.date", { date, time, duration: `${gathering.duration_minutes}min` })}
                    color={colors.textMuted}
                    size="xs"
                />
            </Flex>
            <Flex gap={1.5} mb={3}>
                <Flex flex={1} direction="column">
                    <Card
                        label={t("eventDetails.cards.location")}
                        icon={<PlaceIcon sx={{ color: colors.accent, fontSize: "18px" }} />}
                        onClick={() => setLocationSheetOpen(true)}
                    >
                        {gathering.location.name}
                    </Card>
                </Flex>
                <Flex flex={1} direction="column">
                    <Card label={t("eventDetails.cards.court")}>{gathering.court}</Card>
                </Flex>
            </Flex>

            <LocationSheet
                location={gathering.location}
                open={locationSheetOpen}
                onClose={() => setLocationSheetOpen(false)}
            />
        </>
    );
}

export default GatheringDefinitions;