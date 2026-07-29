export interface AuthMessageParams {
  wallet: `0x${string}`;
  timestamp: number;
}

/**
 * Message yang digunakan untuk
 * Wallet Authentication.
 *
 * HARUS digunakan oleh:
 * - Frontend (signMessage)
 * - Backend (verifySignature)
 */
export function buildAuthMessage({
  wallet,
  timestamp,
}: AuthMessageParams): string {
  return [
    "ESDS AI Authentication",
    "",
    "Sign this message to authenticate with ESDS AI.",
    "",
    `Wallet: ${wallet}`,
    `Timestamp: ${timestamp}`,
  ].join("\n");
}