import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "wagmi";

import { wagmiChains } from "@/app/configs/wagmiChains";

export const config = getDefaultConfig({
  appName: "ESDS Swap",
  appDescription: "Cross-Chain Liquidity Made Simple",
  appUrl: "https://esds-swaps.vercel.app",
  appIcon: "https://esds-swaps.vercel.app/logo/esdsNews.svg",

  projectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,

  chains: wagmiChains,

  // Menggunakan http() tanpa RPC manual agar terhindar dari error CORS RPC publik
  transports: Object.fromEntries(
    wagmiChains.map((chain) => [
      chain.id,
      http(),
    ])
  ),

  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}