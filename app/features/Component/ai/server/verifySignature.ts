import {
  verifyMessage,
} from "viem";

import {
  buildAuthMessage,
} from "../shared/authMessage";

export interface VerifyWalletRequest {
  wallet: `0x${string}`;

  signature: `0x${string}`;

  timestamp: number;
}

/* -------------------------------------------------------------------------- */
/*                          Verify Wallet Signature                           */
/* -------------------------------------------------------------------------- */

export async function verifyWalletSignature(
  payload: VerifyWalletRequest
): Promise<boolean> {
  const message =
    buildAuthMessage({
      wallet:
        payload.wallet,

      timestamp:
        payload.timestamp,
    });

  try {
    return await verifyMessage({
      address:
        payload.wallet,

      message,

      signature:
        payload.signature,
    });
  } catch (error) {
    console.error(
      "[Verify Signature]",
      error
    );

    return false;
  }
}

export default verifyWalletSignature;