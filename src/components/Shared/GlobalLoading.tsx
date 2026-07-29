import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Dialog, CircularProgress } from "@mui/material";
import Copy from "components/ui/Copy";
import { colors } from "theme";

interface StartGlobalLoadingOptions {
  helperText: string;
  maxLoading: number;
}

interface GlobalLoadingContextValue {
  startGlobalLoading: (options: StartGlobalLoadingOptions) => void;
  closeGlobalLoading: () => void;
}

const GlobalLoadingContext = createContext<GlobalLoadingContextValue | null>(null);

export function GlobalLoadingProvider({ children }: { children: React.ReactNode }) {
  const [helperText, setHelperText] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeGlobalLoading = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setHelperText(null);
  }, []);

  const startGlobalLoading = useCallback(({ helperText, maxLoading }: StartGlobalLoadingOptions) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHelperText(helperText);
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      setHelperText(null);
    }, maxLoading);
  }, []);

  return (
    <GlobalLoadingContext.Provider value={{ startGlobalLoading, closeGlobalLoading }}>
      {children}
      <Dialog
        open={!!helperText}
        PaperProps={{
          sx: {
            backgroundColor: colors.bgCard,
            borderRadius: "16px",
            px: 4,
            py: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            minWidth: 220,
          },
        }}
      >
        <CircularProgress sx={{ color: colors.accent }} />
        {helperText && <Copy text={helperText} color={colors.textSecondary} size="normal" style={{ textAlign: "center" }} />}
      </Dialog>
    </GlobalLoadingContext.Provider>
  );
}

export function useGlobalLoading(): GlobalLoadingContextValue {
  const ctx = useContext(GlobalLoadingContext);
  if (!ctx) throw new Error("useGlobalLoading must be used within GlobalLoadingProvider");
  return ctx;
}
