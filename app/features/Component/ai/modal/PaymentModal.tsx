"use client";

import { useState, type ReactNode } from "react";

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
      className="
        fixed inset-0 z-[99999]
        flex items-center justify-center
        bg-slate-900/40 dark:bg-black/60
        backdrop-blur-sm
        p-4
        transition-colors
        duration-300
      "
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

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white transition-colors">
            Purchase AI Credits
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400 transition-colors">
            Continue using ESDS AI by purchasing another premium AI credit package using USDC Base payment.
          </p>

          <div className="mt-5 sm:mt-6 space-y-2.5">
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
            <div className="flex justify-between items-center text-sm">
              <span className="text-blue-700 dark:text-blue-400 font-medium">Price   :</span>

              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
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
                    className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-[1.5px] border-blue-50 dark:border-[#131823] bg-white"
                  />
                </div>
                <span>0.10 USDC</span>
              </div>
            </div>

            <div className="mt-2.5 flex justify-between items-center text-sm">
              <span className="text-blue-700 dark:text-blue-400 font-medium">Credits :</span>
              <span className="font-bold text-slate-900 dark:text-white">+100</span>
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
                text-sm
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
                text-sm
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
                font-semibold
                text-slate-400 dark:text-slate-500
                transition-colors
              "
            >
              <Wallet size={18} />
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
                text-sm sm:text-base
                font-semibold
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
                    className="animate-spin"
                  />
                  {step === "approve"
                    ? "Approving USDC..."
                    : "Purchasing AI Credits..."}
                </>
              ) : success ? (
                <>
                  <CheckCircle2 size={18} />
                  Credits Added
                </>
              ) : (
                <>
                  <Coins size={18} />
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

      <div className="flex flex-col justify-center">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white leading-none">
          {title}
        </h4>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-tight">
          {description}
        </p>
      </div>
    </div>
  );
}