import { Drawer, Box, IconButton, Typography } from "@mui/material";
import { CloseIcon } from "components/ui/icons";
import { colors } from "theme";

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function BottomSheet({ open, title, onClose, children, footer }: Props) {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          backgroundColor: colors.bgCard,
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
          <Box sx={{ width: 36, height: 4, borderRadius: "2px", backgroundColor: colors.textMuted, opacity: 0.4 }} />
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
          <Typography sx={{ color: colors.textPrimary, fontSize: "16px", fontWeight: 600 }}>
            {title}
          </Typography>
          <IconButton onClick={onClose} size="small" sx={{ color: colors.textMuted }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 2.5 }}>
        {children}
      </Box>

      {footer && (
        <Box sx={{ px: 2.5, py: 2.5, flexShrink: 0, borderTop: `1px solid rgba(255,255,255,0.06)` }}>
          {footer}
        </Box>
      )}
    </Drawer>
  );
}
