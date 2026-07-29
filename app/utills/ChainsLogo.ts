import { CHAINS } from "@/app/configs/chains";

export const CHAIN_ICONS = {
  1: "/chains/ethereum.svg",
  56: "/chains/bnb.svg",
  137: "/chains/polygon.svg",
  42161: "/chains/arbitrum.svg",
  8453: "/chains/base.svg",
  10: "/chains/optimism.svg",
  43114: "/chains/Avalance.png",
  80094: "/chains/Berachain.png",
  130: "/chains/Unichain.svg",
  57073: "/chains/ink.svg",
  480: "/chains/WorldChains.svg",
  1868: "/chains/SoeniumPurple.svg",
  999: "/chains/Hyperliquid.svg",
  4663: "/chains/robinhood.svg",

} as const;

const DEFAULT_ICON =
  "/chains/default.svg";

export function getChainIcon(
  chainId?: number
): string {
  if (!chainId) {
    return DEFAULT_ICON;
  }

  return (
    CHAIN_ICONS[
      chainId as keyof typeof CHAIN_ICONS
    ] ?? DEFAULT_ICON
  );
}

export function hasChainIcon(
  chainId?: number
): boolean {
  if (!chainId) {
    return false;
  }

  return chainId in CHAIN_ICONS;
}

export function getChainLogo(
  chainId?: number
): string {
  const chain = CHAINS.find(
    (item) => item.id === chainId
  );

  return (
    chain?.logo ??
    getChainIcon(chainId)
  );
}