import { createTheme } from "@mui/material/styles";

export const fontSizes = {
  xxs: 11,
  xs: 12,
  normal: 14,
  lg: 16,
  xl: 20,
  xxl: 30,
  display: 42,
} as const;

export type FontSize = keyof typeof fontSizes;

export const colors = {
  bgPage: "#141410",
  bgSignin: "#111111",
  bgCard: "#1E1F18",
  bgSheet: "#121212",

  textPrimary: "#FFFFFF",
  textSecondary: "#888880",
  textMuted: "#666660",

  accent: "#C9943A",
  accentBg: "#2E2210",

  link: "#8AB4F8",

  error: "#E5484D",

  statusPago: "#6FCF97",
  statusPagoBg: "#1A3328",
  statusPendente: "#C9943A",
  statusPendenteBg: "#2E2210",

  badgeText: "#A8B87A",
  badgeBg: "#2A2E1A",

  avatarConfirmed: "#2C3E50",
  avatarMine: "#7D5A20",

  btnLight: "#F5F5F0",
  btnLightHover: "#E8E8E3",
  btnLightText: "#1A1A1A",

  paymentBgPage: "#EDECE4",
  paymentBgRow: "#FFFFFF",
  paymentBgTabBar: "#E0DFD8",
  paymentText: "#1A1A14",
  paymentTextMuted: "#888880",
  paymentBrandMC: "#C9943A",
  paymentBrandDefault: "#3A3A38",
} as const;

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: colors.accent,
    },
    error: {
      main: colors.error,
    },
    background: {
      default: colors.bgPage,
      paper: colors.bgCard,
    },
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        html, body, #root {
          overflow-x: hidden;
          max-width: 100vw;
        }
      `,
    },
    MuiButton: {
      defaultProps: {
        variant: "contained",
      },
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          "& fieldset": { borderColor: colors.textMuted },
          "&:hover fieldset": { borderColor: colors.textSecondary },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { color: colors.textMuted },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          "&.Mui-checked": { color: colors.accent },
          "&.Mui-checked + .MuiSwitch-track": { backgroundColor: colors.accent },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: colors.textMuted,
          "&.Mui-checked": { color: colors.accent },
        },
      },
    },
  },
});

export default theme;
