import type { Chain } from "viem";

import {
  mainnet,
  polygon,
  base,
  arbitrum,
  bsc,
  optimism,
  avalanche,
} from "wagmi/chains";

import {
  berachain,
  unichain,
  ink,
  worldChain,
  soneium,
  hyperEVM,
  robinhoodChain,
} from "./customChains";

export const wagmiChains: readonly [Chain, ...Chain[]] = [
  mainnet,
  polygon,
  base,
  arbitrum,
  bsc,
  optimism,
  avalanche,

  berachain,
  unichain,
  ink,
  worldChain,
  soneium,
  hyperEVM,
  robinhoodChain,
];