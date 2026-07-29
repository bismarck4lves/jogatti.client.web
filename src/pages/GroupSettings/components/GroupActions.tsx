import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import { ShareIcon, ChevronRightIcon } from "components/ui/icons";
import { Group } from "interfaces/group";
import { colors } from "theme";
import ShareGroupSheet from "./ShareGroupSheet";

interface Props {
  group: Group;
}

export default function GroupActions({ group }: Props) {
  const { t } = useTranslation();
  const [shareOpen, setShareOpen] = useState(false);

  const actions = [
    {
      key: "share",
      icon: <ShareIcon sx={{ color: colors.accent, fontSize: "18px" }} />,
      label: t("groupSettings.share"),
      onClick: () => setShareOpen(true),
    },
  ];

  return (
    <>
      <Box sx={{ backgroundColor: colors.bgCard, borderRadius: "12px", overflow: "hidden", mb: 3 }}>
        {actions.map((action, i) => (
          <Box
            key={action.key}
            onClick={action.onClick}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 2,
              py: 1.6,
              cursor: "pointer",
              borderBottom: i < actions.length - 1 ? `1px solid ${colors.bgPage}` : "none",
              "&:active": { opacity: 0.7 },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  backgroundColor: colors.accentBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {action.icon}
              </Box>
              <Copy text={action.label} color={colors.textPrimary} size="normal" />
            </Box>
            <ChevronRightIcon sx={{ color: colors.textMuted, fontSize: "20px" }} />
          </Box>
        ))}
      </Box>

      <ShareGroupSheet group={group} open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}
