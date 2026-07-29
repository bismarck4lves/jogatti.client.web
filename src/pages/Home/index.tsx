import { useTranslation } from "react-i18next";
import MainContainer from "components/ui/MainContainer";
import PageToolbar from "components/ui/PageToolbar";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { colors } from "theme";
import GatheringGroups from "./components/GatheringGroups";
import CreateGatheringGroup from "./components/CreateGatheringGroup";

export default function Home() {
  const { t } = useTranslation();

  return (
    <MainContainer footer={false}>
      <PageToolbar title={t("home.title")} actions={<CreateGatheringGroup />} />

      <Flex direction="column" mb={1.5}>
        <Copy text={t("home.myGroups")} color={colors.textMuted} size="xxs" />
      </Flex>

      <GatheringGroups />
    </MainContainer>
  );
}
