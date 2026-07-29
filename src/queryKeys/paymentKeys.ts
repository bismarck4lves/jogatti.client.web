const paymentKeys = {
  all: ["payments"] as const,
  details: () => [...paymentKeys.all, "detail"] as const,
  detail: (id: string) => [...paymentKeys.details(), id] as const,
  receipts: () => [...paymentKeys.all, "receipt"] as const,
  receipt: (id: string) => [...paymentKeys.receipts(), id] as const,
};

export default paymentKeys;
