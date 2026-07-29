import { CHAINS } from "@/app/configs/chains";

export const CHAIN_ICONS = {
  1: "/chains/ethereum.svg",
  56: "/chains/bnb.svg",
  137: "/chains/polygon.svg",
  42161: "/chains/arbitrum.svg",
  8453: "/chains/base.svg",
} as const;

const DEFAULT_ICON = "/chains/default.svg";

export function getChain(chainId?: number) {
  if (!chainId) {
    return {
      id: 0,
      name: "Unknown",
      symbol: "Unknown",
      logo: DEFAULT_ICON,
    };
  }

  const chain = CHAINS.find(
    (item) => item.id === chainId,
  );

  return {
    id: chainId,
    name: chain?.name ?? `Chain ${chainId}`,
    symbol: chain?.symbol ?? `#${chainId}`,
    logo:
      chain?.logo ??
      CHAIN_ICONS[
        chainId as keyof typeof CHAIN_ICONS
      ] ??
      DEFAULT_ICON,
  };
}

export function getChainLogo(
  chainId?: number,
) {
  return getChain(chainId).logo;
}

export function getChainName(
  chainId?: number,
) {
  return getChain(chainId).name;
}

export function getChainSymbol(
  chainId?: number,
) {
  return getChain(chainId).symbol;
}

export function hasChainIcon(
  chainId?: number,
) {
  return Boolean(
    chainId &&
      CHAIN_ICONS[
        chainId as keyof typeof CHAIN_ICONS
      ],
  );
}