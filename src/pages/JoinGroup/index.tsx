import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, CircularProgress } from "@mui/material";
import MainContainer from "components/ui/MainContainer";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import ButtonPrimary from "components/ui/ButtonPrimary";
import siteMap from "routes/siteMap";
import { colors } from "theme";
import groupService from "services/groupService";
import joinRequestService from "services/joinRequestService";

export default function JoinGroup() {
  const { code } = useParams<{ code: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const hasRequestedRef = useRef(false);

  const { data: group } = useQuery({
    queryKey: ["GROUP_BY_CODE", code],
    queryFn: () => groupService.retrieveByCode(code!),
    enabled: !!code,
  });

  const groupId = group?.id;

  const { data: myRequest, isFetched: isMyRequestFetched } = useQuery({
    queryKey: ["JOIN_REQUEST_ME", groupId],
    queryFn: () => joinRequestService.me(groupId!),
    enabled: !!groupId,
  });

  const { mutate: requestToJoin, isPending: isRequesting, isError: createFailed } = useMutation({
    mutationFn: () => joinRequestService.create(groupId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["JOIN_REQUEST_ME", groupId] });
    },
    onError: () => {
      queryClient.invalidateQueries({ queryKey: ["JOIN_REQUEST_ME", groupId] });
    },
  });

  useEffect(() => {
    if (!isMyRequestFetched || myRequest !== null || hasRequestedRef.current) return;
    hasRequestedRef.current = true;
    requestToJoin();
  }, [isMyRequestFetched, myRequest, requestToJoin]);

  useEffect(() => {
    if (!groupId) return;
    // Approved requests redirect silently; a create failure with no request on
    // record (e.g. "already a member") means the user is already in the group.
    if (myRequest?.status === "approved" || (createFailed && myRequest === null)) {
      navigate(siteMap.public.groupDetail.replace(":id", String(groupId)), { replace: true });
    }
  }, [myRequest, createFailed, groupId, navigate]);

  const showMessage = myRequest?.status === "pending" || myRequest?.status === "rejected";
  const goHome = () => navigate(siteMap.public.home);

  return (
    <MainContainer footer={false}>
      <Flex direction="column" justify="center" align="center" py={10} gap={3} px={2}>
        <Avatar sx={{ width: 72, height: 72, backgroundColor: colors.accent, fontSize: "28px", fontWeight: 700 }}>
          {group?.name?.trim().charAt(0).toUpperCase() ?? "?"}
        </Avatar>

        <Copy text={group?.name}
          size="xxl"
          weight={700}
        />
      </Flex>

      <Flex direction="column" justify="center" align="center" py={10} gap={3} px={2}>
        {showMessage
          ? (
            <>
              <Copy text={t(`joinGroup.${myRequest!.status}`)} size="normal" color={colors.textSecondary} />
              <Flex direction="column" gap={1.5}>
                <ButtonPrimary 
                  onClick={goHome}
                >{t("joinGroup.backToHome")}</ButtonPrimary>
                {myRequest!.status === "rejected" && (
                  <ButtonPrimary onClick={() => requestToJoin()}>
                    {isRequesting
                      ? <CircularProgress size={20} sx={{ color: colors.textPrimary }} />
                      : t("joinGroup.requestAgain")}
                  </ButtonPrimary>
                )}
              </Flex>
            </>
          )
          : <CircularProgress sx={{ color: colors.accent }} />}
      </Flex>
    </MainContainer>
  );
}
