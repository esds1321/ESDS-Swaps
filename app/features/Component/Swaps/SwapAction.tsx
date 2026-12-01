"use client";

import { useState, useEffect } from "react";
import { Orbitron } from "next/font/google";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { parseUnits } from "viem";

import { useSwapStore } from "@/app/store/swap-store";
import { useTokenStore } from "@/app/store/token-store";
import { useAllowance } from "@/app/features/Component/hooks/useAllowance";
import { useApprove } from "@/app/features/Component/hooks/useApprove";
import { useSwapExecution } from "@/app/features/Component/hooks/useSwapExecution";
import { useSwapValidation } from "@/app/features/Component/hooks/useSwapValidation";
import { useSwitchNetwork } from "@/app/features/Component/hooks/useSwitchNetwork";
import { isNativeToken } from "@/app/utills/token";

const orbitron = Orbitron({
  subsets: ["latin"],
});

// ==========================================
// HELPER: PEMBERSIH PESAN ERROR DARI WAGMI/VIEM
// ==========================================
function cleanErrorMessage(error: string | null): string | null {
  if (!error) return null;

  if (
    error.includes("User rejected") ||
    error.includes("User denied") ||
    error.includes("rejected the request")
  ) {
    return "User rejected the transaction request.";
  }

  let msg = error;

  if (msg.includes("Request Arguments:")) {
    msg = msg.split("Request Arguments:")[0].trim();
  }

  if (msg.includes("Contract Call:")) {
    msg = msg.split("Contract Call:")[0].trim();
  }

  if (msg.includes("Details:")) {
    msg = msg.split("Details:")[0].trim();
  }

  msg = msg.replace(/0x[a-fA-F0-9]{10,}/gi, (match) => {
    return `${match.slice(0, 6)}...${match.slice(-4)}`;
  });

  if (msg.length > 180) {
    msg = msg.slice(0, 175) + "...";
  }

  return msg || "An unknown error occurred during swap.";
}

