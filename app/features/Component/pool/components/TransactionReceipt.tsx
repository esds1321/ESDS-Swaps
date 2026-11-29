"use client";

import {
  CheckCircle2,
  Loader2,
  ExternalLink,
  X,
} from "lucide-react";

import { useLiquidityStore } from "../stores/liquidity-store";
import { usePoolStore } from "../stores/pool-store";

export default function TransactionReceipt() {
  const {
    receiptOpen,
    setReceiptOpen,
    txHash,
    explorerUrl,
    status,
  } = useLiquidityStore();

  const { selectedPool } =
    usePoolStore();

  if (!receiptOpen) {
    return null;
  }

  const explorerLink =
    explorerUrl && txHash
      ? `${explorerUrl}/tx/${txHash}`
      : null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[10000]
        flex
        items-center
        justify-center
        bg-slate-900/40
        p-4
        backdrop-blur-sm
        dark:bg-black/60
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-2xl
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
        "
      >
        {/* HEADER */}

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Transaction
          </h2>

          <button
            type="button"
            onClick={() =>
              setReceiptOpen(false)
            }
            className="
              rounded-xl
              border
              border-slate-200
              bg-slate-50
              p-2
              text-slate-500
              transition-colors
              hover:border-blue-500/40
              hover:bg-blue-50
              hover:text-blue-600
              dark:border-slate-800/60
              dark:bg-[#131823]
              dark:text-slate-400
              dark:hover:border-blue-500/40
              dark:hover:bg-blue-500/15
              dark:hover:text-blue-400
            "
            aria-label="Close receipt"
          >
            <X size={18} />
          </button>
        </div>

        {/* STATUS */}

        <div className="mt-8 flex flex-col items-center">
          {status === "pending" ||
          status === "confirming" ? (
            <Loader2
              size={60}
              className="
                animate-spin
                text-blue-600
                dark:text-blue-400
              "
            />
          ) : (
            <CheckCircle2
              size={60}
              className="
                text-green-500
              "
            />
          )}

          <div className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            {status === "pending" &&
              "Waiting Wallet"}

            {status ===
              "confirming" &&
              "Confirming Transaction"}

            {status === "success" &&
              "Liquidity Added"}

            {status === "failed" &&
              "Transaction Failed"}
          </div>
        </div>

        {/* INFO */}

        <div className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/60 dark:bg-[#131823]">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              Pair
            </span>

            <span className="font-semibold text-slate-900 dark:text-white">
              {selectedPool?.token0.symbol}
              {" / "}
              {selectedPool?.token1.symbol}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              Network
            </span>

            <span className="font-semibold text-slate-900 dark:text-white">
              {selectedPool?.chainId}
            </span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              Tx
            </span>

            <span
              className="
                max-w-[180px]
                truncate
                font-mono
                text-xs
                text-slate-700
                dark:text-slate-300
              "
            >
              {txHash}
            </span>
          </div>
        </div>

        {/* EXPLORER */}

        {explorerLink && (
          <a
            href={explorerLink}
            target="_blank"
            rel="noreferrer"
            className="
              mt-6
              flex
              items-center
              justify-center
              gap-2
              rounded-2xl
              border
              border-blue-600/30
              bg-blue-50
              py-3
              font-semibold
              text-blue-600
              transition-colors
              hover:bg-blue-100
              dark:border-blue-400/30
              dark:bg-blue-500/15
              dark:text-blue-400
              dark:hover:bg-blue-500/25
            "
          >
            <ExternalLink size={18} />

            View on Explorer
          </a>
        )}

        {/* CLOSE */}

        <button
          type="button"
          onClick={() =>
            setReceiptOpen(false)
          }
          className="
            mt-3
            w-full
            rounded-2xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            shadow-lg
            shadow-blue-500/20
            transition-colors
            hover:bg-blue-700
            dark:bg-blue-500
            dark:hover:bg-blue-400
          "
        >
          Close
        </button>
      </div>
    </div>
  );
}