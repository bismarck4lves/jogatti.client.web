import { PaymentData, PaymentReceipt } from "interfaces/payment";
import { colors } from "theme";

const mockPayment: PaymentData = {
  amount: "R$ 25,00",
  breakdown: "R$ 20 quadra + R$ 5 bola",
  savedCards: [
    { id: "1", brand: "VISA", lastFour: "3904", brandColor: colors.paymentBrandDefault },
    { id: "2", brand: "MC", lastFour: "7721", brandColor: colors.paymentBrandMC },
  ],
  pix: {
    hash: "00020126580014BR.GOV.BCB.PIX0136jogatti@pagamento.com.br5204000053039865405025,005802BR5913Jogatti App6009Sao Paulo62070503***63041D3B",
  },
};

const mockReceipt: PaymentReceipt = {
  eventTitle: "Racha de domingo",
  when: "DOM 18 MAI · 14h",
  location: "Arena Mucuripe",
  method: "Crédito ••4321",
  transactionId: "TXN-8417-2026",
  total: "R$ 25,00",
};

const paymentService = {
  retrieve: (_eventId: string): Promise<PaymentData> => Promise.resolve(mockPayment),
  confirm: (_eventId: string): Promise<PaymentReceipt> => Promise.resolve(mockReceipt),
};

export default paymentService;
