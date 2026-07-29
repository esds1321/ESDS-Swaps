"use client";

import {
  useQuery,
} from "@tanstack/react-query";


import {
  getTokens,
} from "@/app/features/Component/services/tokens";



export function useTokens(chainId?: number) {
  const query = useQuery({
    queryKey: ["tokens", chainId],

    queryFn: async () => {
      if (!chainId) {
        throw new Error("Chain id missing");
      }

      const result = await getTokens(chainId);

      console.log("QUERY RESULT", chainId, result.length);

      return result;
    },

    enabled: !!chainId,

    staleTime: 1000 * 60 * 10,

    retry: 1,

    select: (data) => {
      console.log("SELECT RESULT", chainId, data.length);

      return Array.isArray(data) ? data : [];
    },
  });

  console.log(
    "HOOK RESULT",
    chainId,
    query.data?.length,
    query.status
  );

  return query;
}