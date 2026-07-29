export function calculateMinimumAmount(
  amount: bigint,
  slippage: number
): bigint {

  if (amount <= 0n) {
    return 0n;
  }

  const bps = Math.floor(
    slippage * 100
  );

  return (
    amount -
    (amount * BigInt(bps)) / 10000n
  );
}

export function calculateDeadline(
  minutes = 30
): bigint {

  return BigInt(
    Math.floor(Date.now() / 1000) +
      minutes * 60
  );
}

export function isValidAmount(
  value: string
) {

  if (!value.trim())
    return false;

  const amount =
    Number(value);

  return (
    Number.isFinite(amount) &&
    amount > 0
  );
}

export function formatPercentage(
  value: number
) {

  return `${value.toFixed(2)}%`;

}