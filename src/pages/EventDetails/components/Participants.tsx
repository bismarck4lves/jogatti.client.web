import { useParams, useSearchParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import Copy from "components/ui/Copy";
import List from "components/ui/List";
import Flex from "components/ui/Flex";
import ButtonNext from "components/ui/ButtonNext";
import { colors } from "theme";
import gatheringService from "services/gatheringService";
import { PlayerRow } from "./PlayerRow";
import { MySpot } from "./MySpot";
import { getInitials, getUserDisplayName } from "utils/displayText";
import { useEventDetails } from "../context";
import { useConfirmAction } from "components/Shared/ConfirmAction";


function Participants() {
    const { t } = useTranslation();
    const { id } = useParams<{ id: string }>();
    const [searchParams] = useSearchParams();
    const groupId = searchParams.get("groupId");
    const queryClient = useQueryClient();

    const { queries } = useEventDetails();
    const { data: gathering } = queries.gathering;

    const { data: participants = [] } = useQuery({
        queryKey: ["group", groupId, "gatherings", id, "participants"],
        queryFn: () => gatheringService.participants(groupId!, id!),
        enabled: !!id && !!groupId,
    });

    const { mutate: join, isPending: isJoining } = useMutation({
        mutationFn: () => gatheringService.join(groupId!, id!),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["group", groupId, "gatherings", id, "participants"] });
            queryClient.invalidateQueries({ queryKey: ["GATHERINGS_DETAIL", groupId, "gatherings", id] });
        },
    });

    const { mutate: leave, isPending: isLeaving } = useMutation({
        mutationFn: () => gatheringService.leave(groupId!, id!),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["group", groupId, "gatherings", id, "participants"] });
            queryClient.invalidateQueries({ queryKey: ["GATHERINGS_DETAIL", groupId, "gatherings", id] });
        },
    });

    const confirmation = useConfirmAction();

    const handleLeave = () => {
        confirmation
            .open({
                title: t("eventDetails.leaveConfirm.title"),
                message: t("eventDetails.leaveConfirm.message"),
                confirmButton: { label: t("eventDetails.leaveConfirm.confirm") },
                cancelButton: { label: t("eventDetails.leaveConfirm.cancel") },
            })
            .then((confirmed) => {
                if (confirmed) leave();
            });
    };

    if (!gathering) return null;

    const me = gathering.me && {
        name: getUserDisplayName(gathering.me),
        initials: getInitials(gathering.me.first_name, gathering.me.last_name),
    };

    const activeParticipants = participants.filter((participant) => !participant.is_deleted);

    const toPlayer = (participant: (typeof activeParticipants)[number]) => {
        const { first_name, last_name } = participant.participant;
        const status: "PAGO" | "PENDENTE" = participant.is_confirmed ? "PAGO" : "PENDENTE";
        return {
            id: participant.id,
            name: getUserDisplayName(participant.participant),
            initials: getInitials(first_name, last_name),
            status,
            statusLabel: t(`eventDetails.status.${status}`),
        };
    };

    const confirmedPlayers = activeParticipants.filter((participant) => participant.is_primary).map(toPlayer);
    const waitlistPlayers = activeParticipants.filter((participant) => !participant.is_primary).map(toPlayer);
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
                <List
                    data={confirmedPlayers}
                    keyExtractor={(player) => String(player.id)}
                    renderItem={(player) => (
                        <PlayerRow
                            initials={player.initials}
                            name={player.name}
                            status={player.status}
                            statusLabel={player.statusLabel}
                            avatarColor={colors.avatarConfirmed}
                        />
                    )}
                />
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
                                initials={player.initials}
                                name={player.name}
                                status={player.status}
                                statusLabel={player.statusLabel}
                                avatarColor={colors.avatarConfirmed}
                            />
                        )}
                    />
                </Flex>
            )}

            <Flex direction="column">
                <Flex direction="column" mb={1.5}>
                    <Copy text={t("eventDetails.mySlot")} color={colors.textMuted} size="xxs" />
                </Flex>
                {me ? (
                    <MySpot
                        initials={me.initials}
                        name={me.name}
                        leaveLabel={t("eventDetails.leave")}
                        onLeave={handleLeave}
                        isLeaving={isLeaving}
                    />
                ) : (
                    <ButtonNext onClick={() => !isJoining && join()}>{t("eventDetails.join")}</ButtonNext>
                )}

            </Flex>
        </>
    );
}

export default Participants;