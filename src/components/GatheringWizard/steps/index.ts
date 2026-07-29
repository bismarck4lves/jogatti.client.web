import * as yup from "yup";
import WhenStep, { whenStepSchema, whenStepFields } from "./WhenStep";
import WhereStep, { whereStepSchema, whereStepFields } from "./WhereStep";
import SlotsStep, { slotsStepSchema, slotsStepFields } from "./SlotsStep";
import PaymentStep, { paymentStepSchema, paymentStepFields } from "./PaymentStep";
import CancellationStep, { cancellationStepSchema, cancellationStepFields } from "./CancellationStep";

export const schema = whenStepSchema
  .concat(whereStepSchema)
  .concat(slotsStepSchema)
  .concat(paymentStepSchema)
  .concat(cancellationStepSchema);

export type FormData = yup.InferType<typeof schema>;

export interface GatheringStep {
  id: string;
  title: string;
  fields: (keyof FormData)[];
  Component: React.ComponentType;
}

export const STEPS: GatheringStep[] = [
  {
    id: "when",
    title: "Quando vai acontecer o evento?",
    fields: [...whenStepFields],
    Component: WhenStep,
  },
  {
    id: "where",
    title: "Onde vai ser o encontro?",
    fields: [...whereStepFields],
    Component: WhereStep,
  },
  {
    id: "slots",
    title: "Quantas vagas vamos abrir?",
    fields: [...slotsStepFields],
    Component: SlotsStep,
  },
  {
    id: "payment",
    title: "Como vai funcionar o pagamento?",
    fields: [...paymentStepFields],
    Component: PaymentStep,
  },
  {
    id: "cancellation",
    title: "Qual o prazo pra cancelar?",
    fields: [...cancellationStepFields],
    Component: CancellationStep,
  },
];
