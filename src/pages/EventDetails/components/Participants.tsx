import { useTranslation } from "react-i18next";
import Copy from "components/ui/Copy";
import List from "components/ui/List";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import { PlayerRow } from "./PlayerRow";
import { EmptySpotRow } from "./EmptySpotRow";
import { getUserDisplayName } from "utils/displayText";
import { useEventDetails } from "../context";
import { getOpenSpots } from "../utils";
import ToolBox from "components/ui/ToolBox";
import { Divider } from "@mui/material";


function Participants() {
    const { t } = useTranslation();
    const { queries, methods } = useEventDetails();
    const { data: gathering } = queries.gathering;
    const { data: participants = [] } = queries.participants;

    if (!gathering) return null;

    const meId = gathering.me?.id;

    const activeParticipants = participants.filter((participant) => !participant.is_deleted);

    const toPlayer = (participant: (typeof activeParticipants)[number]) => {
        const status: "PAGO" | "PENDENTE" = participant.is_confirmed ? "PAGO" : "PENDENTE";
        return {
            id: participant.id,
            name: getUserDisplayName(participant.participant),
            pictureUrl: participant.userprofile?.picture_url,
            joinedAt: participant.joined_at,
            isMe: participant.participant.id === meId,
            status,
            statusLabel: t(`eventDetails.status.${status}`),
        };
    };

    const confirmedPlayers = activeParticipants.filter((participant) => participant.is_primary).map(toPlayer);
    const waitlistPlayers = activeParticipants.filter((participant) => !participant.is_primary).map(toPlayer);
    const openSpots = getOpenSpots(gathering.max_players, confirmedPlayers.length);

    return (
        <>
            <Flex direction="column" mb={3}>
                <Flex gap={1} align="center" mb={1.5}>
                    <Copy text={t("eventDetails.confirmed")} color={colors.textMuted} size="xxs" />
                    <Copy
                        text={`${confirmedPlayers.length} / ${gathering.max_players}`}
                        color={colors.accent}
                        size="xxs"
                        weight={600}
                    />
                </Flex>
                <Flex direction="column" gap={2}>
                <ToolBox>
                    <List
                        data={confirmedPlayers}
                        keyExtractor={(player) => String(player.id)}
                        renderItem={(player, index) => (
                            <>
                                <PlayerRow
                                    pictureUrl={player.pictureUrl}
                                    name={player.name}
                                    joinedAt={player.joinedAt}
                                    status={player.status}
                                    statusLabel={player.statusLabel}
                                    avatarColor={colors.avatarConfirmed}
                                    isMe={player.isMe}
                                    leaveLabel={t("eventDetails.leave")}
                                    onLeave={methods.leave}
                                    isLeaving={queries.leave.isPending}
                                />
                                {/* {index < confirmedPlayers.length - 1 && <Divider/>} */}
                                 <Divider/>
                            </>

                        )}
                    />
                {Array.from({ length: openSpots }).map((_, index) => (
                    <EmptySpotRow
                        key={`empty-spot-${index}`}
                        label={t("eventDetails.openSpot")}
                        showBorder={index < openSpots - 1}
                    />
                ))}
                </ToolBox>
                </Flex>
            </Flex>

            {waitlistPlayers.length > 0 && (
                <Flex direction="column" mb={3}>
                    <Flex gap={1} align="center" mb={1.5}>
                        <Copy text={t("eventDetails.waitlist")} color={colors.textMuted} size="xxs" />
                    </Flex>
                    <List
                        data={waitlistPlayers}
                        keyExtractor={(player) => String(player.id)}
                        renderItem={(player) => (
                            <PlayerRow
                                pictureUrl={player.pictureUrl}
                                name={player.name}
                                joinedAt={player.joinedAt}
                                status={player.status}
                                statusLabel={player.statusLabel}
                                avatarColor={colors.avatarConfirmed}
                                isMe={player.isMe}
                                leaveLabel={t("eventDetails.leave")}
                                onLeave={methods.leave}
                                isLeaving={queries.leave.isPending}
                            />
                        )}
                    />
                </Flex>
            )}
        </>
    );
}

export default Participants;
