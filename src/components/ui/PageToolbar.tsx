import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { ArrowBackIcon } from "components/ui/icons";
import { colors } from "theme";

const variants = {
  dark: {
    title: colors.textSecondary,
    btnBg: colors.bgCard,
    btnIcon: colors.textSecondary,
    btnHover: colors.bgCard,
  },
  light: {
    title: colors.paymentText,
    btnBg: colors.paymentBgRow,
    btnIcon: colors.paymentText,
    btnHover: colors.btnLightHover,
  },
};

function PageToolbar({
  title,
  subtitle,
  actions,
  back,
  onTitlePress,
  variant = "dark",
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  back?: () => void;
  onTitlePress?: () => void;
  variant?: "dark" | "light";
}) {
  const v = variants[variant];

  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
      {back ? (
        <IconButton
          onClick={back}
          size="small"
          sx={{
            backgroundColor: v.btnBg,
            borderRadius: "10px",
            width: 36,
            height: 36,
            "&:hover": { backgroundColor: v.btnHover },
          }}
        >
          <ArrowBackIcon sx={{ color: v.btnIcon, fontSize: "18px" }} />
        </IconButton>
      ) : (
        <Typography sx={{ color: v.title, fontSize: "12px", letterSpacing: "0.1em" }}>
          {title}
        </Typography>
      )}

      {back && (
        <Box
          onClick={() => {
            if (onTitlePress) {
              onTitlePress()
            }
          }}
          sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.2 }}>
          <Typography sx={{ color: v.title, fontSize: "12px", letterSpacing: "0.12em", fontWeight: 600 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography sx={{ color: colors.textMuted, fontSize: "10px", letterSpacing: "0.05em" }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      )}

      <Box sx={{ display: "flex", gap: 1 }}>
        {actions ?? (back ? <Box sx={{ width: 36 }} /> : null)}
      </Box>
    </Box>
  );
}

export default PageToolbar;
