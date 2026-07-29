"use client";

import {
  Loader2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  X,
} from "lucide-react";

import { useLiquidityStore } from "../stores/liquidity-store";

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
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        bg-black/60
        backdrop-blur-sm
        p-4
      "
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
          dark:border-white/10
          dark:bg-[#07111f]
        "
      >
        {/* CLOSE */}

        <button
          onClick={onClose}
          className="
            absolute
            right-4
            top-4
            rounded-full
            p-2
            hover:bg-slate-100
            dark:hover:bg-slate-800
          "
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
                bg-cyan-500/10
              "
            >
              <Loader2
                size={40}
                className="
                  animate-spin
                  text-cyan-500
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
              bg-slate-100
              p-4
              dark:bg-slate-900
            "
          >
            <div className="text-xs text-slate-500">
              Transaction Hash
            </div>

            <div
              className="
                mt-2
                break-all
                font-mono
                text-xs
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
              border-cyan-500
              py-3
              font-medium
              text-cyan-500
              transition
              hover:bg-cyan-500/10
            "
          >
            <ExternalLink size={18} />
            View on Explorer
          </a>
        )}

        {/* BUTTON */}

        {!isPending && (
          <button
            onClick={onClose}
            className="
              mt-6
              w-full
              rounded-2xl
              bg-cyan-500
              py-3
              font-semibold
              text-white
              transition
              hover:bg-cyan-600
            "
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}