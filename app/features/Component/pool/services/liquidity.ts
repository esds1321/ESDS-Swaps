// app/features/pool/services/liquidity.ts

/* -------------------------------------------------------------------------- */
/*                                   Constants                                */
/* -------------------------------------------------------------------------- */

export const BPS = 10_000n;
export const DEFAULT_SLIPPAGE = 0.5;
export const MINIMUM_LIQUIDITY = 1000n;

/* -------------------------------------------------------------------------- */
/*                                   Quote                                    */
/* -------------------------------------------------------------------------- */

export function quote(
  amountA: bigint,
  reserveA: bigint,
  reserveB: bigint
): bigint {
  if (amountA <= 0n) return 0n;

  if (reserveA <= 0n || reserveB <= 0n) {
    throw new Error("INSUFFICIENT_LIQUIDITY");
  }

  return (amountA * reserveB) / reserveA;
}

/* -------------------------------------------------------------------------- */
/*                              Slippage Helpers                              */
/* -------------------------------------------------------------------------- */

export function calculateSlippageMinAmount(
  amount: bigint,
  slippage = DEFAULT_SLIPPAGE
): bigint {
  if (amount <= 0n) return 0n;

  if (slippage < 0 || slippage > 100) {
    throw new Error("Invalid slippage");
  }

  const bps = BigInt(Math.round(slippage * 100));

  return (amount * (BPS - bps)) / BPS;
}

export function calculateMinAmounts(
  amountA: bigint,
  amountB: bigint,
  slippage = DEFAULT_SLIPPAGE
) {
  return {
    minAmountA: calculateSlippageMinAmount(amountA, slippage),
    minAmountB: calculateSlippageMinAmount(amountB, slippage),
  };
}

/* -------------------------------------------------------------------------- */
/*                           Remove Liquidity Math                            */
/* -------------------------------------------------------------------------- */

export function getTokensFromLp(
  lpAmount: bigint,
  totalSupply: bigint,
  reserveA: bigint,
  reserveB: bigint
) {
  if (
    lpAmount <= 0n ||
    totalSupply <= 0n ||
    reserveA <= 0n ||
    reserveB <= 0n
  ) {
    return {
      amountA: 0n,
      amountB: 0n,
    };
  }

  return {
    amountA: (lpAmount * reserveA) / totalSupply,
    amountB: (lpAmount * reserveB) / totalSupply,
  };
}

/* -------------------------------------------------------------------------- */
/*                              Babylonian sqrt                               */
/* -------------------------------------------------------------------------- */

function sqrt(value: bigint): bigint {
  if (value < 0n) throw new Error("Negative bigint");

  if (value < 2n) return value;

  let x0 = value;
  let x1 = (value >> 1n) + 1n;

  while (x1 < x0) {
    x0 = x1;
    x1 = (x1 + value / x1) >> 1n;
  }

  return x0;
}

/* -------------------------------------------------------------------------- */
/*                           LP Mint Estimation                               */
/* -------------------------------------------------------------------------- */

export function estimateMintedLp(
  amountA: bigint,
  amountB: bigint,
  reserveA: bigint,
  reserveB: bigint,
  totalSupply: bigint
): bigint {

  if (amountA <= 0n || amountB <= 0n) {
    return 0n;
  }

  if (totalSupply === 0n) {

    const liquidity = sqrt(amountA * amountB);

    return liquidity > MINIMUM_LIQUIDITY
      ? liquidity - MINIMUM_LIQUIDITY
      : 0n;
  }

  const liquidityA = (amountA * totalSupply) / reserveA;

  const liquidityB = (amountB * totalSupply) / reserveB;

  return liquidityA < liquidityB
    ? liquidityA
    : liquidityB;
}

/* -------------------------------------------------------------------------- */
/*                             Share Of Pool                                  */
/* -------------------------------------------------------------------------- */

export function calculateShareOfPool(
  userLiquidity: bigint,
  totalSupply: bigint
): string {

  if (
    userLiquidity <= 0n ||
    totalSupply <= 0n
  ) {
    return "0.00";
  }

  const scaled = (userLiquidity * 1_000_000n) / totalSupply;

  const integer = scaled / 10_000n;

  const decimal = scaled % 10_000n;

  if (integer >= 100n) {
    return "100.00";
  }

  if (integer === 0n && decimal < 100n) {
    return "<0.01";
  }

  const decimalString = decimal
    .toString()
    .padStart(4, "0")
    .slice(0, 2);

  return `${integer}.${decimalString}`;
}

/* -------------------------------------------------------------------------- */
/*                            Price Ratio                                     */
/* -------------------------------------------------------------------------- */

export function calculatePrice(
  reserveA: bigint,
  reserveB: bigint
): number {

  if (
    reserveA === 0n ||
    reserveB === 0n
  ) {
    return 0;
  }

  return Number(reserveB) / Number(reserveA);
}

/* -------------------------------------------------------------------------- */
/*                            Deadline Helper                                 */
/* -------------------------------------------------------------------------- */

export function calculateDeadline(
  minutes = 20
): bigint {

  return BigInt(
    Math.floor(Date.now() / 1000) + minutes * 60
  );
}

/* -------------------------------------------------------------------------- */
/*                         Liquidity Position Value                            */
/* -------------------------------------------------------------------------- */

export function calculateLiquidityPosition(
  lpBalance: bigint,
  totalSupply: bigint,
  reserveA: bigint,
  reserveB: bigint
) {

  if (
    lpBalance === 0n ||
    totalSupply === 0n
  ) {

    return {
      amountA: 0n,
      amountB: 0n,
      share: "0.00",
    };
  }

  const amountA = (reserveA * lpBalance) / totalSupply;

  const amountB = (reserveB * lpBalance) / totalSupply;

  return {
    amountA,
    amountB,
    share: calculateShareOfPool(lpBalance, totalSupply),
  };
}