import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import Copy from "components/ui/Copy";
import gatheringService from "services/gatheringService";
import siteMap from "routes/siteMap";
import { colors } from "theme";
import GathearHero from "./GathearHero";

export default function Gathear() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: gathering, isLoading } = useQuery({
    queryKey: ["group", id, "gatherings", "next"],
    queryFn: () => gatheringService.next(id!),
    enabled: !!id,
  });

  if (isLoading) return null;

  if (!gathering) {
    return <Copy text={t("groupDetail.noNextPlay")} color={colors.textSecondary} size="normal" />;
  }

  const goToEvent = () =>
    navigate(`${siteMap.public.eventDetails.replace(":id", String(gathering.id))}?groupId=${id}`);

  return <GathearHero gathering={gathering} onClick={goToEvent} />;
}
