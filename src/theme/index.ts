import { createTheme } from "@mui/material/styles";

// Escala tipográfica mobile-first, adaptada da escala fluida do brand book
// (docs/jogatti_brand_book_3.html) para valores fixos de app.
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

// Famílias de fonte do brand book (ver <link> em index.html).
export const fontFamilies = {
  display: "'Familjen Grotesk', 'Geist', system-ui, sans-serif",
  sans: "'Geist', system-ui, sans-serif",
  mono: "'Geist Mono', monospace",
} as const;

// Escala de espaçamento do brand book (--space-1..--space-12).
export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
  12: 48,
} as const;

// Border-radius padrão do brand book: 12px cards, 8px botões/inputs,
// 4px badges de status (.demo-badge), 24px tags/pills informativos (.tag).
export const radii = {
  card: 12,
  control: 8,
  badge: 4,
  pill: 24,
} as const;

// Paleta migrada para o brand book (docs/jogatti_brand_book_3.html).
export const colors = {
  bgPage: "#0A0A0B",
  bgSignin: "#0A0A0B",
  bgCard: "#121214",
  bgSheet: "#1A1A1D",

  // Níveis de superfície adicionais do brand book (ainda não adotados pelos
  // componentes existentes — fundação para as Fases 1/2).
  surface2: "#1A1A1D",
  surface3: "#232328",
  border: "#2A2A30",
  borderStrong: "#3A3A42",

  textPrimary: "#F5F5F0",
  textSecondary: "#A1A1A8",
  textMuted: "#6B6B72",

  accent: "#E8B86F",
  accentWarm: "#D89A4A",
  accentDeep: "#8C6B3F",
  accentBg: "#2E2210",

  link: "#5B8AB5",
  info: "#5B8AB5",

  error: "#C75A4A",
  success: "#7FB069",

  statusPaid: "#7FB069",
  statusPaidBg: "#1A3328",
  statusPending: "#D89A4A",
  statusPendingBg: "#2E2210",

  btnLight: "#F5F5F0",
  btnLightHover: "#E8E8E3",
  btnLightText: "#1A1A1A",

  // Paleta clara do checkout alinhada aos tokens oficiais de modo claro do
  // brand book: --surface-1 (fundo, "nunca branco puro"), --surface-2 (cards),
  // ink-950 (texto) e gray-500 (texto muted, mesmo valor de textMuted).
  paymentBgPage: "#FBFAF7",
  paymentBgRow: "#F5F5F0",
  paymentBgTabBar: "#E0DFD8",
  paymentText: "#0A0A0B",
  paymentTextMuted: "#6B6B72",
  paymentBrandMC: "#C9943A",
  paymentBrandDefault: "#3A3A38",
} as const;

export type AvatarVariant = "you" | "organizer" | "default";

// Spec do brand book (docs/jogatti_brand_book_3.html, seção "Avatares"):
// âmbar = próprio usuário, ink = organizador, gray = demais participantes.
export const avatarVariants: Record<AvatarVariant, { background: string; color: string }> = {
  you: { background: colors.accent, color: colors.bgPage },
  organizer: { background: colors.bgPage, color: colors.textPrimary },
  default: { background: "#EAEAE5", color: colors.bgPage },
};

// Spec do brand book (docs/jogatti_brand_book_3.html, seção "Motion"): easing
// único pra 90% das transições; durações por contexto (tap/entrada de
// tela/modal); "bounce" reservado só pro success pop (celebração única).
export const motion = {
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  tapEasing: "ease-out",
  bounceEasing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  duration: {
    tap: "0.15s",
    screen: "0.4s",
    modal: "0.3s",
    successPop: "0.5s",
    spinner: "0.8s",
  },
} as const;

const theme = createTheme({
  typography: {
    fontFamily: fontFamilies.sans,
  },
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

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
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
        // Spec do brand book (docs/jogatti_brand_book_3.html, `.demo-field-input`):
        // foco = borda + box-shadow glow; erro = borda --error. O bg/texto claros do
        // spec (pensado pro checkout light) não se aplica aqui — os campos deste app
        // vivem sobre telas dark, então mantemos o texto/borda claros já existentes.
        root: {
          borderRadius: `${radii.control}px`,
          "& fieldset": { borderColor: colors.textMuted },
          "&:hover fieldset": { borderColor: colors.textSecondary },
          "&.Mui-focused fieldset": {
            borderColor: colors.accent,
            boxShadow: "0 0 0 3px rgba(232,184,111,0.15)",
          },
          "&.Mui-error fieldset": { borderColor: colors.error },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: colors.textMuted,
          "&.Mui-focused": { color: colors.accent },
          "&.Mui-error": { color: colors.error },
        },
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
