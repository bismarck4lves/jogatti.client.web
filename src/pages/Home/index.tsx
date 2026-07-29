import { useTranslation } from "react-i18next";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import GatheringGroups from "./components/GatheringGroups";
import CreateGatheringGroup from "./components/CreateGatheringGroup";

export default function Home() {
  const { t } = useTranslation();

  return (
    <ProtectedContainer bottomNav>
      <PageToolbar title={t("home.title")} actions={<CreateGatheringGroup />} />
      <GatheringGroups />
    </ProtectedContainer>
  );
}
