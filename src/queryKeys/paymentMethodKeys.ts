const paymentMethodKeys = {
  all: ["payment-methods"] as const,
  fees: () => [...paymentMethodKeys.all, "fees"] as const,
};

export default paymentMethodKeys;
