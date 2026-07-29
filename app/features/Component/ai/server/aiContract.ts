import {
  readContract,
  writeContract,
} from "viem/actions";

import {
  publicClient,
  walletClient,
} from "./baseClient";

import {
  AI_PAYMENT_ABI,
} from "../contract/aiAbi";

import {
  getRemainingFreeQuota,
  consumeFreeQuota,
} from "./freeQuota";

const CONTRACT =
  process.env
    .NEXT_PUBLIC_AI_PAYMENT_CONTRACT as `0x${string}`;

/* -------------------------------------------------------------------------- */
/*                                   View                                     */
/* -------------------------------------------------------------------------- */

export async function getPaidCredits(
  wallet: `0x${string}`
): Promise<number> {
  const credits =
    await readContract(publicClient, {
      address: CONTRACT,
      abi: AI_PAYMENT_ABI,
      functionName: "remainingCredits",
      args: [wallet],
    });

  return Number(credits);
}

/**
 * Total credits yang dapat digunakan.
 *
 * Prioritas:
 * 1. Free quota
 * 2. Paid credits
 */
export async function remainingCredits(
  wallet: `0x${string}`
): Promise<number> {
  const free =
    await getRemainingFreeQuota(wallet);

  if (free > 0) {
    return free;
  }

  return getPaidCredits(wallet);
}

export async function getUserInfo(
  wallet: `0x${string}`
) {
  return readContract(publicClient, {
    address: CONTRACT,
    abi: AI_PAYMENT_ABI,
    functionName: "getUserInfo",
    args: [wallet],
  });
}

export async function packageInfo() {
  return readContract(publicClient, {
    address: CONTRACT,
    abi: AI_PAYMENT_ABI,
    functionName: "packageInfo",
  });
}

/* -------------------------------------------------------------------------- */
/*                                   Write                                    */
/* -------------------------------------------------------------------------- */

/**
 * Consume AI Credits.
 *
 * Flow:
 * 1. Gunakan free quota jika masih tersedia.
 * 2. Jika habis, consume paid credits di smart contract.
 */
export async function consumeCredit(
  wallet: `0x${string}`,
  amount = 1
): Promise<`0x${string}` | null> {
  if (amount <= 0) {
    throw new Error(
      "Invalid credit amount."
    );
  }

  const free =
    await getRemainingFreeQuota(wallet);

  if (free > 0) {
    await consumeFreeQuota(wallet);

    return null;
  }

  const hash =
    await writeContract(walletClient, {
      address: CONTRACT,
      abi: AI_PAYMENT_ABI,
      functionName: "consumeCredits",
      args: [
        wallet,
        BigInt(amount),
      ],
    });

  const receipt =
    await publicClient.waitForTransactionReceipt({
      hash,
    });

  if (receipt.status !== "success") {
    throw new Error(
      "Failed to consume AI credits."
    );
  }

  return hash;
}