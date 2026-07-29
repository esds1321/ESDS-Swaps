// app/features/Component/pool/services/liquidityTransaction.ts

import {
  BaseError,
  ContractFunctionRevertedError,
  Hash,
  PublicClient,
  TransactionReceipt,
  UserRejectedRequestError,
} from "viem";

export interface WaitTransactionOptions {
  confirmations?: number;
  timeout?: number;
}

/* ===========================================================
 * WAIT FOR TRANSACTION
 * =========================================================== */

export async function waitForTransaction(
  publicClient: PublicClient,
  hash: Hash,
  options: WaitTransactionOptions = {}
): Promise<TransactionReceipt> {
  const {
    confirmations = 1,
    timeout,
  } = options;

  try {
    const receipt = await publicClient.waitForTransactionReceipt({
      hash,
      confirmations,
      timeout,
    });

    if (receipt.status === "reverted") {
      throw new Error("Transaction reverted.");
    }

    return receipt;
  } catch (error) {
    console.error("[Liquidity Transaction]", error);
    throw error;
  }
}

/* ===========================================================
 * ERROR PARSER
 * =========================================================== */

export function parseTransactionError(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Unknown transaction error.";
  }

  if (error instanceof BaseError) {
    //-----------------------------------------
    // User Reject
    //-----------------------------------------

    const rejected = error.walk(
      (err) => err instanceof UserRejectedRequestError
    );

    if (rejected) {
      return "Transaction cancelled by user.";
    }

    //-----------------------------------------
    // Smart Contract Revert
    //-----------------------------------------

    const reverted = error.walk(
      (err) => err instanceof ContractFunctionRevertedError
    );

    if (reverted instanceof ContractFunctionRevertedError) {
      const reason =
        reverted.data?.errorName ??
        reverted.reason ??
        reverted.shortMessage ??
        reverted.message;

      return parseDexRevertReason(reason);
    }

    //-----------------------------------------
    // Viem short message
    //-----------------------------------------

    if (error.shortMessage) {
      return parseGenericError(error.shortMessage);
    }
  }

  return parseGenericError(error.message);
}

/* ===========================================================
 * GENERIC PARSER
 * =========================================================== */

function parseGenericError(message: string): string {
  const text = message.toLowerCase();

  if (text.includes("user rejected")) {
    return "Transaction cancelled by user.";
  }

  if (text.includes("insufficient funds")) {
    return "Insufficient native token balance to pay gas fees.";
  }

  if (text.includes("gas")) {
    return "Gas estimation failed. Please try again.";
  }

  if (text.includes("allowance")) {
    return "Token allowance is insufficient. Please approve token first.";
  }

  if (text.includes("approve")) {
    return "Please approve the token before continuing.";
  }

  if (text.includes("deadline")) {
    return "Transaction expired. Please submit again.";
  }

  if (text.includes("slippage")) {
    return "Slippage tolerance exceeded.";
  }

  if (text.includes("network")) {
    return "Network error. Please check your wallet connection.";
  }

  if (text.includes("execution reverted")) {
    return "Smart contract execution reverted.";
  }

  return message;
}

/* ===========================================================
 * DEX REVERT PARSER
 * =========================================================== */

function parseDexRevertReason(reason: string): string {
  const text = reason.toUpperCase();

  //-----------------------------------------
  // Deadline
  //-----------------------------------------

  if (text.includes("EXPIRED")) {
    return "Transaction deadline exceeded.";
  }

  //-----------------------------------------
  // Slippage
  //-----------------------------------------

  if (
    text.includes("INSUFFICIENT_A_AMOUNT") ||
    text.includes("INSUFFICIENT_B_AMOUNT") ||
    text.includes("INSUFFICIENT_OUTPUT_AMOUNT")
  ) {
    return "Slippage tolerance exceeded.";
  }

  //-----------------------------------------
  // Liquidity
  //-----------------------------------------

  if (
    text.includes("INSUFFICIENT_LIQUIDITY") ||
    text.includes("INSUFFICIENT_INPUT_AMOUNT")
  ) {
    return "Pool liquidity is insufficient.";
  }

  //-----------------------------------------
  // Transfer
  //-----------------------------------------

  if (
    text.includes("TRANSFER_FAILED") ||
    text.includes("TRANSFER_FROM_FAILED")
  ) {
    return "Token transfer failed.";
  }

  //-----------------------------------------
  // Invalid Pair
  //-----------------------------------------

  if (text.includes("IDENTICAL_ADDRESSES")) {
    return "Cannot use identical token addresses.";
  }

  if (text.includes("INVALID_PATH")) {
    return "Invalid swap path.";
  }

  if (text.includes("PAIR_NOT_FOUND")) {
    return "Liquidity pool not found.";
  }

  //-----------------------------------------
  // Generic
  //-----------------------------------------

  if (reason.length > 100) {
    return "Smart contract execution reverted.";
  }

  return reason;
}