export default function SwapAction() {
  const { address } = useAccount();
  const [localError, setLocalError] = useState<string | null>(null);
  const [timeNow, setTimeNow] = useState(Date.now());
  const [showError, setShowError] = useState(false);

  const {
    quote,
    valid,
    loading,
    status,
    error,
    quoteExpiresAt,
  } = useSwapStore();

  const {
    fromToken,
    fromAmount,
  } = useTokenStore();

  const {
    approve,
    approving,
  } = useApprove();

  const {
    executeSwap,
  } = useSwapExecution();

  const {
    validate,
  } = useSwapValidation();

  const {
    needSwitch,
    switchNetwork,
    switching,
  } = useSwitchNetwork();

  const spender = quote?.calldata?.to;
  const { allowance, refetch } = useAllowance(spender);

  useEffect(() => {
    const interval = setInterval(() => setTimeNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const quoteExpired = quoteExpiresAt > 0 && timeNow > quoteExpiresAt;

  let amountInput = 0n;
  try {
    if (fromToken && fromAmount) {
      amountInput = parseUnits(fromAmount, fromToken.decimals);
    }
  } catch {
    amountInput = 0n;
  }

  const needApprove = Boolean(
    fromToken &&
    !isNativeToken(fromToken) &&
    quote?.calldata &&
    allowance < amountInput
  );

  const impact = Number(quote?.priceImpact);
  const blocked = !Number.isNaN(impact) && impact >= 15;

  const hasRouteWarning = quote?.warnings && quote.warnings.length > 0;
  
  const rawError = error || localError || (hasRouteWarning ? quote.warnings[0] : null);

  const displayErrorMessage = (() => {
    if (!rawError) return null;
    let errStr = "";
    if (typeof rawError === "string") {
      errStr = rawError;
    } else if (rawError instanceof Error) {
      errStr = rawError.message;
    } else if (typeof rawError === "object") {
      errStr = (rawError as any).message || JSON.stringify(rawError);
    } else {
      errStr = String(rawError);
    }
    
    return cleanErrorMessage(errStr);
  })();

  // FITUR: Auto-dismiss error setelah 5 detik
  useEffect(() => {
    if (displayErrorMessage) {
      setShowError(true);
      const timer = setTimeout(() => {
        setShowError(false);
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      setShowError(false);
    }
  }, [displayErrorMessage]);

  // Cek validasi saldo secara real-time untuk keperluan UI tombol
  const validationCheck = validate();
  const isInsufficientBalance = validationCheck.error === "Insufficient balance" || validationCheck.insufficient;

  async function handleSwap() {
    setLocalError(null);
    try {
      const validation = validate();
      if (!validation.valid) {
        setLocalError(validation.error || "Validasi transaksi gagal.");
        return;
      }

      if (quoteExpired) {
        setLocalError("Harga kadaluarsa, mohon tunggu rute diperbarui.");
        return;
      }

      if (blocked) {
        setLocalError("Price Impact terlalu tinggi, transaksi dibatalkan.");
        return;
      }

      if (needSwitch) {
        await switchNetwork();
        return;
      }

      if (needApprove) {
        await approve();
        await refetch();
        return;
      }

      await executeSwap();
    } catch (err: any) {
      console.error("Swap error:", err);
      setLocalError(err?.message || "Terjadi kesalahan pada wallet atau jaringan.");
    }
  }

  if (!address) {
    return (
      <div className={`${orbitron.className} w-full flex justify-center`}>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className={`${orbitron.className} w-full flex flex-col gap-3`}>
      {displayErrorMessage && showError && (
        <div className="w-full rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 p-3 text-xs md:text-sm text-red-600 dark:text-red-400 font-medium shadow-sm flex items-start justify-between gap-2 transition-colors">
          <div className="break-all overflow-y-auto max-h-[100px] [scrollbar-width:thin] flex-1">
            ⚠️ {displayErrorMessage}
          </div>
          <button
            onClick={() => setShowError(false)}
            className="text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-300 font-bold text-base leading-none px-1 rounded transition-colors"
            title="Close"
          >
            &times;
          </button>
        </div>
      )}

      {(() => {
        if (loading) {
          return (
            <button disabled className="w-full rounded-xl border border-transparent dark:border-slate-800/60 bg-slate-100 dark:bg-black/20 py-3.5 text-slate-400 dark:text-slate-500 text-sm md:text-base font-semibold animate-pulse transition-colors">
              Getting Quote...
            </button>
          );
        }

        if (switching) {
          return (
            <button disabled className="w-full rounded-xl bg-blue-500/80 dark:bg-blue-600/80 py-3.5 text-sm md:text-base font-semibold text-white shadow-sm cursor-not-allowed animate-pulse transition-colors">
              Switching Network...
            </button>
          );
        }

        if (needSwitch) {
          return (
            <button onClick={switchNetwork} className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 py-3.5 text-sm md:text-base font-semibold text-white shadow-md shadow-blue-500/20 transition-all">
              Switch Network
            </button>
          );
        }

        if (status === "approving" || approving) {
          return (
            <button disabled className="w-full rounded-xl bg-amber-500 dark:bg-amber-600 py-3.5 text-sm md:text-base text-white font-semibold animate-pulse transition-colors">
              Approving Token...
            </button>
          );
        }

        if (status === "signing") {
          return (
            <button disabled className="w-full rounded-xl bg-blue-500 dark:bg-blue-600 py-3.5 text-sm md:text-base text-white font-semibold animate-pulse transition-colors">
              Confirm Wallet...
            </button>
          );
        }

        if (status === "pending") {
          return (
            <button disabled className="w-full rounded-xl bg-blue-500 dark:bg-blue-600 py-3.5 text-sm md:text-base text-white font-semibold animate-pulse transition-colors">
              Transaction Pending...
            </button>
          );
        }

        if (status === "success") {
          return (
            <button disabled className="w-full rounded-xl bg-green-500 dark:bg-green-600 py-3.5 text-sm md:text-base text-white font-semibold transition-colors">
              Swap Completed ✓
            </button>
          );
        }

        if (!valid && !displayErrorMessage) {
          return (
            <button disabled className="w-full rounded-xl bg-slate-100 dark:bg-black/20 py-3.5 text-sm md:text-base text-slate-400 dark:text-slate-500 font-semibold cursor-not-allowed border border-slate-200 dark:border-slate-800/60 transition-colors">
              Enter Amount
            </button>
          );
        }

        const isDisabled = blocked || quoteExpired || !quote?.calldata || !!hasRouteWarning || isInsufficientBalance;

        return (
          <button
            onClick={handleSwap}
            disabled={isDisabled}
            className={`w-full rounded-xl py-3.5 text-sm md:text-base font-semibold transition-all duration-200
              ${isDisabled 
                ? "bg-slate-100 dark:bg-black/20 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-800/60 cursor-not-allowed" 
                : needApprove 
                  ? "bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20" 
                  : "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white shadow-md shadow-blue-500/20"
              }
            `}
          >
            {quoteExpired
              ? "Quote Expired"
              : blocked
              ? "Price Impact Too High"
              : hasRouteWarning
              ? "Route Unavailable"
              : isInsufficientBalance 
              ? "Insufficient Balance"
              : needApprove
              ? "Approve Token"
              : "Swap"}
          </button>
        );
      })()}
    </div>
  );
}