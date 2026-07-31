import { Drawer, Box, IconButton, Typography } from "@mui/material";
import { CloseIcon, CheckIcon } from "components/ui/icons";
import { colors, motion } from "theme";

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  variant?: "normal" | "formProgress";
  onConfirm?: () => void;
}

export default function BottomSheet({
  open,
  title,
  onClose,
  children,
  footer,
  variant = "normal",
  onConfirm,
}: Props) {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      transitionDuration={300}
      SlideProps={{ easing: { enter: motion.easing, exit: motion.easing } }}
      PaperProps={{
        sx: {
          backgroundColor: colors.bgSheet,
          borderTopLeftRadius: "24px",
          borderTopRightRadius: "24px",
          maxHeight: "90dvh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        },
      }}
    >
      <Box sx={{ px: 2.5, pt: 2, flexShrink: 0 }}>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <Box sx={{ width: 36, height: 4, borderRadius: "2px", backgroundColor: "#FFFFFF", opacity: 0.4 }} />
        </Box>

        {variant === "formProgress" ? (
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", mb: 3 }}>
            <IconButton
              onClick={onClose}
              sx={{ width: 44, height: 44, color: colors.textPrimary, justifySelf: "start" }}
            >
              <CloseIcon fontSize="medium" />
            </IconButton>
            <Typography sx={{ color: colors.textPrimary, fontSize: "16px", fontWeight: 600, textAlign: "center" }}>
              {title}
            </Typography>
            <IconButton
              onClick={onConfirm}
              sx={{
                width: 44,
                height: 44,
                justifySelf: "end",
                backgroundColor: colors.accent,
                color: colors.textPrimary,
                "&:hover": { backgroundColor: colors.accent },
              }}
            >
              <CheckIcon fontSize="medium" />
            </IconButton>
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
            <Typography sx={{ color: colors.textPrimary, fontSize: "16px", fontWeight: 600 }}>
              {title}
            </Typography>
            <IconButton onClick={onClose} size="small" sx={{ color: colors.textPrimary }}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 2.5 }}>
        {children}
      </Box>

      {footer && (
        <Box sx={{ px: 2.5, py: 2.5, flexShrink: 0, borderTop: `1px solid ${colors.border}` }}>
          {footer}
        </Box>
      )}
    </Drawer>
  );
}
