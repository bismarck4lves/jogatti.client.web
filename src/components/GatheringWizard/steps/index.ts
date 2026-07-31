import * as yup from "yup";
import type { TFunction } from "i18next";
import WhenStep, { createWhenStepSchema, whenStepFields } from "./WhenStep";
import WhereStep, { createWhereStepSchema, whereStepFields } from "./WhereStep";
import SlotsStep, { createSlotsStepSchema, slotsStepFields } from "./SlotsStep";
import PaymentStep, { createPaymentStepSchema, paymentStepFields } from "./PaymentStep";
import CancellationStep, { createCancellationStepSchema, cancellationStepFields } from "./CancellationStep";
import ReviewStep from "./ReviewStep";

export const createSchema = (t: TFunction) =>
  createWhenStepSchema(t)
    .concat(createWhereStepSchema(t))
    .concat(createSlotsStepSchema(t))
    .concat(createPaymentStepSchema(t))
    .concat(createCancellationStepSchema(t));

export type FormData = yup.InferType<ReturnType<typeof createSchema>>;

export type StepId = "when" | "where" | "slots" | "payment" | "cancellation" | "review";

export interface GatheringStep {
  id: StepId;
  titleKey: string;
  fields: (keyof FormData)[];
  Component: React.ComponentType;
}

export const STEPS: GatheringStep[] = [
  {
    id: "when",
    titleKey: "gatheringWizard.when.title",
    fields: [...whenStepFields],
    Component: WhenStep,
  },
  {
    id: "where",
    titleKey: "gatheringWizard.where.title",
    fields: [...whereStepFields],
    Component: WhereStep,
  },
  {
    id: "slots",
    titleKey: "gatheringWizard.slots.title",
    fields: [...slotsStepFields],
    Component: SlotsStep,
  },
  {
    id: "payment",
    titleKey: "gatheringWizard.payment.title",
    fields: [...paymentStepFields],
    Component: PaymentStep,
  },
  {
    id: "cancellation",
    titleKey: "gatheringWizard.cancellation.title",
    fields: [...cancellationStepFields],
    Component: CancellationStep,
  },
  {
    id: "review",
    titleKey: "gatheringWizard.review.title",
    fields: [],
    Component: ReviewStep,
  },
];
