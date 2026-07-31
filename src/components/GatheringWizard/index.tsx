import { useEffect, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { keyframes } from "@emotion/react";
import Copy from "components/ui/Copy";
import { colors, motion } from "theme";
import { createSchema, STEPS, FormData, StepId } from "./steps";
import { WizardStepContext } from "./WizardStepContext";
import ResultStep, { ResultPhase } from "./ResultStep";
import GatheringHistory from "./GatheringHistory";

// Spec do brand book pra "Page transitions": fade + slide vertical sutil,
// usado aqui na troca de step do wizard (o "page transition" mais próximo
// que o app tem hoje, já que a navegação de rotas não anima).
const fadeSlideIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Keeps the loading screen visible for at least this long, so it never flashes
// by too fast to register even when the API responds instantly.
const MIN_SUBMIT_DURATION_MS = 1200;

interface Props {
  defaultValues?: Partial<FormData>;
  onSubmit: (data: FormData) => Promise<void>;
  onFinish?: () => void;
  submitLabel?: string;
  loadingMessage?: string;
  successMessage?: string;
  editable?: boolean;
  warningMessage?: string;
  // Lets the page around the wizard hide its own chrome (toolbar, toggles...)
  // while the loading/success/error screen takes over.
  onResultVisibleChange?: (visible: boolean) => void;
}

export default function GatheringWizard({
  defaultValues,
  onSubmit,
  onFinish,
  submitLabel,
  loadingMessage,
  successMessage,
  editable = true,
  warningMessage,
  onResultVisibleChange,
}: Props) {
  const { t } = useTranslation();
  const [stepId, setStepId] = useState<StepId>("when");
  const [phase, setPhase] = useState<"form" | ResultPhase>("form");
  const schema = useMemo(() => createSchema(t), [t]);

  const methods = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      payAfterConfirmation: false,
      hasWaitlist: false,
      durationUnit: "hours"
    }
  });
  const { handleSubmit, trigger, reset, getValues } = methods;

  useEffect(() => {
    if (!defaultValues) return;
    reset({ ...getValues(), ...defaultValues });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValues]);

  useEffect(() => {
    onResultVisibleChange?.(phase !== "form");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const stepIndex = STEPS.findIndex((s) => s.id === stepId);
  const step = STEPS[stepIndex];
  const StepComponent = step.Component;

  // The only way to navigate between steps. Validates `fields` (when given)
  // before moving, so "back" and the review edit-shortcuts can skip straight
  // there without re-validating the step being left.
  const goTo = async (id: StepId, fields?: readonly (keyof FormData)[]) => {
    if (fields) {
      const valid = await trigger(fields);
      if (!valid) return;
    }
    setStepId(id);
  };

  // Called directly from ReviewStep's confirm button — never wired to a native
  // form submit event, so nothing can trigger it but that one explicit click.
  const submit = handleSubmit(
    async (data) => {
      setPhase("submitting");
      const start = Date.now();
      try {
        await onSubmit(data);
        const elapsed = Date.now() - start;
        if (elapsed < MIN_SUBMIT_DURATION_MS) {
          await new Promise((resolve) => setTimeout(resolve, MIN_SUBMIT_DURATION_MS - elapsed));
        }
        setPhase("success");
      } catch (error) {
        setPhase("error");
      }
    },
    (formErrors) => {
      // Full-schema validation failed on final submit: jump to the first step
      // that owns an invalid field instead of silently doing nothing.
      const invalidFields = Object.keys(formErrors);
      const firstInvalidStep = STEPS.find((s) => s.fields.some((f) => invalidFields.includes(f)));
      if (firstInvalidStep) setStepId(firstInvalidStep.id);
    }
  );

  if (phase !== "form") {
    return (
      <ResultStep
        phase={phase}
        loadingMessage={loadingMessage}
        successMessage={successMessage}
        onClose={onFinish}
        onRetry={() => setPhase("form")}
      />
    );
  }

  // A gathering whose date already passed can't be edited anymore — show the
  // read-only history view instead of stepping through the wizard.
  if (!editable) {
    return (
      <FormProvider {...methods}>
        <GatheringHistory onClose={onFinish} warningMessage={warningMessage} />
      </FormProvider>
    );
  }

  return (
    <FormProvider {...methods}>
      <WizardStepContext.Provider value={{ goTo, submit, submitLabel }}>
        <Box sx={{ mb: 1 }}>
          <Copy
            text={t("gatheringWizard.stepLabel", { current: stepIndex + 1, total: STEPS.length })}
            color={colors.textMuted}
            size="xxs"
          />
        </Box>
        <Box sx={{ height: 6, borderRadius: "3px", backgroundColor: colors.bgCard, overflow: "hidden", mb: 3 }}>
          <Box
            sx={{
              height: "100%",
              width: `${((stepIndex + 1) / STEPS.length) * 100}%`,
              backgroundColor: colors.accent,
              transition: `width 0.25s ${motion.easing}`,
            }}
          />
        </Box>

        <Box key={step.id} sx={{ animation: `${fadeSlideIn} ${motion.duration.screen} ${motion.easing}` }}>
          <Box sx={{ mb: 3 }}>
            <Copy text={t(step.titleKey)} color={colors.textPrimary} size="xl" weight={600} />
          </Box>

          <StepComponent />
        </Box>
      </WizardStepContext.Provider>
    </FormProvider>
  );
}
