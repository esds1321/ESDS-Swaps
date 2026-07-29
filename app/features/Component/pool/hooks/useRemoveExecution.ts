"use client";

import { useCallback, useState } from "react";
import { parseUnits, type Address } from "viem";
import { usePublicClient } from "wagmi";
import { useLPAllowance } from "./useLPAllowance";
import { useApproveLP } from "./useApproveLP";
import { useRemoveLiquidity } from "./useRemoveLiquidity";
import { useLiquidityStore } from "../stores/liquidity-store";

/* ===========================================================
   TYPES
=========================================================== */

export interface UseRemoveExecutionParams {
  routerAddress?: Address;
  lpTokenAddress?: Address;
  lpDecimals?: number;
}

export interface ExecuteRemoveArgs {
  tokenA: Address;
  tokenB: Address;

  isNativeA?: boolean;
  isNativeB?: boolean;

  lpAmount: string;
  lpDecimals?: number;

  amountAMinRaw: bigint;
  amountBMinRaw: bigint;
}

export interface ApproveLPArgs {
  amount: string;
  decimals?: number;
}

export type RemoveTxState =
  | "idle"
  | "approving"
  | "removing"
  | "success"
  | "error";

/* ===========================================================
   HOOK
=========================================================== */

export function useRemoveExecution({
  routerAddress,
  lpTokenAddress,
  lpDecimals = 18,
}: UseRemoveExecutionParams) {
  const [txState, setTxState] = useState<RemoveTxState>("idle");
  const publicClient = usePublicClient();

  /* =======================================================
      LIQUIDITY STORE SETTERS
  ======================================================= */
  const {
    setStatus,
    setTxHash,
    setConfirmed,
    setReceiptOpen,
    setError,
  } = useLiquidityStore();

  /* =======================================================
      ALLOWANCE
  ======================================================= */
  const allowance = useLPAllowance({
    tokenAddress: lpTokenAddress,
    spenderAddress: routerAddress,
    decimals: lpDecimals,
  });

  /* =======================================================
      APPROVE LP
  ======================================================= */
  const approveLP = useApproveLP({
    lpTokenAddress,
    routerAddress,
  });

  /* =======================================================
      REMOVE LIQUIDITY
  ======================================================= */
  const removeLiquidity = useRemoveLiquidity({
    routerAddress,
  });

  /* =======================================================
      APPROVE (Manual/Standalone)
  ======================================================= */
  const executeApprove = useCallback(
    async ({ amount, decimals = 18 }: ApproveLPArgs) => {
      if (!routerAddress || !lpTokenAddress) {
        throw new Error("Missing router or LP token address.");
      }

      try {
        setTxState("approving");
        setStatus("approving");
        setError(null);

        const hash = await approveLP.approveLP({
          amount,
          decimals,
          approveMax: true,
        });

        await allowance.refetch();
        
        // Poin 1: Sinkronkan status ke LiquidityStore
        setStatus("success");
        setTxState("success");

        return hash;
      } catch (error) {
        console.error("Approve error:", error);
        setStatus("failed");
        setError(
          error instanceof Error ? error.message : "Approve LP failed."
        );
        setTxState("error");
        throw error;
      }
    },
    [approveLP, allowance, lpTokenAddress, routerAddress, setStatus, setError]
  );

  /* =======================================================
      REMOVE (Auto-Approve + Receipt Listener Flow)
  ======================================================= */
  const executeRemove = useCallback(
    async ({
      tokenA,
      tokenB,
      isNativeA = false,
      isNativeB = false,
      lpAmount: execLpAmount,
      lpDecimals: execLpDecimals = 18,
      amountAMinRaw,
      amountBMinRaw,
    }: ExecuteRemoveArgs) => {
      if (!routerAddress || !lpTokenAddress) {
        throw new Error("Router or LP address missing.");
      }

      if (!publicClient) {
        throw new Error("Public client is not available.");
      }

      try {
        const needed = parseUnits(execLpAmount, execLpDecimals);
        const hasAllowance = allowance.rawAllowance >= needed;

        // 1. Flow Auto Approve jika allowance kurang
        if (!hasAllowance) {
          setTxState("approving");
          setStatus("approving");
          setError(null);

          await approveLP.approveLP({
            amount: execLpAmount,
            decimals: execLpDecimals,
            approveMax: true,
          });

          const result = await allowance.refetch();
          if ((result.data ?? 0n) < needed) {
            throw new Error("Allowance update failed or insufficient.");
          }
        }

        // 2. Flow Remove Liquidity
        setTxState("removing");
        setStatus("removing");

        const hash = await removeLiquidity.removeLiquidity({
          tokenA,
          tokenB,
          isNativeA,
          isNativeB,
          lpAmount: execLpAmount,
          lpDecimals: execLpDecimals,
          amountAMinRaw,
          amountBMinRaw,
        });

        // 3. Buka Receipt Modal
        setTxHash(hash);
        setReceiptOpen(true);
        setStatus("confirming");

        // 4. Wait Receipt On-Chain
        const receipt = await publicClient.waitForTransactionReceipt({
          hash,
        });

        if (receipt.status !== "success") {
          throw new Error("Transaction failed on-chain.");
        }

        // Poin 2: Refetch allowance setelah transaksi remove sukses
        await allowance.refetch();
        setConfirmed(true);
        setStatus("success");
        setTxState("success");

        return hash;
      } catch (error) {
        console.error("Remove execution error:", error);

        setStatus("failed");
        setError(
          error instanceof Error
            ? error.message
            : "Remove liquidity failed."
        );
        setTxState("error");

        throw error;
      }
    },
    [
      allowance,
      approveLP,
      removeLiquidity,
      routerAddress,
      lpTokenAddress,
      publicClient,
      setStatus,
      setTxHash,
      setConfirmed,
      setReceiptOpen,
      setError,
    ]
  );

  /* =======================================================
      RESET STATE & STORE
  ======================================================= */
  // Poin 3: Reset state async & refetch allowance
  const resetState = useCallback(async () => {
    setTxState("idle");
    setStatus("idle");
    setTxHash(null);
    setConfirmed(false);
    setReceiptOpen(false);
    setError(null);

    await allowance.refetch();
  }, [
    allowance,
    setStatus,
    setTxHash,
    setConfirmed,
    setReceiptOpen,
    setError,
  ]);

  /* =======================================================
      RETURN
  ======================================================= */
  return {
    txState,

    isLoading: txState === "approving" || txState === "removing",
    isApproving: txState === "approving",
    isRemoving: txState === "removing",
    isSuccess: txState === "success",
    isError: txState === "error",

    // --- State Allowance ---
    rawAllowance: allowance.rawAllowance,
    formattedAllowance: allowance.formattedAllowance,
    refetchAllowance: allowance.refetch,

    executeApprove,
    executeRemove,
    resetState,
  };
}