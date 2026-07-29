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
        bg-black/60
        backdrop-blur-sm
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
          dark:border-white/10
          dark:bg-[#07111f]
        "
      >
        {/* HEADER */}

        <div className="flex items-center justify-between">

          <h2 className="text-xl font-bold">
            Transaction
          </h2>

          <button
            onClick={() =>
              setReceiptOpen(false)
            }
            className="
              rounded-full
              p-2
              hover:bg-slate-100
              dark:hover:bg-slate-800
            "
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
                text-cyan-500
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

          <div className="mt-4 text-lg font-semibold">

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

        <div className="mt-8 space-y-3">

          <div className="flex justify-between">

            <span className="text-slate-500">
              Pair
            </span>

            <span className="font-medium">

              {selectedPool?.token0.symbol}
              {" / "}
              {selectedPool?.token1.symbol}

            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-slate-500">
              Network
            </span>

            <span className="font-medium">

              {selectedPool?.chainId}

            </span>

          </div>

          <div className="flex justify-between gap-4">

            <span className="text-slate-500">
              Tx
            </span>

            <span
              className="
                max-w-[180px]
                truncate
                font-mono
                text-xs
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
              mt-8
              flex
              items-center
              justify-center
              gap-2
              rounded-2xl
              border
              border-cyan-500
              py-3
              text-cyan-500
              transition
              hover:bg-cyan-500/10
            "
          >
            <ExternalLink size={18} />

            View on Explorer

          </a>

        )}

        {/* CLOSE */}

        <button
          onClick={() =>
            setReceiptOpen(false)
          }
          className="
            mt-4
            w-full
            rounded-2xl
            bg-cyan-500
            py-3
            font-semibold
            text-white
            hover:bg-cyan-400
          "
        >
          Close
        </button>

      </div>
    </div>
  );
}