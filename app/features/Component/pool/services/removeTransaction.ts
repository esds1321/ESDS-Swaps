import {
  type PublicClient,
  type WalletClient,
  type TransactionReceipt,
  type Hash,
  decodeEventLog,
} from "viem";

import {
  executeRemoveLiquidity,
  type ExecuteRemoveLiquidityParams,
} from "./removeLiquidity";

import {
  waitForTransaction,
  parseTransactionError,
} from "./liquidityTransaction";

import { PAIR_ABI } from "./pool/pair.abi";

export interface RemoveTransactionResult {
  success: boolean;
  hash?: Hash;
  receipt?: TransactionReceipt;

  withdrawnToken0?: bigint;
  withdrawnToken1?: bigint;

  errorMessage?: string;
}

export async function processRemoveLiquidity(
  publicClient: PublicClient,
  walletClient: WalletClient,
  params: ExecuteRemoveLiquidityParams
): Promise<RemoveTransactionResult> {
  try {
    //-------------------------------------------------------
    // 1. Send transaction
    //-------------------------------------------------------

    const hash = await executeRemoveLiquidity(
      walletClient,
      params
    );

    //-------------------------------------------------------
    // 2. Wait confirmation
    //-------------------------------------------------------

    const receipt = await waitForTransaction(
      publicClient,
      hash,
      { confirmations: 1 }
    );

    //-------------------------------------------------------
    // 3. Parse Burn event
    //-------------------------------------------------------

    const burn = parseBurnEvent(receipt);

    return {
      success: true,
      hash,
      receipt,
      withdrawnToken0: burn.amount0,
      withdrawnToken1: burn.amount1,
    };
  } catch (err) {
    console.error("Remove Liquidity Failed:", err);

    return {
      success: false,
      errorMessage: parseTransactionError(err),
    };
  }
}

/* ============================================================
 * Burn Event Parser
 * ========================================================== */

interface BurnResult {
  amount0?: bigint;
  amount1?: bigint;
}

function parseBurnEvent(
  receipt: TransactionReceipt
): BurnResult {
  for (const log of receipt.logs) {
    try {
      const decoded = decodeEventLog({
        abi: PAIR_ABI,
        data: log.data,
        topics: log.topics,
      });

      if (decoded.eventName !== "Burn") continue;

      const args = decoded.args;

      return {
        amount0: args.amount0,
        amount1: args.amount1,
      };
    } catch {
      // Ignore log yang bukan Burn event
    }
  }

  return {};
}