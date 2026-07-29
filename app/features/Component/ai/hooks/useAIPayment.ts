"use client";

import {
  useAccount,
  useReadContract,
} from "wagmi";

import { AI_PAYMENT } from "../contract/aiPayment";

const DEFAULT_PACKAGE_CREDITS = 100;

export function useAIPayment() {
  const { address } = useAccount();

  /* -------------------------------------------------------------------------- */
  /* Remaining Credits                                                          */
  /* -------------------------------------------------------------------------- */

  const creditsQuery = useReadContract({
    ...AI_PAYMENT,
    functionName: "remainingCredits",
    args: address ? [address] : undefined,
    query: {
      enabled: Boolean(address),
    },
  });

  /* -------------------------------------------------------------------------- */
  /* Credit Price                                                               */
  /* -------------------------------------------------------------------------- */

  const priceQuery = useReadContract({
    ...AI_PAYMENT,
    functionName: "packageInfo"
  });

  return {
    credits: Number(creditsQuery.data ?? 0n),

    creditPrice: Number(priceQuery.data ?? 0n),

    creditsPerPackage: DEFAULT_PACKAGE_CREDITS,

    loading:
      creditsQuery.isLoading ||
      priceQuery.isLoading,

    isRefetching:
      creditsQuery.isRefetching ||
      priceQuery.isRefetching,

    async refetch() {
      await Promise.all([
        creditsQuery.refetch(),
        priceQuery.refetch(),
      ]);
    },
  };
}

export default useAIPayment;