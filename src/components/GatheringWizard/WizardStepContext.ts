import { createContext, useContext } from "react";
import type { FormData, StepId } from "./steps";

interface WizardStepContextValue {
  goTo: (id: StepId, fields?: readonly (keyof FormData)[]) => Promise<void>;
  submit: () => void;
  submitLabel?: string;
  editable: boolean;
}

export const WizardStepContext = createContext<WizardStepContextValue | null>(null);

export function useWizardStep(): WizardStepContextValue {
  const ctx = useContext(WizardStepContext);
  if (!ctx) throw new Error("useWizardStep must be used within GatheringWizard");
  return ctx;
}
