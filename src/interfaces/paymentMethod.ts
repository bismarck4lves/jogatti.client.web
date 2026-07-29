export type PaymentMethodFeeType = "fixed" | "percent";

export interface PaymentMethodFee {
  type: PaymentMethodFeeType;
  fixedFee: number;
  percentFee: number;
}

export interface PaymentMethodFees {
  pix: PaymentMethodFee;
  credit: PaymentMethodFee;
  debit: PaymentMethodFee;
}
