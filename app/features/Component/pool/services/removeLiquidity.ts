import {
  Address,
  Hash,
  WalletClient,
  parseUnits,
} from "viem";

/* -------------------------------------------------------------------------- */
/*                                   ABI                                      */
/* -------------------------------------------------------------------------- */

export const REMOVE_LIQUIDITY_ABI = [
  {
    type: "function",
    name: "removeLiquidity",
    stateMutability: "nonpayable",
    inputs: [
      { name: "tokenA", type: "address" },
      { name: "tokenB", type: "address" },
      { name: "liquidity", type: "uint256" },
      { name: "amountAMin", type: "uint256" },
      { name: "amountBMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountA", type: "uint256" },
      { name: "amountB", type: "uint256" },
    ],
  },

  {
    type: "function",
    name: "removeLiquidityETH",
    stateMutability: "nonpayable",
    inputs: [
      { name: "token", type: "address" },
      { name: "liquidity", type: "uint256" },
      { name: "amountTokenMin", type: "uint256" },
      { name: "amountETHMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountToken", type: "uint256" },
      { name: "amountETH", type: "uint256" },
    ],
  },
] as const;

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

export interface ExecuteRemoveLiquidityParams {
  routerAddress: Address;

  tokenA: Address;
  tokenB: Address;

  liquidity: string;

  minA: bigint;
  minB: bigint;

  to: Address;

  isNativeA?: boolean;
  isNativeB?: boolean;

  deadlineMinutes?: number;
}

/* -------------------------------------------------------------------------- */
/*                            EXECUTE REMOVE LP                               */
/* -------------------------------------------------------------------------- */

export async function executeRemoveLiquidity(
  walletClient: WalletClient,
  params: ExecuteRemoveLiquidityParams
): Promise<Hash> {
  const account = walletClient.account;

  if (!account) {
    throw new Error("Wallet not connected.");
  }

  if (!params.liquidity || Number(params.liquidity) <= 0) {
    throw new Error("Liquidity amount must be greater than zero.");
  }

  const deadline = BigInt(
    Math.floor(Date.now() / 1000) +
      (params.deadlineMinutes ?? 20) * 60
  );

  const liquidity = parseUnits(params.liquidity, 18);

  try {
    /* ---------------------------------------------------------------------- */
    /*                            TOKEN / NATIVE                              */
    /* ---------------------------------------------------------------------- */

    if (params.isNativeA) {
      return await walletClient.writeContract({
        account,
        chain: undefined,
        address: params.routerAddress,
        abi: REMOVE_LIQUIDITY_ABI,
        functionName: "removeLiquidityETH",
        args: [
          params.tokenB,
          liquidity,
          params.minB,
          params.minA,
          params.to,
          deadline,
        ],
      });
    }

    if (params.isNativeB) {
      return await walletClient.writeContract({
        account,
        chain: undefined,
        address: params.routerAddress,
        abi: REMOVE_LIQUIDITY_ABI,
        functionName: "removeLiquidityETH",
        args: [
          params.tokenA,
          liquidity,
          params.minA,
          params.minB,
          params.to,
          deadline,
        ],
      });
    }

    /* ---------------------------------------------------------------------- */
    /*                             ERC20 / ERC20                              */
    /* ---------------------------------------------------------------------- */

    return await walletClient.writeContract({
      account,
      chain: undefined,
      address: params.routerAddress,
      abi: REMOVE_LIQUIDITY_ABI,
      functionName: "removeLiquidity",
      args: [
        params.tokenA,
        params.tokenB,
        liquidity,
        params.minA,
        params.minB,
        params.to,
        deadline,
      ],
    });
  } catch (error) {
    console.error("[Remove Liquidity]", error);
    throw error;
  }
}