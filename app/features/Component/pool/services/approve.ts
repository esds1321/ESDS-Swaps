import {
  Address,
  PublicClient,
  WalletClient,
  erc20Abi,
  maxUint256,
  parseUnits,
  Hash,
} from "viem";

export interface ExecuteApproveParams {
  walletClient: WalletClient;
  publicClient?: PublicClient;

  token: Address;
  spender: Address;

  amount: string;
  decimals?: number;

  approveMax?: boolean;

  confirmations?: number;
}

export interface ApproveResult {
  hash: Hash;
  confirmed: boolean;
}

/* ============================================================
 * READ ALLOWANCE
 * ========================================================== */

export async function getAllowance(
  publicClient: PublicClient,
  token: Address,
  owner: Address,
  spender: Address
): Promise<bigint> {
  return publicClient.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "allowance",
    args: [owner, spender],
  });
}

/* ============================================================
 * CHECK ALLOWANCE
 * ========================================================== */

export async function needsApproval(
  publicClient: PublicClient,
  token: Address,
  owner: Address,
  spender: Address,
  amount: string,
  decimals = 18
): Promise<boolean> {
  const allowance = await getAllowance(
    publicClient,
    token,
    owner,
    spender
  );

  const required = parseUnits(amount || "0", decimals);

  return allowance < required;
}

/* ============================================================
 * EXECUTE APPROVE
 * ========================================================== */

export async function executeApprove({
  walletClient,
  publicClient,
  token,
  spender,
  amount,
  decimals = 18,
  approveMax = true,
  confirmations = 1,
}: ExecuteApproveParams): Promise<ApproveResult> {
  if (!walletClient.account) {
    throw new Error("Wallet account not connected.");
  }

  const value = approveMax
    ? maxUint256
    : parseUnits(amount || "0", decimals);

  const hash = await walletClient.writeContract({
    account: walletClient.account,
    chain: walletClient.chain,
    address: token,
    abi: erc20Abi,
    functionName: "approve",
    args: [spender, value],
  });

  if (publicClient) {
    await publicClient.waitForTransactionReceipt({
      hash,
      confirmations,
    });
  }

  return {
    hash,
    confirmed: !!publicClient,
  };
}

/* ============================================================
 * APPROVE MAX
 * ========================================================== */

export async function approveMax(
  walletClient: WalletClient,
  publicClient: PublicClient | undefined,
  token: Address,
  spender: Address
) {
  return executeApprove({
    walletClient,
    publicClient,
    token,
    spender,
    amount: "0",
    approveMax: true,
  });
}

/* ============================================================
 * APPROVE EXACT
 * ========================================================== */

export async function approveExact(
  walletClient: WalletClient,
  publicClient: PublicClient | undefined,
  token: Address,
  spender: Address,
  amount: string,
  decimals = 18
) {
  return executeApprove({
    walletClient,
    publicClient,
    token,
    spender,
    amount,
    decimals,
    approveMax: false,
  });
}