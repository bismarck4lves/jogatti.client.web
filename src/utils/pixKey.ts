
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RANDOM_KEY_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PHONE_REGEX = /^\+[1-9]\d{7,14}$/;

export function isValidCPF(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  const calcCheckDigit = (base: string): number => {
    let sum = 0;
    for (let i = 0; i < base.length; i++) sum += parseInt(base[i], 10) * (base.length + 1 - i);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  if (calcCheckDigit(digits.slice(0, 9)) !== parseInt(digits[9], 10)) return false;
  if (calcCheckDigit(digits.slice(0, 10)) !== parseInt(digits[10], 10)) return false;

  return true;
}

export function isValidCNPJ(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(digits)) return false;

  const calcCheckDigit = (base: string): number => {
    const weights = base.length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = base.split("").reduce((acc, digit, i) => acc + parseInt(digit, 10) * weights[i], 0);
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  if (calcCheckDigit(digits.slice(0, 12)) !== parseInt(digits[12], 10)) return false;
  if (calcCheckDigit(digits.slice(0, 13)) !== parseInt(digits[13], 10)) return false;

  return true;
}

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return PHONE_REGEX.test(value.trim());
}

export function isValidRandomKey(value: string): boolean {
  return RANDOM_KEY_REGEX.test(value.trim());
}

export function isValidPixKey(value: string, type: PixKeyType): boolean {
  switch (type) {
    case "CPF":
      return isValidCPF(value);
    case "CNPJ":
      return isValidCNPJ(value);
    case "EMAIL":
      return isValidEmail(value);
    case "PHONE":
      return isValidPhone(value);
    case "RANDOM":
      return isValidRandomKey(value);
  }
}

export type PixKeyType = "CPF" | "CNPJ" | "EMAIL" | "PHONE" | "RANDOM";

export function detectPixKeyType(rawValue: string): PixKeyType | undefined {
  const value = rawValue.trim();
  if (!value) return undefined;
  if (isValidPhone(value)) return "PHONE";
  if (isValidEmail(value)) return "EMAIL";
  if (isValidRandomKey(value)) return "RANDOM";
  if (isValidCPF(value)) return "CPF";
  if (isValidCNPJ(value)) return "CNPJ";
  return undefined;
}
