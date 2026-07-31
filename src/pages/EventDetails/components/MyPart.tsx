import { useTranslation } from "react-i18next";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import { colors } from "theme";
import { formatBRL } from "utils/currency";
import { useEventDetails } from "../context";
import { getConfirmedCount, getSplitAmount } from "../utils";

function MyPart() {
    const { t } = useTranslation();
    const { queries } = useEventDetails();
    const { data: gathering } = queries.gathering;
    const { data: participants = [] } = queries.participants;

    if (!gathering) return null;

    const splitAmount = getSplitAmount(gathering, getConfirmedCount(participants));

    return (
        <Flex direction="column">
            <Flex direction="column" mb={0.5}>
                <Copy text={t("eventDetails.myPart")} color={colors.textMuted} size="xxs" />
            </Flex>
            <Flex align="baseline" gap={0.5}>
                <Copy text={formatBRL(splitAmount)} color={colors.textPrimary} size="xl" weight={700} tabularNums />
                <Copy text={t("eventDetails.plusFees")} color={colors.textMuted} size="xxs" />
            </Flex>
        </Flex>
    );
}

export default MyPart;
