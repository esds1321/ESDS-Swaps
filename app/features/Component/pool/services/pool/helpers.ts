import {
  Address,
  encodePacked,
  getCreate2Address,
  keccak256,
} from "viem";

/* ============================================================
   CONSTANTS
============================================================ */

export const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as Address;

/* ============================================================
   TOKEN SORTING
============================================================ */

export function sortTokens(
  tokenA: Address,
  tokenB: Address
): [Address, Address] {
  if (tokenA.toLowerCase() === tokenB.toLowerCase()) {
    throw new Error("IDENTICAL_ADDRESSES");
  }

  return tokenA.toLowerCase() < tokenB.toLowerCase()
    ? [tokenA, tokenB]
    : [tokenB, tokenA];
}

/* ============================================================
   COMPUTE CREATE2 PAIR ADDRESS
============================================================ */

export function computePairAddress(
  factory: Address,
  tokenA: Address,
  tokenB: Address,
  initCodeHash: `0x${string}`
): Address {
  const [token0, token1] = sortTokens(tokenA, tokenB);

  const salt = keccak256(
    encodePacked(
      ["address", "address"],
      [token0, token1]
    )
  );

  return getCreate2Address({
    from: factory,
    salt,
    bytecodeHash: initCodeHash,
  });
}

/* ============================================================
   QUOTE
============================================================ */

export function quoteAmount(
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

/* ============================================================
   POOL SHARE
============================================================ */

export function calculatePoolShare(
  liquidity: bigint,
  totalSupply: bigint
): number {
  if (
    liquidity === 0n ||
    totalSupply === 0n
  ) {
    return 0;
  }

  return (
    Number(
      (liquidity * 1000000n) /
        totalSupply
    ) / 10000
  );
}

/* ============================================================
   LP MINT ESTIMATION
============================================================ */

export function estimateLiquidityMinted(
  amount0: bigint,
  amount1: bigint,
  reserve0: bigint,
  reserve1: bigint,
  totalSupply: bigint
): bigint {
  if (totalSupply === 0n) {
    return sqrt(amount0 * amount1);
  }

  const liquidity0 =
    (amount0 * totalSupply) / reserve0;

  const liquidity1 =
    (amount1 * totalSupply) / reserve1;

  return liquidity0 < liquidity1
    ? liquidity0
    : liquidity1;
}

/* ============================================================
   REMOVE LIQUIDITY
============================================================ */

export function calculateUnderlyingTokens(
  liquidity: bigint,
  totalSupply: bigint,
  reserve0: bigint,
  reserve1: bigint
) {
  if (
    liquidity === 0n ||
    totalSupply === 0n
  ) {
    return {
      amount0: 0n,
      amount1: 0n,
    };
  }

  return {
    amount0:
      (reserve0 * liquidity) /
      totalSupply,

    amount1:
      (reserve1 * liquidity) /
      totalSupply,
  };
}

/* ============================================================
   SLIPPAGE
============================================================ */

export function calculateMinAmount(
  amount: bigint,
  slippage: number
): bigint {
  if (slippage <= 0) return amount;

  const basisPoints = Math.floor(
    slippage * 100
  );

  return (
    amount *
    BigInt(10000 - basisPoints)
  ) / 10000n;
}

/* ============================================================
   PRICE
============================================================ */

export function calculatePrice(
  reserveIn: bigint,
  reserveOut: bigint
): number {
  if (
    reserveIn === 0n ||
    reserveOut === 0n
  ) {
    return 0;
  }

  return Number(reserveOut) / Number(reserveIn);
}

/* ============================================================
   SQRT
============================================================ */

export function sqrt(
  value: bigint
): bigint {
  if (value < 2n) return value;

  let x0 = value / 2n;
  let x1 = (x0 + value / x0) / 2n;

  while (x1 < x0) {
    x0 = x1;
    x1 = (x0 + value / x0) / 2n;
  }

  return x0;
}

/* ============================================================
   ADDRESS
============================================================ */

export function isZeroAddress(
  address: Address
): boolean {
  return (
    address.toLowerCase() ===
    ZERO_ADDRESS.toLowerCase()
  );
}