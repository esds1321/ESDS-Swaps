import {
  Address,
  Hash,
  WalletClient,
  parseUnits,
} from "viem";

/* -------------------------------------------------------------------------- */
/*                                   ABI                                      */
/* -------------------------------------------------------------------------- */

export const LIQUIDITY_ROUTER_ABI = [
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "addLiquidity",
    inputs: [
      { name: "tokenA", type: "address" },
      { name: "tokenB", type: "address" },
      { name: "amountADesired", type: "uint256" },
      { name: "amountBDesired", type: "uint256" },
      { name: "amountAMin", type: "uint256" },
      { name: "amountBMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountA", type: "uint256" },
      { name: "amountB", type: "uint256" },
      { name: "liquidity", type: "uint256" },
    ],
  },

  {
    type: "function",
    stateMutability: "payable",
    name: "addLiquidityETH",
    inputs: [
      { name: "token", type: "address" },
      { name: "amountTokenDesired", type: "uint256" },
      { name: "amountTokenMin", type: "uint256" },
      { name: "amountETHMin", type: "uint256" },
      { name: "to", type: "address" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [
      { name: "amountToken", type: "uint256" },
      { name: "amountETH", type: "uint256" },
      { name: "liquidity", type: "uint256" },
    ],
  },

  {
    type: "function",
    stateMutability: "nonpayable",
    name: "removeLiquidity",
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
    stateMutability: "nonpayable",
    name: "removeLiquidityETH",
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

export interface AddLiquidityParams {
  tokenA: Address;
  tokenB: Address;

  amountA: string;
  amountB: string;

  decimalsA: number;
  decimalsB: number;

  minA: bigint;
  minB: bigint;

  to: Address;

  isNativeA?: boolean;
  isNativeB?: boolean;

  deadlineMinutes?: number;
}

export interface RemoveLiquidityParams {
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
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

function getDeadline(minutes = 20): bigint {
  return BigInt(
    Math.floor(Date.now() / 1000) + minutes * 60,
  );
}

function requireWallet(wallet: WalletClient): NonNullable<WalletClient["account"]> {
  const { account } = wallet;

  if (!account) {
    throw new Error("Wallet not connected");
  }

  return account;
}

/* -------------------------------------------------------------------------- */
/*                             ADD LIQUIDITY                                  */
/* -------------------------------------------------------------------------- */

export async function executeAddLiquidity(
  wallet: WalletClient,
  router: Address,
  params: AddLiquidityParams,
): Promise<Hash> {
  const account = requireWallet(wallet);

  const deadline = getDeadline(params.deadlineMinutes);

  const amountA = parseUnits(
    params.amountA,
    params.decimalsA,
  );

  const amountB = parseUnits(
    params.amountB,
    params.decimalsB,
  );

  if (params.isNativeA) {
    return wallet.writeContract({
      account,
      chain: wallet.chain,
      address: router,
      abi: LIQUIDITY_ROUTER_ABI,
      functionName: "addLiquidityETH",
      args: [
        params.tokenB,
        amountB,
        params.minB,
        params.minA,
        params.to,
        deadline,
      ],
      value: amountA,
    });
  }

  if (params.isNativeB) {
    return wallet.writeContract({
      account,
      chain: wallet.chain,
      address: router,
      abi: LIQUIDITY_ROUTER_ABI,
      functionName: "addLiquidityETH",
      args: [
        params.tokenA,
        amountA,
        params.minA,
        params.minB,
        params.to,
        deadline,
      ],
      value: amountB,
    });
  }

  return wallet.writeContract({
    account,
    chain: wallet.chain,
    address: router,
    abi: LIQUIDITY_ROUTER_ABI,
    functionName: "addLiquidity",
    args: [
      params.tokenA,
      params.tokenB,
      amountA,
      amountB,
      params.minA,
      params.minB,
      params.to,
      deadline,
    ],
  });
  
}

/* -------------------------------------------------------------------------- */
/*                           REMOVE LIQUIDITY                                 */
/* -------------------------------------------------------------------------- */

export async function executeRemoveLiquidity(
  wallet: WalletClient,
  router: Address,
  params: RemoveLiquidityParams,
): Promise<Hash> {
  const account = requireWallet(wallet);

  const deadline = getDeadline(params.deadlineMinutes);

  const liquidity = parseUnits(
    params.liquidity,
    18,
  );

  if (params.isNativeA) {
    return wallet.writeContract({
      account,
      chain: wallet.chain,
      address: router,
      abi: LIQUIDITY_ROUTER_ABI,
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
console.log({
  functionName: "addLiquidityETH",
  isNativeA: params.isNativeA,
  isNativeB: params.isNativeB,
});
  if (params.isNativeB) {
    return wallet.writeContract({
      account,
      chain: wallet.chain,
      address: router,
      abi: LIQUIDITY_ROUTER_ABI,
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
console.log({
  functionName: "addLiquidity",
  isNativeA: params.isNativeA,
  isNativeB: params.isNativeB,
});




  return wallet.writeContract({
    account,
    chain: wallet.chain,
    address: router,
    abi: LIQUIDITY_ROUTER_ABI,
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

  
}
