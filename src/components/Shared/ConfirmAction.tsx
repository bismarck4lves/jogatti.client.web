import { createContext, useContext, useRef, useState } from "react";
import { Box, Stack } from "@mui/material";
import BottomSheet from "components/ui/BottomSheet";
import ButtonPrimary from "components/ui/ButtonPrimary";
import Copy from "components/ui/Copy";
import { colors } from "theme";
import Flex from "components/ui/Flex";

interface ConfirmOptions {
  title: string;
  message?: string;
  confirmButton?: { label: string };
  cancelButton?: { label: string };
}

interface ConfirmActionContextValue {
  open: (options: ConfirmOptions) => Promise<boolean>;
}

const ConfirmActionContext = createContext<ConfirmActionContextValue | null>(null);

interface State {
  options: ConfirmOptions;
  resolve: (value: boolean) => void;
}

export function ConfirmActionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State | null>(null);
  const resolveRef = useRef<((value: boolean) => void) | null>(null);

  const open = (options: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      resolveRef.current = resolve;
      setState({ options, resolve });
    });
  };

  const handleConfirm = () => {
    resolveRef.current?.(true);
    setState(null);
  };

  const handleCancel = () => {
    resolveRef.current?.(false);
    setState(null);
  };

  return (
    <ConfirmActionContext.Provider value={{ open }}>
      {children}
      <BottomSheet
        open={!!state}
        title={state?.options.title ?? ""}
        onClose={handleCancel}
        footer={
          <Box sx={{
            display: "flex", flexDirection: "column", gap: 1.5
          }}>
            <ButtonPrimary onClick={handleConfirm}>
              {state?.options.confirmButton?.label ?? "Confirmar"}
            </ButtonPrimary>
            <Box
              onClick={handleCancel}
              sx={{ textAlign: "center", py: 1, cursor: "pointer" }}
            >
              <Copy
                text={state?.options.cancelButton?.label ?? "Cancelar"}
                color={colors.textMuted}
                size="normal"
              />
            </Box>
          </Box>
        }
      >
        {state?.options.message && (
          <Box sx={{ pb: 2, minHeight: "30vh", }}>
            <Stack justifyContent={"center"} alignItems={"center"} sx={{
              height: "30vh"
            }}>
              <Copy
                text={state.options.message} color={colors.textPrimary} size="xl" />
            </Stack>
          </Box>
        )}
      </BottomSheet>
    </ConfirmActionContext.Provider>
  );
}

export function useConfirmAction(): ConfirmActionContextValue {
  const ctx = useContext(ConfirmActionContext);
  if (!ctx) throw new Error("useConfirmAction must be used within ConfirmActionProvider");
  return ctx;
}
