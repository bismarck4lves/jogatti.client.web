import { PaymentMethodFees } from "interfaces/paymentMethod";
import api from "./api";

const paymentMethodService = {
  fees: (): Promise<PaymentMethodFees> =>
    api.get<PaymentMethodFees>("clients/payment-methods/").then((res) => res.data),
};

export default paymentMethodService;
