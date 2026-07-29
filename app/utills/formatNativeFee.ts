import { formatUnits } from "viem";

export function formatNativeFee(
  value: bigint | null,
  symbol: string
) {
  if (!value) {
    return "-";
  }

  const fee = Number(
    formatUnits(value, 18)
  );

  if (fee === 0) {
    return `<0.000001 ${symbol}`;
  }

  return `${fee.toFixed(6)} ${symbol}`;
}