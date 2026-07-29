"use client";

import { useCallback } from "react";

import {
  useAccount,
  usePublicClient,
  useWalletClient,
} from "wagmi";

import {
  parseUnits,
} from "viem";

import {
  usePoolStore,
} from "../stores/pool-store";

import {
  useLiquidityStore,
} from "../stores/liquidity-store";

import {
  getRouter,
  getExplorerTxUrl,
} from "../config/router-config";

import {
  executeAddLiquidity,
} from "../services/liquidity-router";

import {
  waitForTransaction,
  parseTransactionError,
} from "../services/liquidityTransaction";

import {
  calculateSlippageMinAmount,
} from "../services/liquidity";

import { erc20Abi } from "viem";

export function useSupplyLiquidity() {
  const { address } = useAccount();

  const publicClient = usePublicClient();

  const { data: walletClient } =
    useWalletClient();

  const {
    selectedPool,
    settings,
  } = usePoolStore();

  const {
    amount0,
    amount1,

    loading,

    setLoading,

    setStatus,

    setError,

    setTxHash,

    setExplorerUrl,

    setConfirmed,

    setReceiptOpen,

    setStatusMessage,

    reset,
  } = useLiquidityStore();

  const supply = useCallback(async () => {
    if (!walletClient) {
      throw new Error(
        "Wallet client not available",
      );
    }

    if (!publicClient) {
      throw new Error(
        "Public client not available",
      );
    }

    if (!address) {
      throw new Error(
        "Wallet not connected",
      );
    }

    if (!selectedPool) {
      throw new Error(
        "Pool not selected",
      );
    }

    if (
      !amount0 ||
      Number(amount0) <= 0
    ) {
      throw new Error(
        "Invalid first token amount",
      );
    }

    if (
      !amount1 ||
      Number(amount1) <= 0
    ) {
      throw new Error(
        "Invalid second token amount",
      );
    }

    const router = getRouter(
      selectedPool.chainId,
    );

    if (!router) {
      throw new Error(
        "Router not found",
      );
    }

    try {
      setLoading(true);

      setError(null);

      setConfirmed(false);

      setReceiptOpen(false);

      setStatus("signing");

      setStatusMessage(
        "Please sign transaction in your wallet...",
      );

      /* --------------------------------------- */
      /* Parse Amount                            */
      /* --------------------------------------- */

      const parsedAmount0 =
        parseUnits(
          amount0,
          selectedPool.token0.decimals,
        );

      const parsedAmount1 =
        parseUnits(
          amount1,
          selectedPool.token1.decimals,
        );

      /* --------------------------------------- */
      /* Slippage                                */
      /* --------------------------------------- */

      const minAmount0 =
        calculateSlippageMinAmount(
          parsedAmount0,
          settings.slippageTolerance,
        );

      const minAmount1 =
        calculateSlippageMinAmount(
          parsedAmount1,
          settings.slippageTolerance,
        );

      /* --------------------------------------- */
      /* Send Transaction                        */
      /* --------------------------------------- */
      console.log({
        router: router.router,
        tokenA: selectedPool.token0.address,
        tokenB: selectedPool.token1.address,
        amount0,
        amount1,
        parsedAmount0,
        parsedAmount1,
        minAmount0,
        minAmount1,
        chainId: selectedPool.chainId,
      });

      console.log({
        token0: selectedPool.token0.symbol,
        token1: selectedPool.token1.symbol,

        isNative0: selectedPool.token0.isNative,
        isNative1: selectedPool.token1.isNative,
      });

      // FIX: Bypass allowance check for Native Tokens to avoid RPC reverts
      const allowance0 = selectedPool.token0.isNative
        ? (2n ** 256n) - 1n // Represent infinite allowance for native token
        : await publicClient.readContract({
            address: selectedPool.token0.address,
            abi: erc20Abi,
            functionName: "allowance",
            args: [address, router.router],
          });

      const allowance1 = selectedPool.token1.isNative
        ? (2n ** 256n) - 1n // Represent infinite allowance for native token
        : await publicClient.readContract({
            address: selectedPool.token1.address,
            abi: erc20Abi,
            functionName: "allowance",
            args: [address, router.router],
          });

      console.log({
        allowance0: allowance0.toString(),
        allowance1: allowance1.toString(),
      });

      const hash =
        await executeAddLiquidity(
          walletClient,
          router.router,
          {
            tokenA:
              selectedPool.token0.address,

            tokenB:
              selectedPool.token1.address,

            amountA: amount0,

            amountB: amount1,

            decimalsA:
              selectedPool.token0.decimals,

            decimalsB:
              selectedPool.token1.decimals,

            minA: minAmount0,

            minB: minAmount1,

            to: address,

            isNativeA:
              selectedPool.token0
                .isNative,

            isNativeB:
              selectedPool.token1
                .isNative,

            deadlineMinutes:
              settings.deadlineMinutes,
          },
        );

      setTxHash(hash);

      const explorer =
        getExplorerTxUrl(
          selectedPool.chainId,
          hash,
        );

      if (explorer) {
        setExplorerUrl(explorer);
      }

      setStatus("pending");

      setStatusMessage(
        "Transaction submitted. Waiting for confirmation...",
      );

      await waitForTransaction(
        publicClient,
        hash,
        {
          confirmations: 1,
        },
      );

      setStatus("confirming");

      setStatusMessage(
        "Finalizing transaction...",
      );

      setConfirmed(true);

      setStatus("success");

      setStatusMessage(
        "Liquidity added successfully.",
      );

      setReceiptOpen(true);

      reset();

      return hash;
    } catch (error) {
      console.error(error);

      setStatus("failed");

      setConfirmed(false);

      setStatusMessage(
        "Transaction failed.",
      );

      setError(
        parseTransactionError(error),
      );

      throw error;
    } finally {
      setLoading(false);
    }
  }, [
    walletClient,
    publicClient,
    address,
    selectedPool,
    amount0,
    amount1,
    settings,
    setLoading,
    setStatus,
    setError,
    setTxHash,
    setExplorerUrl,
    setConfirmed,
    setReceiptOpen,
    setStatusMessage,
    reset,
  ]);

  return {
    supply,
    loading,
  };
}