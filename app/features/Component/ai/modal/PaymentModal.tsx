"use client";

import { useState, type ReactNode } from "react";
import { Orbitron } from "next/font/google";

import {
  BrainCircuit,
  CheckCircle2,
  Coins,
  Loader2,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";

import { useAccount } from "wagmi";

import { useApproveAI } from "../hooks/useApproveAI";
import { useBuyCredits } from "../hooks/useBuyCredits";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const PACKAGE_PRICE = 100_000n;

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PaymentModal({ open, onClose }: PaymentModalProps) {
  const { isConnected } = useAccount();

  const [step, setStep] = useState<"idle" | "approve" | "buy">("idle");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const { approve, loading: approving } = useApproveAI();
  const { buyCredits, loading: buying } = useBuyCredits();

  if (!open) return null;

  const loading = approving || buying;

  async function handlePayment() {
    if (loading) return;

    try {
      setError(null);
      setSuccess(false);

      setStep("approve");

      await approve(PACKAGE_PRICE);

      setStep("buy");

      await buyCredits();

      setSuccess(true);

      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Transaction failed."
      );
    } finally {
      setStep("idle");
    }
  }

  return (
    <div
      className={`
        ${orbitron.className}
        fixed inset-0 z-[99999]
        flex items-center justify-center
        bg-slate-900/40 dark:bg-black/60
        backdrop-blur-sm
        p-4
        transition-colors
        duration-300
      `}
    >
      <div
        className="
          relative
          w-full
          max-w-md
          overflow-hidden
          rounded-2xl sm:rounded-3xl
          border border-slate-200 dark:border-slate-800/60
          bg-white dark:bg-[#0b0e14]
          shadow-2xl dark:shadow-none
          transition-all
        "
      >
        <button
          type="button"
          onClick={() => {
            if (!loading) {
              setError(null);
              onClose();
            }
          }}
          disabled={loading}
          className="
            absolute
            right-4 top-4
            rounded-xl
            border border-slate-200 dark:border-slate-800/60
            bg-slate-50 dark:bg-[#131823]
            p-2
            text-slate-500 dark:text-slate-400
            hover:border-blue-500/40 hover:bg-blue-50 hover:text-blue-600
            dark:hover:border-blue-500/40 dark:hover:bg-blue-500/15 dark:hover:text-blue-400
            transition-colors
            active:scale-95
          "
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="p-5 sm:p-7">
          <div
            className="
              mb-5 sm:mb-6
              flex
              h-14 w-14 sm:h-16 sm:w-16
              items-center
              justify-center
              rounded-2xl
              bg-blue-600 dark:bg-blue-500
              shadow-lg shadow-blue-500/20
            "
          >
            <Coins
              size={28}
              className="text-white sm:h-[32px] sm:w-[32px]"
            />
          </div>

          <h2 className="text-lg font-bold tracking-wide text-slate-900 transition-colors dark:text-white sm:text-xl">
            Purchase AI Credits
          </h2>

          <p className="mt-2.5 text-xs font-medium leading-relaxed tracking-normal text-slate-500 transition-colors dark:text-slate-400 sm:text-sm">
            Continue using ESDS AI by purchasing another premium AI credit package using USDC Base payment.
          </p>

          <div className="mt-5 space-y-2.5 sm:mt-6">
            <Feature
              icon={<BrainCircuit size={16} />}
              title="100 AI Credits"
              description="Continue chatting with ESDS AI."
            />

            <Feature
              icon={<Sparkles size={16} />}
              title="Premium AI"
              description="Access every blockchain agent."
            />

            <Feature
              icon={<CheckCircle2 size={16} />}
              title="Instant Activation"
              description="Credits become active immediately."
            />
          </div>

          {/* Kotak Harga */}
          <div
            className="
              mt-5 sm:mt-6
              rounded-xl
              border border-blue-600/20 dark:border-blue-400/20
              bg-blue-50 dark:bg-blue-500/15
              p-4
              transition-colors
            "
          >
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold tracking-wide text-blue-700 dark:text-blue-400">
                Price :
              </span>

              <div className="flex items-center gap-2 font-bold tracking-wide text-slate-900 dark:text-white">
                {/* Logo USDC + Base Network Badge */}
                <div className="relative flex shrink-0 items-center justify-center">
                  <img
                    src="https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=029"
                    alt="USDC"
                    className="h-[18px] w-[18px] rounded-full"
                  />
                  <img
                    src="/chains/base.svg"
                    alt="Base Network"
                    className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-[1.5px] border-blue-50 bg-white dark:border-[#131823]"
                  />
                </div>
                <span>0.10 USDC</span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold tracking-wide text-blue-700 dark:text-blue-400">
                Credits :
              </span>
              <span className="font-bold tracking-wide text-slate-900 dark:text-white">
                +100
              </span>
            </div>
          </div>

          {error && (
            <div
              className="
                mt-4
                rounded-xl
                border
                border-red-500/30
                bg-red-500/10
                p-3
                text-xs
                font-medium
                tracking-normal
                text-red-500
              "
            >
              {error}
            </div>
          )}

          {success && (
            <div
              className="
                mt-4
                rounded-xl
                border
                border-green-500/30
                bg-green-500/10
                p-3
                text-xs
                font-semibold
                tracking-wide
                text-green-500
              "
            >
              ✅ AI Credits purchased successfully.
            </div>
          )}

          {!isConnected ? (
            <button
              type="button"
              disabled
              className="
                mt-5 sm:mt-6
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border border-slate-200 dark:border-slate-800/60
                bg-slate-100 dark:bg-[#131823]
                py-3.5
                text-xs
                font-semibold
                tracking-wider
                text-slate-400 dark:text-slate-500
                transition-colors
              "
            >
              <Wallet size={18} className="shrink-0" />
              Connect Wallet First
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePayment}
              disabled={loading || success}
              className="
                mt-5 sm:mt-6
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-blue-600 dark:bg-blue-500
                py-3.5
                text-xs sm:text-sm
                font-semibold
                tracking-wider
                text-white
                shadow-lg shadow-blue-500/20
                transition-all
                duration-200
                hover:bg-blue-700 dark:hover:bg-blue-400
                active:scale-[0.98]
                disabled:cursor-not-allowed
                disabled:scale-100
                disabled:opacity-60
                disabled:hover:bg-blue-600 dark:disabled:hover:bg-blue-500
              "
            >
              {loading ? (
                <>
                  <Loader2
                    size={18}
                    className="shrink-0 animate-spin"
                  />
                  {step === "approve"
                    ? "Approving USDC..."
                    : "Purchasing AI Credits..."}
                </>
              ) : success ? (
                <>
                  <CheckCircle2 size={18} className="shrink-0" />
                  Credits Added
                </>
              ) : (
                <>
                  <Coins size={18} className="shrink-0" />
                  Buy 100 AI Credits
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface FeatureProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function Feature({ icon, title, description }: FeatureProps) {
  return (
    <div
      className="
        flex
        gap-3
        rounded-xl
        border border-slate-200 dark:border-slate-800/60
        bg-slate-50 dark:bg-[#131823]
        p-3
        transition-colors
      "
    >
      <div
        className="
          flex
          h-9 w-9 shrink-0
          items-center
          justify-center
          rounded-lg
          bg-blue-50 text-blue-600
          dark:bg-blue-500/15 dark:text-blue-400
        "
      >
        {icon}
      </div>

      <div className="flex min-w-0 flex-col justify-center">
        <h4 className="text-xs font-bold leading-none tracking-wide text-slate-900 dark:text-white sm:text-sm">
          {title}
        </h4>
        <p className="mt-1 text-[11px] font-medium leading-tight tracking-normal text-slate-500 dark:text-slate-400 sm:text-xs">
          {description}
        </p>
      </div>
    </div>
  );
}