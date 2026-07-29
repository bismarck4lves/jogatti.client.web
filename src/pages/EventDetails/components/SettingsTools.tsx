import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import siteMap from "routes/siteMap";

import { NotificationsNoneIcon, TuneIcon } from "components/ui/icons";


function SettingsTools() {
    const navigate = useNavigate();
    const { id: gatheringId } = useParams<{ id: string }>();
    const [searchParams] = useSearchParams();
    const groupId = searchParams.get("groupId");

    const goToEdit = () => {
        if (!groupId || !gatheringId) return;
        navigate(siteMap.public.editGathering.replace(":id", groupId).replace(":gatheringId", gatheringId));
    };

    return (
        <Flex gap={1}>
            <NotificationsNoneIcon sx={{ color: colors.textSecondary, fontSize: "22px" }} />
            <TuneIcon onClick={goToEdit} sx={{ color: colors.textSecondary, fontSize: "22px", cursor: "pointer" }} />
        </Flex>
    );
}

export default SettingsTools;