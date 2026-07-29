import { deloraGet } from "./delora";
import { ChainInfo } from "@/app/types/chain";
import { CHAINS } from "@/app/configs/chains";

interface DeloraChain {
  id: number;
  name?: string | number;
  symbol?: string;
  explorer?: string;
}

interface ChainsResponse {
  chains?: DeloraChain[];
  data?: DeloraChain[];
  items?: DeloraChain[];
  results?: DeloraChain[];
}

export async function fetchChains(): Promise<ChainInfo[]> {
  const response =
    await deloraGet<
      DeloraChain[] | ChainsResponse | null
    >("/chains");

  if (!response) {
    return [];
  }

  let chains: DeloraChain[] = [];

  if (Array.isArray(response)) {
    chains = response;
  } else if (Array.isArray(response.chains)) {
    chains = response.chains;
  } else if (Array.isArray(response.data)) {
    chains = response.data;
  } else if (Array.isArray(response.items)) {
    chains = response.items;
  } else if (Array.isArray(response.results)) {
    chains = response.results;
  }

  return chains
    .map((chain) =>
      CHAINS.find(
        (item) => item.id === Number(chain.id)
      )
    )
    .filter(
      (chain): chain is ChainInfo =>
        chain !== undefined
    );
}