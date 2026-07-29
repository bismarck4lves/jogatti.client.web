import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { IconButton } from "@mui/material";
import MainContainer from "components/ui/MainContainer";
import PageToolbar from "components/ui/PageToolbar";
import Tabs from "components/ui/Tabs";
import Flex from "components/ui/Flex";
import { AddIcon, TuneIcon } from "components/ui/icons";
import { colors } from "theme";
import groupService from "services/groupService";
import siteMap from "routes/siteMap";
import GroupRules from "./components/GroupRules";
import GroupGatherings from "./components/GroupGatherings";
import Gathear from "./components/Gathear";

type Tab = "history" | "rules";

export default function GroupDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("history");

  const { data: group } = useQuery({
    queryKey: ["group", id],
    queryFn: () => groupService.retrieve(id!),
    enabled: !!id,
  });

  if (!group) return null;

  const tabs = [
    { id: "history" as Tab, label: t("groupDetail.tabs.history") },
    { id: "rules" as Tab, label: t("groupDetail.tabs.rules") },
  ];

  const tabsComponents = {
    history: <GroupGatherings />,
    rules: <GroupRules />
  }

  const membersCount = group.members_count ?? 0;

  return (
    <MainContainer footer={false}>
      <PageToolbar
        title={group.name}
        onTitlePress={() => {
          navigate(siteMap.public.groupSettings.replace(":id", group.id))
        }}
        subtitle={membersCount === 1 ? `${membersCount} membro` : `${membersCount} membros`}
        back={() => navigate(-1)}
        actions={
          <Flex gap={1}>
            <IconButton
              onClick={() => navigate(siteMap.public.groupSettings.replace(":id", id!))}
              size="small"
              sx={{
                backgroundColor: colors.bgCard,
                borderRadius: "10px",
                width: 36,
                height: 36,
                "&:hover": { backgroundColor: colors.bgCard },
              }}
            >
              <TuneIcon sx={{ color: colors.textSecondary, fontSize: "18px" }} />
            </IconButton>
            <IconButton
              onClick={() => navigate(siteMap.public.newGathering.replace(":id", id!))}
              size="small"
              sx={{
                backgroundColor: colors.bgCard,
                borderRadius: "10px",
                width: 36,
                height: 36,
                "&:hover": { backgroundColor: colors.bgCard },
              }}
            >
              <AddIcon sx={{ color: colors.textSecondary, fontSize: "18px" }} />
            </IconButton>
          </Flex>
        }
      />
      <Gathear />

      <Tabs<Tab> items={tabs} selected={activeTab} onChange={setActiveTab} />
      
      {tabsComponents[activeTab]}
    </MainContainer>
  );
}
