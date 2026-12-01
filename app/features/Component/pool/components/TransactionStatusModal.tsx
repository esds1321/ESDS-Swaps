"use client";

import { Orbitron } from "next/font/google";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  X,
} from "lucide-react";

import { useLiquidityStore } from "../stores/liquidity-store";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function TransactionStatusModal({
  open,
  onClose,
}: Props) {
  const {
    status,
    txHash,
    explorerUrl,
    error,
    statusMessage,
  } = useLiquidityStore();

  if (!open) {
    return null;
  }

  const isPending =
    status === "pending" ||
    status === "supplying" ||
    status === "confirming";

  const isSuccess =
    status === "success";

  const isFailed =
    status === "failed";

  return (
    <div
      className={`${orbitron.className}
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-slate-900/40
        p-4
        backdrop-blur-sm
        dark:bg-black/60
      `}
    >
      <div
        className="
          relative
          w-full
          max-w-md
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-8
          shadow-2xl
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
        "
      >
        {/* CLOSE */}

        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            right-4
            top-4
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
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* ICON */}

        <div className="flex justify-center">
          {isPending && (
            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-blue-50
                dark:bg-blue-500/15
              "
            >
              <Loader2
                size={40}
                className="
                  animate-spin
                  text-blue-600
                  dark:text-blue-400
                "
              />
            </div>
          )}

          {isSuccess && (
            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-green-500/10
              "
            >
              <CheckCircle2
                size={40}
                className="text-green-500"
              />
            </div>
          )}

          {isFailed && (
            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-red-500/10
              "
            >
              <XCircle
                size={40}
                className="text-red-500"
              />
            </div>
          )}
        </div>

        {/* TITLE */}

        <h2
          className="
            mt-6
            text-center
            text-2xl
            font-bold
            text-slate-900
            dark:text-white
          "
        >
          {isPending && "Transaction Pending"}

          {isSuccess && "Liquidity Added"}

          {isFailed && "Transaction Failed"}
        </h2>

        {/* MESSAGE */}

        <p
          className="
            mt-3
            text-center
            text-sm
            text-slate-500
            dark:text-slate-400
          "
        >
          {statusMessage ||
            (isPending
              ? "Waiting for blockchain confirmation..."
              : isSuccess
              ? "Your liquidity position has been created successfully."
              : error ??
                "Something went wrong while sending the transaction.")}
        </p>

        {/* HASH */}

        {txHash && (
          <div
            className="
              mt-6
              rounded-2xl
              border
              border-slate-200
              bg-slate-50
              p-4
              dark:border-slate-800/60
              dark:bg-[#131823]
            "
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Transaction Hash
            </div>

            <div
              className="
                mt-2
                break-all
                font-mono
                text-xs
                text-slate-800
                dark:text-slate-200
              "
            >
              {txHash}
            </div>
          </div>
        )}

        {/* EXPLORER */}

        {explorerUrl && (
          <a
            href={`${explorerUrl}/tx/${txHash}`}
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
              font-medium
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

        {/* BUTTON */}

        {!isPending && (
          <button
            type="button"
            onClick={onClose}
            className="
              mt-4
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
        )}
      </div>
    </div>
  );
}