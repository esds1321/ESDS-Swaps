"use client";

// ✅ 1. Tambahkan useBalance dari wagmi
import { useAccount, useBalance } from "wagmi";
import { parseUnits } from "viem";

// ❌ 2. Hapus import useTokenBalance() yang lama
// import { useTokenBalance } from "./useTokenBalance";
import { useTokenStore } from "@/app/store/token-store";
import { useSwapStore } from "@/app/store/swap-store";
// ✅ 3. Tambahkan isNativeToken
import { isSameToken, isNativeToken } from "@/app/utills/token";

interface ValidationResult {
  valid: boolean;
  error: string | null;
  insufficient: boolean;
}

export function useSwapValidation() {
  const { address } = useAccount();
  const { fromToken, toToken, fromAmount } = useTokenStore();
  const { quote, isQuoteExpired } = useSwapStore();
  
  // ✅ 4. Gunakan useBalance bawaan Wagmi agar tidak pernah salah tarik saldo token lagi
  const { data: balanceData } = useBalance({
    address: address,
    // Jika token adalah native (BNB/ETH), biarkan undefined. Jika ERC20, masukkan address-nya.
    token: fromToken && !isNativeToken(fromToken) ? (fromToken.address as `0x${string}`) : undefined,
    chainId: fromToken?.chainId,
  });

  function validate(): ValidationResult {
    if (!address) {
      return { valid: false, error: "Wallet not connected", insufficient: false };
    }

    if (!fromToken || !toToken) {
      return { valid: false, error: "Token not selected", insufficient: false };
    }

    if (isSameToken(fromToken, toToken)) {
      return { valid: false, error: "Cannot swap same token", insufficient: false };
    }

    if (!fromAmount || Number(fromAmount) <= 0) {
      return { valid: false, error: "Enter amount", insufficient: false };
    }

    if (isQuoteExpired()) {
      return { valid: false, error: "Quote expired", insufficient: false };
    }

    if (!quote?.calldata || !quote?.amountOut) {
      return { valid: false, error: "Quote unavailable", insufficient: false };
    }

    let amount: bigint;
    try {
      amount = parseUnits(String(fromAmount), fromToken.decimals);
    } catch {
      return { valid: false, error: "Invalid amount", insufficient: false };
    }

    // ✅ 5. Tarik nilai saldo yang sudah terjamin akurat langsung dari Wagmi
    const walletBalance = balanceData?.value || 0n;

    if (walletBalance < amount) {
      return {
        valid: false,
        error: "Insufficient balance",
        insufficient: true,
      };
    }

    return {
      valid: true,
      error: null,
      insufficient: false,
    };
  }

  return {
    validate,
  };
}