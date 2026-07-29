import { base } from "wagmi/chains";

export const USDC = {
  address:
    "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",

  chainId: base.id,

  abi: [
    {
      type: "function",
      name: "approve",
      stateMutability: "nonpayable",
      inputs: [
        {
          name: "spender",
          type: "address",
        },
        {
          name: "amount",
          type: "uint256",
        },
      ],
      outputs: [
        {
          type: "bool",
        },
      ],
    },
  ],
} as const;