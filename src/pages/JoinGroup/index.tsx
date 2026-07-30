import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Avatar, CircularProgress } from "@mui/material";
import ProtectedContainer from "components/ui/ProtectedContainer";
import Flex from "components/ui/Flex";
import Copy from "components/ui/Copy";
import ButtonPrimary from "components/ui/ButtonPrimary";
import SocialSignInButtons from "components/Shared/SocialSignInButtons";
import siteMap from "routes/siteMap";
import { colors } from "theme";
import groupService from "services/groupService";
import joinRequestService from "services/joinRequestService";
import { isAuthenticated } from "services/authService";
import groupKeys from "queryKeys/groupKeys";
import joinRequestKeys from "queryKeys/joinRequestKeys";

export default function JoinGroup() {
  const { code } = useParams<{ code: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const hasRequestedRef = useRef(false);
  const [authed, setAuthed] = useState(isAuthenticated());

  const { data: group } = useQuery({
    queryKey: groupKeys.byCode(code!),
    queryFn: () => groupService.retrieveByCode(code!),
    enabled: !!code,
  });

  const groupId = group?.id;

  const { data: myRequest, isFetched: isMyRequestFetched } = useQuery({
    queryKey: joinRequestKeys.me(String(groupId)),
    queryFn: () => joinRequestService.me(groupId!),
    enabled: !!groupId && authed,
  });

  const { mutate: requestToJoin, isPending: isRequesting, isError: createFailed } = useMutation({
    mutationFn: () => joinRequestService.create(groupId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: joinRequestKeys.me(String(groupId)) });
    },
    onError: () => {
      queryClient.invalidateQueries({ queryKey: joinRequestKeys.me(String(groupId)) });
    },
  });

  useEffect(() => {
    if (!authed || !isMyRequestFetched || myRequest !== null || hasRequestedRef.current) return;
    hasRequestedRef.current = true;
    requestToJoin();
  }, [authed, isMyRequestFetched, myRequest, requestToJoin]);

  useEffect(() => {
    if (!groupId) return;
    // Approved requests redirect silently; a create failure with no request on
    // record (e.g. "already a member") means the user is already in the group.
    if (myRequest?.status === "approved" || (createFailed && myRequest === null)) {
      navigate(siteMap.protected.groupDetail.replace(":id", String(groupId)), { replace: true });
    }
  }, [myRequest, createFailed, groupId, navigate]);

  const showMessage = myRequest?.status === "pending" || myRequest?.status === "rejected";
  const goHome = () => navigate(siteMap.protected.home);

  const groupHeader = (
    <Flex direction="column" justify="center" align="center" py={10} gap={3} px={2}>
      <Avatar
        src={group?.picture}
        sx={{ width: 72, height: 72, backgroundColor: colors.accent, fontSize: "28px", fontWeight: 700 }}
      >
        {group?.name?.trim().charAt(0).toUpperCase() ?? "?"}
      </Avatar>

      <Copy text={group?.name}
        size="xxl"
        weight={700}
      />
    </Flex>
  );

  if (!authed) {
    return (
      <ProtectedContainer footer={false}>
        {groupHeader}

        <Flex direction="column" justify="center" align="center" py={10} gap={3} px={2}>
          <Copy text={t("joinGroup.signInToContinue")} size="normal" color={colors.textSecondary} />
          <SocialSignInButtons onSignIn={() => setAuthed(true)} />
        </Flex>
      </ProtectedContainer>
    );
  }

  return (
    <ProtectedContainer footer={false}>
      {groupHeader}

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
                  <ButtonPrimary onClick={() => requestToJoin()} loading={isRequesting}>
                    {t("joinGroup.requestAgain")}
                  </ButtonPrimary>
                )}
              </Flex>
            </>
          )
          : <CircularProgress sx={{ color: colors.accent }} />}
      </Flex>
    </ProtectedContainer>
  );
}
