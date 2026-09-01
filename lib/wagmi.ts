import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http, fallback } from "wagmi";

import { wagmiChains } from "@/app/configs/wagmiChains";

export const config = getDefaultConfig({
  appName: "ESDS Swap",
  appDescription: "Cross-Chain Liquidity Made Simple",
  appUrl: "https://esds-swaps.vercel.app",
  appIcon: "https://esds-swaps.vercel.app/logo/esdsNews.svg",

  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,

  chains: wagmiChains,

  transports: Object.fromEntries(
    wagmiChains.map((chain) => [
      chain.id,
      // Khusus Ethereum Mainnet (ID: 1), gunakan fallback multi-RPC bebas CORS
      chain.id === 1
        ? fallback([
            ...(process.env.NEXT_PUBLIC_MAINNET_RPC
              ? [http(process.env.NEXT_PUBLIC_MAINNET_RPC)]
              : []),
            http("https://eth.drpc.org"),
            http("https://rpc.mevblocker.io"),
            http("https://public.1rpc.io/eth"),
          ])
        : http(),
    ])
  ),

  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}