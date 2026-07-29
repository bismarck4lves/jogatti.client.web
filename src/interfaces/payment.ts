export type PaymentMethod = "PIX" | "CREDIT" | "DEBIT";

export interface SavedCard {
  id: string;
  brand: string;
  lastFour: string;
  brandColor: string;
}

export interface PixData {
  hash: string;
}

export interface PaymentData {
  amount: string;
  breakdown: string;
  savedCards: SavedCard[];
  pix: PixData;
}

export interface PaymentReceipt {
  eventTitle: string;
  when: string;
  location: string;
  method: string;
  transactionId: string;
  total: string;
}
