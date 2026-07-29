import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box } from "@mui/material";
import Copy from "components/ui/Copy";
import Footer from "components/ui/Footer";
import ButtonPrimary from "components/ui/ButtonPrimary";
import { colors } from "theme";
import { schema, STEPS, FormData } from "./steps";

interface Props {
  defaultValues?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  isPending?: boolean;
  submitLabel?: string;
  editable?: boolean;
  warningMessage?: string;
}

export default function GatheringWizard({
  defaultValues,
  onSubmit,
  isPending,
  submitLabel = "Criar evento",
  editable = true,
  warningMessage,
}: Props) {
  const [stepIndex, setStepIndex] = useState(0);

  const methods = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      payAfterConfirmation: false,
      hasWaitlist: false,
      paymentMethods: [],
      durationUnit: "hours"
    }
  });
  const { handleSubmit, trigger, reset, getValues } = methods;

  useEffect(() => {
    if (!defaultValues) return;
    reset({ ...getValues(), ...defaultValues });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValues]);

  const step = STEPS[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === STEPS.length - 1;
  const StepComponent = step.Component;

  const goBack = () => setStepIndex((i) => Math.max(i - 1, 0));
  const goNext = async () => {
    const valid = await trigger(step.fields);
    if (valid) setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
  };

  return (
    <FormProvider {...methods}>
      {warningMessage && (
        <Box sx={{ backgroundColor: colors.statusPendenteBg, borderRadius: "12px", px: 2, py: 1.5, mb: 3 }}>
          <Copy text={warningMessage} color={colors.statusPendente} size="normal" weight={600} />
        </Box>
      )}

      <Box
        component="form"
        id="gathering-wizard-form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          opacity: isPending || !editable ? 0.6 : 1,
          pointerEvents: isPending || !editable ? "none" : "auto",
        }}
      >
        <Box sx={{ mb: 1 }}>
          <Copy text={`Passo ${stepIndex + 1} de ${STEPS.length}`} color={colors.textMuted} size="xxs" />
        </Box>
        <Box sx={{ height: 6, borderRadius: "3px", backgroundColor: colors.bgCard, overflow: "hidden", mb: 3 }}>
          <Box
            sx={{
              height: "100%",
              width: `${((stepIndex + 1) / STEPS.length) * 100}%`,
              backgroundColor: colors.accent,
              transition: "width 0.25s ease",
            }}
          />
        </Box>

        <Box sx={{ mb: 3 }}>
          <Copy text={step.title} color={colors.textPrimary} size="xl" weight={600} />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 4 }}>
          <StepComponent />
        </Box>
      </Box>

      <Footer>
        {!isFirstStep && (
          <Box onClick={goBack} sx={{ px: 1, py: 1.6, cursor: "pointer", flexShrink: 0 }}>
            <Copy text="Voltar" color={colors.textMuted} size="normal" weight={600} />
          </Box>
        )}
        <Box sx={{ flex: 1 }}>
          {isLastStep ? (
            <ButtonPrimary type="submit" form="gathering-wizard-form">
              {submitLabel}
            </ButtonPrimary>
          ) : (
            <ButtonPrimary type="button" onClick={goNext}>
              Próximo
            </ButtonPrimary>
          )}
        </Box>
      </Footer>
    </FormProvider>
  );
}
