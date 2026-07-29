export interface FeeOptions {
  amount: number;

  networkFee?: number;

  serviceFee?: number;

  tax?: number;
}

export interface FeeResult {
  subtotal: number;

  networkFee: number;

  serviceFee: number;

  tax: number;

  total: number;
}

export function calculateFee({
  amount,
  networkFee = 0,
  serviceFee = 0,
  tax = 0,
}: FeeOptions): FeeResult {
  const subtotal = amount;

  const total =
    subtotal +
    networkFee +
    serviceFee +
    tax;

  return {
    subtotal,
    networkFee,
    serviceFee,
    tax,
    total,
  };
}

export function calculatePercentageFee(
  amount: number,
  percent: number,
) {
  return (amount * percent) / 100;
}

export function calculateTotalCrypto(
  cryptoAmount: number,
  networkFee = 0,
  serviceFee = 0,
) {
  return cryptoAmount + networkFee + serviceFee;
}