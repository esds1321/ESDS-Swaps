"use client";

import { useCallback } from "react";

import {
  useAccount,
  useSignMessage,
} from "wagmi";

import {
  buildAuthMessage,
} from "../shared/authMessage";

export interface AISignResult {
  wallet: `0x${string}`;

  signature: `0x${string}`;

  message: string;

  timestamp: number;
}

export function useAISignature() {
  const {
    address,
    isConnected,
  } = useAccount();

  const {
    signMessageAsync,
    isPending,
  } = useSignMessage();

  const signMessage = useCallback(
    async (): Promise<AISignResult> => {
      if (!isConnected || !address) {
        throw new Error(
          "Wallet not connected."
        );
      }

      const timestamp =
        Date.now();

      const message =
        buildAuthMessage({
          wallet: address,
          timestamp,
        });

      try {
        const signature =
          await signMessageAsync({
            message,
          });

        return {
          wallet: address,

          signature:
            signature as `0x${string}`,

          message,

          timestamp,
        };
      } catch (error) {
        if (
          error instanceof Error &&
          /rejected|denied|cancel/i.test(
            error.message
          )
        ) {
          throw new Error(
            "User rejected the request."
          );
        }

        if (error instanceof Error) {
          throw error;
        }

        throw new Error(
          "Wallet authentication failed."
        );
      }
    },
    [
      address,
      isConnected,
      signMessageAsync,
    ]
  );

  return {
    wallet:
      address ?? null,

    isConnected,

    isSigning:
      isPending,

    signMessage,
  };
}

export default useAISignature;