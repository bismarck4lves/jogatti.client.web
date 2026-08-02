import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import gatheringService from "services/gatheringService";
import gatheringKeys from "queryKeys/gatheringKeys";
import siteMap from "routes/siteMap";
import GathearHero from "./GathearHero";

export default function Gathear() {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();

  const { data: gathering, isLoading } = useQuery({
    queryKey: gatheringKeys.next(groupId!),
    queryFn: () => gatheringService.next(groupId!),
    enabled: !!groupId,
  });

  if (isLoading) return null;

  if (!gathering) {
    return <></>
  }

  const goToEvent = () =>
    navigate(siteMap.protected.eventDetails.replace(":groupId", groupId!).replace(":gatheringId", String(gathering.id)));

  return <GathearHero gathering={gathering} onClick={goToEvent} />;
}
