"use client";

import { useMemo } from "react";
import { formatUnits, parseUnits } from "viem";

import { useLiquidityStore } from "../stores/liquidity-store";
import { usePoolStore } from "../stores/pool-store";
import { useLiquidityQuote } from "./useLiquidityQuote";

/* ==========================================================
   INTERFACE
========================================================== */
export interface LiquidityPreviewData {
  loading: boolean;
  hasInput: boolean;

  poolPrice: string;
  expectedLP: string;
  minimumLP: string;
  poolShare: string;
  priceImpact: string;
  networkFee: string;

  reserve0: string;
  reserve1: string;
  reserve0Value: number;
  reserve1Value: number;

  tvl: string;
  tvlValue: number;
  apr: number;
  volume24h: number;

  totalSupply: string;
  token0: any;
  token1: any;

  amount0: string;
  amount1: string;

  /* ===========================================
     Optimal Deposit
  =========================================== */
  optimalAmount0: string;
  optimalAmount1: string;
  refundAmount0: string;
  refundAmount1: string;

  realtime?: any;
}

export function useLiquidityPreview(): LiquidityPreviewData {
  const { selectedPool, realtimePools } = usePoolStore();

  const realtime = selectedPool
    ? realtimePools[selectedPool.poolAddress.toLowerCase()]
    : undefined;

  const { amount0, amount1, slippage, networkFee, loading } = useLiquidityStore();

  const {
    reserve0,
    reserve1,
    totalSupply,
    token0Address,
    token1Address,
  } = useLiquidityQuote(
    selectedPool?.poolAddress,
    selectedPool?.chainId,
  );

  const hasInput = Number(amount0 || "0") > 0 || Number(amount1 || "0") > 0;

  /* ==========================================================
      MAPPED RESERVES
  ========================================================== */
  const mappedReserves = useMemo(() => {
    if (!selectedPool || !token0Address || !token1Address) {
      return {
        reserveToken0: reserve0,
        reserveToken1: reserve1,
      };
    }

    const selectedToken0 = selectedPool.token0.address.toLowerCase();
    const contractToken0 = token0Address.toLowerCase();

    if (selectedToken0 === contractToken0) {
      return {
        reserveToken0: reserve0,
        reserveToken1: reserve1,
      };
    }

    return {
      reserveToken0: reserve1,
      reserveToken1: reserve0,
    };
  }, [reserve0, reserve1, token0Address, token1Address, selectedPool]);

/* ==========================================================
      OPTIMAL AMOUNT (Full BigInt Refactor)
  ========================================================== */
  const optimalDeposit = useMemo(() => {
    if (!selectedPool) {
      return {
        optimalAmount0: "0",
        optimalAmount1: "0",
        refundAmount0: "0",
        refundAmount1: "0",
      };
    }

    if (
      mappedReserves.reserveToken0 === 0n ||
      mappedReserves.reserveToken1 === 0n
    ) {
      return {
        optimalAmount0: amount0 || "0",
        optimalAmount1: amount1 || "0",
        refundAmount0: "0",
        refundAmount1: "0",
      };
    }

    try {
      // 1. Parsing input user menjadi BigInt sesuai desimal token masing-masing
      const input0Big = parseUnits(amount0 || "0", selectedPool.token0.decimals);
      const input1Big = parseUnits(amount1 || "0", selectedPool.token1.decimals);

      if (input0Big === 0n || input1Big === 0n) {
        return {
          optimalAmount0: amount0 || "0",
          optimalAmount1: amount1 || "0",
          refundAmount0: "0",
          refundAmount1: "0",
        };
      }

      const reserve0Big = mappedReserves.reserveToken0;
      const reserve1Big = mappedReserves.reserveToken1;

      // 2. Kalkulasi requiredToken1 menggunakan BigInt
      // (input0 * reserve1) / reserve0
      const requiredToken1Big = (input0Big * reserve1Big) / reserve0Big;

      // 3. Cek apakah token1 yang dimasukkan user mencukupi
      if (requiredToken1Big <= input1Big) {
        const refund1Big = input1Big - requiredToken1Big;
        
        return {
          optimalAmount0: amount0 || "0", // input0 dipakai sepenuhnya
          optimalAmount1: formatUnits(requiredToken1Big, selectedPool.token1.decimals),
          refundAmount0: "0",
          refundAmount1: formatUnits(refund1Big, selectedPool.token1.decimals),
        };
      }

      // 4. Jika token1 tidak cukup, berarti token0 yang berlebih
      // Kalkulasi requiredToken0: (input1 * reserve0) / reserve1
      const requiredToken0Big = (input1Big * reserve0Big) / reserve1Big;
      const refund0Big = input0Big - requiredToken0Big;

      return {
        optimalAmount0: formatUnits(requiredToken0Big, selectedPool.token0.decimals),
        optimalAmount1: amount1 || "0", // input1 dipakai sepenuhnya
        refundAmount0: formatUnits(refund0Big, selectedPool.token0.decimals),
        refundAmount1: "0",
      };
    } catch {
      return {
        optimalAmount0: amount0 || "0",
        optimalAmount1: amount1 || "0",
        refundAmount0: "0",
        refundAmount1: "0",
      };
    }
  }, [amount0, amount1, mappedReserves, selectedPool]);

  /* ==========================================================
      POOL PRICE
  ========================================================== */
  const poolPrice = useMemo(() => {
    if (!selectedPool) {
      return "-";
    }

    if (
      mappedReserves.reserveToken0 === 0n ||
      mappedReserves.reserveToken1 === 0n
    ) {
      return "-";
    }

    const r0 = Number(
      formatUnits(
        mappedReserves.reserveToken0,
        selectedPool.token0.decimals,
      ),
    );

    const r1 = Number(
      formatUnits(
        mappedReserves.reserveToken1,
        selectedPool.token1.decimals,
      ),
    );

    if (r0 === 0) {
      return "-";
    }

    const price = (r1 / r0).toFixed(6);

    return `1 ${selectedPool.token0.symbol} = ${price} ${selectedPool.token1.symbol}`;
  }, [selectedPool, mappedReserves]);

  /* ==========================================================
      EXPECTED LP
  ========================================================== */
  const expectedLP = useMemo(() => {
    if (
      !selectedPool || 
      Number(optimalDeposit.optimalAmount0) <= 0 || 
      Number(optimalDeposit.optimalAmount1) <= 0
    ) {
      return "0";
    }

    if (
      totalSupply === 0n || 
      mappedReserves.reserveToken0 === 0n || 
      mappedReserves.reserveToken1 === 0n
    ) {
      return "0";
    }

    try {
      // ✅ Menggunakan optimal deposit, bukan raw amount
      const deposit0 = parseUnits(optimalDeposit.optimalAmount0, selectedPool.token0.decimals);
      const deposit1 = parseUnits(optimalDeposit.optimalAmount1, selectedPool.token1.decimals);

      if (deposit0 <= 0n || deposit1 <= 0n) return "0";

      const liquidity0 = (deposit0 * totalSupply) / mappedReserves.reserveToken0;
      const liquidity1 = (deposit1 * totalSupply) / mappedReserves.reserveToken1;

      // Ambil yang terkecil (meskipun harusnya nyaris identik sekarang)
      const liquidity = liquidity0 < liquidity1 ? liquidity0 : liquidity1;

      return Number(formatUnits(liquidity, 18)).toFixed(6);
    } catch {
      return "0";
    }
  }, [optimalDeposit, mappedReserves, totalSupply, selectedPool]);

  /* ==========================================================
      MINIMUM LP
  ========================================================== */
  const minimumLP = useMemo(() => {
    const lp = Number(expectedLP);
    if (!lp) return "0";
    const tolerance = Number(slippage ?? 0.5);
    return (lp * (1 - tolerance / 100)).toFixed(6);
  }, [expectedLP, slippage]);

  /* ==========================================================
      POOL SHARE
  ========================================================== */
  const poolShare = useMemo(() => {
    if (
      !selectedPool || 
      Number(optimalDeposit.optimalAmount0) <= 0 || 
      Number(optimalDeposit.optimalAmount1) <= 0 || 
      expectedLP === "0"
    ) {
      return "0%";
    }

    if (totalSupply === 0n) return "0%";

    try {
      const mintedLP = parseUnits(expectedLP, 18);

      if (mintedLP === 0n) {
        return "0%";
      }
      
      const newTotalSupply = totalSupply + mintedLP;
      const share = (Number(mintedLP) / Number(newTotalSupply)) * 100;
      
      return `${share.toFixed(6)}%`;
    } catch {
      return "0%";
    }
  }, [expectedLP, totalSupply, selectedPool, optimalDeposit]);

/* ==========================================================
      PRICE IMPACT (Berdasarkan Deviasi Rasio)
  ========================================================== */
  const priceImpact = useMemo(() => {
    if (
      mappedReserves.reserveToken0 === 0n ||
      mappedReserves.reserveToken1 === 0n ||
      !selectedPool
    ) {
      return "-";
    }

    try {
      const reserve0 = Number(
        formatUnits(
          mappedReserves.reserveToken0,
          selectedPool.token0.decimals,
        ),
      );

      const reserve1 = Number(
        formatUnits(
          mappedReserves.reserveToken1,
          selectedPool.token1.decimals,
        ),
      );

      // ✅ Menggunakan optimal deposit karena ini yang benar-benar masuk ke pool
      const deposit0 = Number(optimalDeposit.optimalAmount0 || "0");
      const deposit1 = Number(optimalDeposit.optimalAmount1 || "0");

      if (reserve0 === 0 || reserve1 === 0 || deposit0 === 0 || deposit1 === 0) {
        return "0.00%";
      }

      // Rasio pool (Token1 per Token0)
      const poolRatio = reserve1 / reserve0;

      // Rasio deposit optimal (Token1 per Token0)
      const depositRatio = deposit1 / deposit0;

      // Hitung persentase deviasi mutlak
      const impact = (Math.abs(depositRatio - poolRatio) / poolRatio) * 100;

      return `${impact.toFixed(2)}%`;
    } catch {
      return "-";
    }
  }, [optimalDeposit, mappedReserves, selectedPool]);

  /* ==========================================================
      VALUES (NUMBER MURNI) & FORMATTED
  ========================================================== */
  const tvlValue = realtime?.tvlUsd ?? selectedPool?.tvl ?? 0;
  const tvl = `$${tvlValue.toLocaleString()}`;

  const reserve0Value = useMemo(() => {
    if (!selectedPool || mappedReserves.reserveToken0 === undefined) return 0;
    return Number(formatUnits(mappedReserves.reserveToken0, selectedPool.token0.decimals));
  }, [mappedReserves, selectedPool]);
  
  const reserve0Formatted = useMemo(() => reserve0Value.toLocaleString(), [reserve0Value]);

  const reserve1Value = useMemo(() => {
    if (!selectedPool || mappedReserves.reserveToken1 === undefined) return 0;
    return Number(formatUnits(mappedReserves.reserveToken1, selectedPool.token1.decimals));
  }, [mappedReserves, selectedPool]);
  
  const reserve1Formatted = useMemo(() => reserve1Value.toLocaleString(), [reserve1Value]);

  const apr = realtime?.totalApr ?? selectedPool?.apr ?? 0;
  const volume24h = realtime?.volume24h ?? selectedPool?.volume24h ?? 0;

  const formattedNetworkFee = useMemo(() => networkFee || "-", [networkFee]);

  /* ==========================================================
      RETURN
  ========================================================== */
  return {
    loading,
    hasInput,

    poolPrice,
    expectedLP,
    minimumLP,
    poolShare,
    priceImpact,
    networkFee: formattedNetworkFee,

    reserve0: reserve0Formatted,
    reserve1: reserve1Formatted,
    reserve0Value,
    reserve1Value,

    tvl,
    tvlValue,
    apr,
    volume24h,

    totalSupply: totalSupply > 0n ? formatUnits(totalSupply, 18) : "0",

    token0: selectedPool?.token0,
    token1: selectedPool?.token1,

    amount0,
    amount1,

    optimalAmount0: optimalDeposit.optimalAmount0,
    optimalAmount1: optimalDeposit.optimalAmount1,
    refundAmount0: optimalDeposit.refundAmount0,
    refundAmount1: optimalDeposit.refundAmount1,

    realtime,
  };
}