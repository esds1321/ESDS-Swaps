import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "wagmi";

import { wagmiChains } from "@/app/configs/wagmiChains";

export const config = getDefaultConfig({
  appName: "ESDS Swap",

  projectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,

  chains: wagmiChains,

  transports: Object.fromEntries(
    wagmiChains.map((chain) => [
      chain.id,
      http(chain.rpcUrls.default.http[0]),
    ])
  ),

  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}