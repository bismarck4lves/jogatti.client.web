import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import ProtectedContainer from "components/ui/ProtectedContainer";
import PageToolbar from "components/ui/PageToolbar";
import GatheringHistory from "components/GatheringWizard/GatheringHistory";
import { mapGatheringToFormData } from "components/GatheringWizard/mapGatheringToFormData";
import type { FormData } from "components/GatheringWizard/steps";
import gatheringService from "services/gatheringService";
import gatheringKeys from "queryKeys/gatheringKeys";

export default function GatheringHistoryPage() {
  const { groupId, gatheringId } = useParams<{ groupId: string; gatheringId: string }>();
  const navigate = useNavigate();

  const { data: gathering } = useQuery({
    queryKey: gatheringKeys.detail(groupId!, gatheringId!),
    queryFn: () => gatheringService.retrieve(groupId!, gatheringId!),
    enabled: !!groupId && !!gatheringId,
  });

  const methods = useForm<FormData>({
    defaultValues: {
      payAfterConfirmation: false,
      hasWaitlist: false,
      durationUnit: "hours",
    },
  });

  useEffect(() => {
    if (!gathering) return;
    methods.reset({ ...methods.getValues(), ...mapGatheringToFormData(gathering) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gathering]);

  if (!gathering) return null;

  return (
    <ProtectedContainer>
      <PageToolbar back={() => navigate(-1)} />
      <FormProvider {...methods}>
        <GatheringHistory onClose={() => navigate(-1)} />
      </FormProvider>
    </ProtectedContainer>
  );
}
