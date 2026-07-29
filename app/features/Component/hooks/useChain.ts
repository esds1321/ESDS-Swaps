"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchChains } from "@/app/features/Component/services/chains";

import { CHAINS } from "@/app/configs/chains";

import { ChainInfo } from "@/app/types/chain";

export function useChains() {
  return useQuery<ChainInfo[]>({
    queryKey: ["chains"],

    queryFn: async () => {
      try {
        const chains = await fetchChains();

        if (chains.length > 0) {
          return chains;
        }

        return CHAINS;
      } catch (error) {
        console.error("Failed to load chains:", error);

        return CHAINS;
      }
    },

    staleTime: Infinity,

    gcTime: Infinity,

    retry: 1,

    refetchOnMount: false,

    refetchOnReconnect: false,

    refetchOnWindowFocus: false,

    placeholderData: CHAINS,

    initialData: CHAINS,
  });
}