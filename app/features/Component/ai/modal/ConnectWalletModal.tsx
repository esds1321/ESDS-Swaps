"use client";

import { useEffect, type ReactNode } from "react";
import { Orbitron } from "next/font/google";

import {
  BrainCircuit,
  Wallet,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  X,
} from "lucide-react";

import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ConnectWalletModal({
  open,
  onClose,
}: Props) {
  const { openConnectModal } = useConnectModal();
  const { isConnected } = useAccount();

  // Tutup modal AI ini otomatis begitu wallet terhubung
  useEffect(() => {
    if (isConnected) {
      onClose();
    }
  }, [isConnected, onClose]);

  if (!open) return null;

  return (
    <div
      className={`
        ${orbitron.className}
        fixed inset-0
        z-[99999]
        flex items-center justify-center
        bg-slate-900/40 dark:bg-black/60
        backdrop-blur-sm
        p-4 sm:p-5
      `}
    >
      <div
        className="
          relative
          w-full
          max-w-lg
          overflow-hidden
          rounded-3xl
          border
          border-slate-200 dark:border-slate-800/60
          bg-white dark:bg-[#0b0e14]
          shadow-2xl dark:shadow-none
          transition-colors duration-300
        "
      >
        {/* Glow */}
        <div
          className="
            pointer-events-none
            absolute
            -top-20
            left-1/2
            h-52
            w-52
            -translate-x-1/2
            rounded-full
            bg-blue-500/10 dark:bg-blue-500/15
            blur-[100px] sm:blur-[120px]
          "
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            right-4 top-4 sm:right-5 sm:top-5
            z-10
            rounded-xl
            border
            border-slate-200 dark:border-slate-800/60
            bg-slate-50 dark:bg-[#131823]
            p-2
            text-slate-500 dark:text-slate-400
            transition-colors
            hover:border-blue-500/40 hover:bg-blue-50 hover:text-blue-600
            dark:hover:border-blue-500/40 dark:hover:bg-blue-500/15 dark:hover:text-blue-400
          "
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="relative p-6 sm:p-10">
          <div
            className="
              mb-6 sm:mb-8
              flex
              h-16 w-16 sm:h-20 sm:w-20
              items-center
              justify-center
              rounded-2xl sm:rounded-3xl
              bg-blue-600 dark:bg-blue-500
              shadow-lg shadow-blue-500/20
            "
          >
            <BrainCircuit
              className="h-8 w-8 text-white sm:h-10 sm:w-10"
            />
          </div>

          <h2 className="text-xl font-bold tracking-wide text-slate-900 dark:text-white sm:text-2xl">
            Connect your wallet
          </h2>

          <p className="mt-3 text-xs font-medium leading-relaxed tracking-normal text-slate-500 dark:text-slate-400 sm:mt-4 sm:text-sm">
            ESDS AI requires a connected wallet to identify your AI
            quota, securely process premium requests, and unlock
            advanced blockchain tools.
          </p>

          <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            <Item
              icon={<ShieldCheck size={18} />}
              title="Secure Identity"
              text="Wallet address is used as your AI account."
            />

            <Item
              icon={<Sparkles size={18} />}
              title="100 Free Messages"
              text="Every wallet receives 100 AI requests for free."
            />

            <Item
              icon={<Wallet size={18} />}
              title="Premium Access"
              text="Continue using AI by paying only $0.10 per 100 messages."
            />
          </div>

          <button
            type="button"
            onClick={() => openConnectModal?.()}
            className="
              mt-6 sm:mt-8
              flex
              w-full
              items-center
              justify-center
              gap-3
              rounded-2xl
              bg-blue-600 dark:bg-blue-500
              py-3.5 sm:py-4
              text-xs sm:text-sm
              font-semibold
              tracking-wider
              text-white
              shadow-lg shadow-blue-500/20
              transition-all duration-300
              hover:scale-[1.02]
              hover:bg-blue-700 dark:hover:bg-blue-400
            "
          >
            Connect Wallet
            <ArrowRight size={18} className="shrink-0" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="
              mt-3 sm:mt-4
              w-full
              rounded-2xl
              border
              border-slate-200 dark:border-slate-800/60
              bg-slate-50 dark:bg-[#131823]
              py-3.5 sm:py-4
              text-xs
              font-semibold
              tracking-wider
              text-slate-600 dark:text-slate-400
              transition-colors
              hover:border-blue-500/40 hover:bg-blue-50 hover:text-blue-600
              dark:hover:border-blue-500/40 dark:hover:bg-blue-500/15 dark:hover:text-blue-400
            "
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}

interface ItemProps {
  icon: ReactNode;
  title: string;
  text: string;
}

function Item({ icon, title, text }: ItemProps) {
  return (
    <div
      className="
        flex
        items-start
        gap-3 sm:gap-4
        rounded-2xl
        border
        border-slate-200 dark:border-slate-800/60
        bg-slate-50 dark:bg-[#131823]
        p-3 sm:p-4
      "
    >
      <div
        className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-blue-50 dark:bg-blue-500/15
          text-blue-600 dark:text-blue-400
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
        <h4 className="text-xs font-bold tracking-wide text-slate-900 dark:text-white sm:text-sm">
          {title}
        </h4>

        <p className="mt-0.5 text-[11px] font-medium leading-relaxed tracking-normal text-slate-500 dark:text-slate-400 sm:mt-1 sm:text-xs">
          {text}
        </p>
      </div>
    </div>
  );
}