"use client";

import { useCallback } from "react";

import {
  useChainId,
  usePublicClient,
  useSwitchChain,
  useSendTransaction,
} from "wagmi";

import { base } from "wagmi/chains";
import { concatHex, encodeFunctionData } from "viem";

import { AI_PAYMENT } from "../contract/aiPayment";
import { BUILDER_DATA_SUFFIX } from "@/app/configs/builderCode";

export interface BuyCreditsResult {
  buyCredits: () => Promise<`0x${string}`>;
  loading: boolean;
}

export function useBuyCredits(): BuyCreditsResult {
  const chainId =
    useChainId();

  const {
    switchChainAsync,
  } = useSwitchChain();

  const publicClient =
    usePublicClient({
      chainId: base.id,
    });

  const {
    sendTransactionAsync,
    isPending,
  } = useSendTransaction();

  const ensureBase =
    useCallback(async () => {
      if (chainId !== base.id) {
        await switchChainAsync({
          chainId: base.id,
        });
      }
    }, [
      chainId,
      switchChainAsync,
    ]);

  const buyCredits =
    useCallback(
      async (): Promise<`0x${string}`> => {
        if (!publicClient) {
          throw new Error(
            "Base public client is unavailable."
          );
        }

        await ensureBase();

        try {
          // 1. Encode fungsi smart contract menjadi calldata raw
          const rawCalldata = encodeFunctionData({
            abi: AI_PAYMENT.abi,
            functionName: "buyCredits",
            args: [],
          });

          // 2. Tempelkan Builder Code Suffix di bagian akhir calldata
          const finalData = concatHex([
            rawCalldata,
            BUILDER_DATA_SUFFIX,
          ]);

          // 3. Kirim transaksi dengan calldata yang sudah di-tag
          const hash =
            await sendTransactionAsync({
              to: AI_PAYMENT.address as `0x${string}`,
              data: finalData,
              // value: 0n, // Tambahkan 'value' (dalam wei) di sini jika kontrak buyCredits mewajibkan pembayaran ETH/Native
            });

          const receipt =
            await publicClient.waitForTransactionReceipt(
              {
                hash,
              }
            );

          if (
            receipt.status !==
            "success"
          ) {
            throw new Error(
              "Purchase transaction failed."
            );
          }

          return hash;
        } catch (error) {
          if (error instanceof Error) {
            const message =
              error.message.toLowerCase();

            if (
              message.includes(
                "rejected"
              )
            ) {
              throw new Error(
                "Transaction rejected by user."
              );
            }

            throw error;
          }

          throw new Error(
            "Failed to purchase AI credits."
          );
        }
      },
      [
        publicClient,
        sendTransactionAsync,
        ensureBase,
      ]
    );

  return {
    buyCredits,
    loading: isPending,
  };
}

export default useBuyCredits;