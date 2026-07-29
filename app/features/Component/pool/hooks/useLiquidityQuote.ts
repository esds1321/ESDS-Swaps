"use client";

import { useEffect, useMemo } from "react";
import { useReadContracts } from "wagmi";
import { type Address, formatUnits, parseUnits } from "viem";
import { getRouterConfig } from "../config/router-config";
/* =========================================================
   PAIR ABI
========================================================= */

const PAIR_ABI = [
  {
    type: "function",
    name: "getReserves",
    stateMutability: "view",
    inputs: [],
    outputs: [
      { name: "_reserve0", type: "uint112" },
      { name: "_reserve1", type: "uint112" },
      { name: "_blockTimestampLast", type: "uint32" },
    ],
  },
  {
    type: "function",
    name: "token0",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  // 1. Tambahkan token1 di ABI
  {
    type: "function",
    name: "token1",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "address" }],
  },
  {
    type: "function",
    name: "totalSupply",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
] as const;

/* =========================================================
   HOOK
========================================================= */

export function useLiquidityQuote(
  pairAddress?: Address,
  chainId?: number,
) {
const chain = chainId
  ? getRouterConfig(chainId)?.viemChain
  : undefined;

const { data, isLoading, isError, refetch } =
  useReadContracts({
    allowFailure: true,

    contracts:
      pairAddress && chain
        ? [
            {
              address: pairAddress,
              chainId: chain.id,
              abi: PAIR_ABI,
              functionName: "getReserves",
            },
            {
              address: pairAddress,
              chainId: chain.id,
              abi: PAIR_ABI,
              functionName: "token0",
            },
            {
              address: pairAddress,
              chainId: chain.id,
              abi: PAIR_ABI,
              functionName: "token1",
            },
            {
              address: pairAddress,
              chainId: chain.id,
              abi: PAIR_ABI,
              functionName: "totalSupply",
            },
          ]
        : [],
  });

  /* =======================================================
     RESERVES
  ======================================================= */

  const reserves = useMemo(() => {
    const reserveResult = data?.[0];

    if (
      reserveResult?.status !== "success" ||
      reserveResult.result == null
    ) {
      return null;
    }

    const [reserve0, reserve1] = reserveResult.result;

    return {
      reserve0,
      reserve1,
    };
  }, [data]);

  /* =======================================================
     TOKEN0
  ======================================================= */

  const token0Address = useMemo(() => {
    const result = data?.[1];

    if (result?.status !== "success") {
      return undefined;
    }

    return result.result as Address;
  }, [data]);

  /* =======================================================
     TOKEN1 (3. Tambahkan token1Address)
  ======================================================= */

  const token1Address = useMemo(() => {
    const result = data?.[2];

    if (result?.status !== "success") {
      return undefined;
    }

    return result.result as Address;
  }, [data]);

  /* =======================================================
     TOTAL SUPPLY (4. Geser index totalSupply menjadi data?.[3])
  ======================================================= */

  const totalSupply = useMemo(() => {
    const result = data?.[3];

    if (result?.status !== "success" || typeof result.result !== "bigint") {
      return 0n;
    }

    return result.result;
  }, [data]);

  /* =======================================================
     EMPTY POOL
  ======================================================= */

  const isPoolEmpty = useMemo(() => {
    return (
      !reserves ||
      (reserves.reserve0 === 0n && reserves.reserve1 === 0n)
    );
  }, [reserves]);

  /* ================= DEBUG ================= */
  // 5. Tambahkan debug di dalam useEffect
  useEffect(() => {
    console.log("========== Liquidity Quote ==========");
    console.log("Chain ID:", chainId);
    console.log("Pair:", pairAddress);
    console.log("Loading:", isLoading);
    console.log("Error:", isError);
    console.log("Contract token0 :", token0Address);
    console.log("Contract token1 :", token1Address);

    if (data) {
      data.forEach((item, index) => {
        console.log(`Contract ${index}`);
        console.log("status :", item.status);

        if (item.status === "success") {
          console.log("result :", item.result);
        } else {
          console.error(item.error);
        }
      });
    }
if (isError) {
  console.error("Liquidity Quote Error");

  data?.forEach((item, i) => {
    if (item.status === "failure") {
      console.error(`Contract ${i}`, item.error);
    }
  });
}
    console.log("====================================");
  }, [
    chainId,
    pairAddress,
    isLoading,
    isError,
    data,
    token0Address,
    token1Address,
  ]);

  /* =======================================================
     PRICE
  ======================================================= */

  const calculatePrice = useMemo(() => {
    return (token0Decimals: number, token1Decimals: number) => {
      if (!reserves || isPoolEmpty) {
        return "-";
      }

      const r0 = Number(
        formatUnits(reserves.reserve0, token0Decimals),
      );

      const r1 = Number(
        formatUnits(reserves.reserve1, token1Decimals),
      );

      if (r0 === 0) {
        return "-";
      }

      return (r1 / r0).toFixed(6);
    };
  }, [reserves, isPoolEmpty]);

  /* =======================================================
     ESTIMATE LP
  ======================================================= */

  const estimateLP = useMemo(() => {
    return (
      amount0: string,
      amount1: string,
      token0Decimals: number,
      token1Decimals: number,
    ) => {
      if (!reserves || totalSupply === 0n) {
        return "0";
      }

      try {
        const deposit0 = parseUnits(amount0 || "0", token0Decimals);
        const deposit1 = parseUnits(amount1 || "0", token1Decimals);

        if (deposit0 <= 0n || deposit1 <= 0n) {
          return "0";
        }

        const liquidity0 =
          (deposit0 * totalSupply) / reserves.reserve0;

        const liquidity1 =
          (deposit1 * totalSupply) / reserves.reserve1;

        const liquidity =
          liquidity0 < liquidity1 ? liquidity0 : liquidity1;

        return Number(formatUnits(liquidity, 18)).toFixed(6);
      } catch {
        return "0";
      }
    };
  }, [reserves, totalSupply]);

  /* =======================================================
     POOL SHARE
  ======================================================= */

  const calculatePoolShare = useMemo(() => {
    return (
      amount0: string,
      amount1: string,
      token0Decimals: number,
      token1Decimals: number,
    ) => {
      if (!reserves || totalSupply === 0n) {
        return "0%";
      }

      try {
        const lpString = estimateLP(
          amount0,
          amount1,
          token0Decimals,
          token1Decimals,
        );

        const lp = parseUnits(lpString, 18);

        if (lp === 0n) {
          return "0%";
        }

        const share =
          (Number(lp) / Number(totalSupply)) * 100;

        return `${share.toFixed(6)}%`;
      } catch {
        return "0%";
      }
    };
  }, [reserves, totalSupply, estimateLP]);

  /* =======================================================
     QUOTE
  ======================================================= */

  const calculateQuote = useMemo(() => {
    return (
      amountIn: string,
      inputToken: Address,
      inputDecimals: number,
      outputDecimals: number,
    ) => {
      if (!amountIn || !reserves || !token0Address || isPoolEmpty) {
        return "";
      }

      try {
        const amount = parseUnits(amountIn, inputDecimals);

        const inputIsToken0 =
          inputToken.toLowerCase() === token0Address.toLowerCase();

        const reserveIn = inputIsToken0
          ? reserves.reserve0
          : reserves.reserve1;

        const reserveOut = inputIsToken0
          ? reserves.reserve1
          : reserves.reserve0;

        const quote = (amount * reserveOut) / reserveIn;

        return formatUnits(quote, outputDecimals);
      } catch {
        return "";
      }
    };
  }, [reserves, token0Address, isPoolEmpty]);

  /* =======================================================
     RETURN
  ======================================================= */

  return {
    reserves,

    reserve0: reserves?.reserve0 ?? 0n,
    reserve1: reserves?.reserve1 ?? 0n,

    totalSupply,

    token0Address,
    token1Address, // 6. Return token1Address

    isPoolEmpty,

    calculateQuote,

    estimateLP,

    calculatePoolShare,

    calculatePrice,

    isLoading,
    isError,
    refetch,
  };
}