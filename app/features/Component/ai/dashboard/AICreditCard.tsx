"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";

import {
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import CreditBadge from "./CreditBadge";
import CreditProgress from "./CreditProgress";
import BuyCreditsButton from "./BuyCreditsButton";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default function AICreditCard() {
  const [open, setOpen] = useState(false);

  return (
    <section
      className={`
        ${orbitron.className}
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
        dark:shadow-none
      `}
    >
      {/* ---------------------------------------------------------------- */}
      {/* Mobile Header */}
      {/* ---------------------------------------------------------------- */}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="
          flex
          w-full
          items-center
          justify-between
          gap-3
          rounded-2xl
          p-4
          transition-colors
          hover:bg-blue-50/50
          dark:hover:bg-[#131823]
          lg:hidden
        "
      >
        <div className="flex min-w-0 items-center gap-3">
          <CreditBadge />

          <div className="min-w-0 text-left">
            <h2 className="truncate text-xs font-bold tracking-wide text-slate-900 dark:text-white sm:text-sm">
              ESDS AI Credits
            </h2>

            <p className="mt-0.5 truncate text-[10px] font-medium tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
              Tap to view details
            </p>
          </div>
        </div>

        <span
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            border
            border-slate-200
            bg-slate-50
            text-blue-600
            dark:border-slate-800/60
            dark:bg-[#131823]
            dark:text-blue-400
          "
        >
          {open ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )}
        </span>
      </button>

      {/* ---------------------------------------------------------------- */}
      {/* Mobile Content */}
      {/* ---------------------------------------------------------------- */}

      <div
        className={`
          overflow-hidden
          transition-all
          duration-300
          lg:hidden

          ${
            open
              ? "max-h-[300px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="space-y-4 border-t border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800/60 dark:bg-[#131823]/50">
          <CreditProgress />

          <BuyCreditsButton />
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Desktop */}
      {/* ---------------------------------------------------------------- */}

      <div
        className="
          hidden
          lg:flex
          lg:items-center
          lg:justify-between
          lg:gap-6
          lg:p-5
        "
      >
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold tracking-wide text-slate-900 dark:text-white">
                ESDS AI Credits
              </h2>

              <p className="mt-1 text-xs font-medium leading-relaxed tracking-normal text-slate-500 dark:text-slate-400">
                Credits are consumed every time you send a request to ESDS AI.
              </p>
            </div>

            <CreditBadge />
          </div>

          <CreditProgress />
        </div>

        <BuyCreditsButton />
      </div>
    </section>
  );
}