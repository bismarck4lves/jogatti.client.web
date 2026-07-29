import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Box, CircularProgress, IconButton, InputAdornment, Switch, TextField } from "@mui/material";
import BottomSheet from "components/ui/BottomSheet";
import Copy from "components/ui/Copy";
import Flex from "components/ui/Flex";
import { CheckIcon, ContentCopyIcon, LockIcon, PublicIcon } from "components/ui/icons";
import groupService from "services/groupService";
import groupKeys from "queryKeys/groupKeys";
import siteMap from "routes/siteMap";
import { Group } from "interfaces/group";
import { colors } from "theme";

type Visibility = "private" | "public";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    color: colors.textPrimary,
    borderRadius: "12px",
    "& fieldset": { borderColor: colors.textMuted },
    "&:hover fieldset": { borderColor: colors.textSecondary },
    "&.Mui-focused fieldset": { borderColor: colors.accent },
  },
};

const switchSx = {
  "& .MuiSwitch-switchBase.Mui-checked": { color: colors.accent },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: colors.accent },
};

interface Props {
  group: Group;
  open: boolean;
  onClose: () => void;
}

export default function ShareGroupSheet({ group, open, onClose }: Props) {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [copied, setCopied] = useState(false);

  const link = `${window.location.origin}/#${siteMap.public.joinGroup.replace(":code", group.code)}`;
  const [linkValue, setLinkValue] = useState(link);

  useEffect(() => setLinkValue(link), [link]);

  const { mutate, isPending } = useMutation({
    mutationFn: (is_public_group: boolean) => groupService.update(id!, { is_public_group }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.detail(id!) });
    },
  });

  const visibility: Visibility = group.is_public_group ? "public" : "private";

  const handleVisibilityChange = (isPublic: boolean) => {
    if (isPublic !== group.is_public_group) mutate(isPublic);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(linkValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <BottomSheet open={open} title={t("groupSettings.shareModal.title")} onClose={onClose}>
      <Box sx={{ pb: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: colors.bgPage,
            borderRadius: "12px",
            px: 2,
            py: 1.5,
            mb: 2.5,
          }}
        >
          <Flex gap={1.5} align="center">
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                backgroundColor: colors.accentBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {visibility === "public" ? (
                <PublicIcon sx={{ color: colors.accent, fontSize: "18px" }} />
              ) : (
                <LockIcon sx={{ color: colors.accent, fontSize: "18px" }} />
              )}
            </Box>
            <Box>
              <Copy text={t("groupSettings.shareModal.visibility")} color={colors.textPrimary} size="normal" />
              <Copy text={t(`groupSettings.shareModal.${visibility}Hint`)} color={colors.textMuted} size="xxs" />
            </Box>
          </Flex>

          {isPending ? (
            <CircularProgress size={22} sx={{ color: colors.accent, mr: 1.5 }} />
          ) : (
            <Switch
              checked={visibility === "public"}
              onChange={(e) => handleVisibilityChange(e.target.checked)}
              sx={switchSx}
            />
          )}
        </Box>

        <TextField
          value={linkValue}
          onChange={(e) => setLinkValue(e.target.value)}
          fullWidth
          size="small"
          sx={fieldSx}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleCopy}
                  size="small"
                  sx={{ color: copied ? colors.statusPago : colors.accent }}
                >
                  {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>
    </BottomSheet>
  );
}
