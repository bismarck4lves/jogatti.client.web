import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Box, IconButton } from "@mui/material";
import Copy from "components/ui/Copy";
import { ShareIcon, PublicIcon, LockIcon } from "components/ui/icons";
import { Group } from "interfaces/group";
import { colors } from "theme";
import ShareGroupSheet from "./ShareGroupSheet";

interface Props {
  group: Group;
}

export default function GroupActions({ group }: Props) {
  const { t } = useTranslation();
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 1.6,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          {group.is_public_group ? (
            <PublicIcon sx={{ color: colors.textMuted, fontSize: "18px" }} />
          ) : (
            <LockIcon sx={{ color: colors.textMuted, fontSize: "18px" }} />
          )}
          <Copy text={t("groupSettings.share")} color={colors.textPrimary} size="normal" />
        </Box>

        <IconButton
          onClick={() => setShareOpen(true)}
          size="small"
          sx={{
            backgroundColor: colors.accentBg,
            borderRadius: "100%",
            width: 32,
            height: 32,
            "&:hover": { backgroundColor: colors.accentBg },
          }}
        >
          <ShareIcon sx={{ color: colors.accent, fontSize: "16px" }} />
        </IconButton>
      </Box>

      <ShareGroupSheet group={group} open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}
