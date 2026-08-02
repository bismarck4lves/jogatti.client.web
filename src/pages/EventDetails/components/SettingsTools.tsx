import { useNavigate } from "react-router-dom";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import siteMap from "routes/siteMap";

import { NotificationsNoneIcon, TuneIcon } from "components/ui/icons";
import { useEventDetails } from "../context";

function SettingsTools() {
    const navigate = useNavigate();
    const { queries, stored } = useEventDetails();
    const { data: gathering } = queries.gathering;

    const goToEdit = () => {
        const { groupId, gatheringId } = stored;
        if (!groupId || !gatheringId || !gathering) return;

        const isPastGathering = new Date(gathering.scheduled_at) < new Date();
        const path = isPastGathering
            ? siteMap.protected.gatheringHistory.replace(":groupId", groupId).replace(":gatheringId", gatheringId)
            : siteMap.protected.editGathering.replace(":groupId", groupId).replace(":gatheringId", gatheringId);

        navigate(path);
    };

    return (
        <Flex gap={1}>
            <NotificationsNoneIcon sx={{ color: colors.textSecondary, fontSize: "22px" }} />
            <TuneIcon onClick={goToEdit} sx={{ color: colors.textSecondary, fontSize: "22px", cursor: "pointer" }} />
        </Flex>
    );
}

export default SettingsTools;
