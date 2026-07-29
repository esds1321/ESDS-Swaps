const FREE_LIMIT = 3;

/**
 * Temporary in-memory storage.
 *
 * Production:
 * Redis / Database
 */
const quotaStore = new Map<string, number>();

function normalizeWallet(
  wallet: string
): string {
  if (!wallet) {
    throw new Error("Wallet is required.");
  }

  return wallet.toLowerCase();
}

/* -------------------------------------------------------------------------- */
/*                                   READ                                     */
/* -------------------------------------------------------------------------- */

export async function getRemainingFreeQuota(
  wallet: string
): Promise<number> {
  const key = normalizeWallet(wallet);

  return quotaStore.get(key) ?? FREE_LIMIT;
}

export async function hasFreeQuota(
  wallet: string
): Promise<boolean> {
  const remaining =
    await getRemainingFreeQuota(wallet);

  return remaining > 0;
}

/* -------------------------------------------------------------------------- */
/*                                   WRITE                                    */
/* -------------------------------------------------------------------------- */

export async function consumeFreeQuota(
  wallet: string
): Promise<number> {
  const key = normalizeWallet(wallet);

  const current =
    quotaStore.get(key) ?? FREE_LIMIT;

  if (current <= 0) {
    quotaStore.set(key, 0);

    return 0;
  }

  const remaining = Math.max(
    current - 1,
    0
  );

  quotaStore.set(
    key,
    remaining
  );

  return remaining;
}

export async function resetFreeQuota(
  wallet: string
): Promise<void> {
  const key = normalizeWallet(wallet);

  quotaStore.set(
    key,
    FREE_LIMIT
  );
}

export async function addFreeQuota(
  wallet: string,
  amount: number
): Promise<number> {
  const key = normalizeWallet(wallet);

  if (amount <= 0) {
    return (
      quotaStore.get(key) ??
      FREE_LIMIT
    );
  }

  const current =
    quotaStore.get(key) ?? FREE_LIMIT;

  const total =
    current + amount;

  quotaStore.set(
    key,
    total
  );

  return total;
}

export async function clearFreeQuota(
  wallet: string
): Promise<void> {
  const key = normalizeWallet(wallet);

  quotaStore.delete(key);
}

/* -------------------------------------------------------------------------- */

export { FREE_LIMIT };