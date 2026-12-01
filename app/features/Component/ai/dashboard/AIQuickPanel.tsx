"use client";

import { useState } from "react";
import { Orbitron } from "next/font/google";

import {
  ChevronDown,
  ChevronUp,
  Menu,
} from "lucide-react";

import CreditBadge from "./CreditBadge";
import CreditProgress from "./CreditProgress";
import BuyCreditsButton from "./BuyCreditsButton";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface AIQuickPanelProps {
  onOpenAgents?: () => void;
}

export default function AIQuickPanel({
  onOpenAgents,
}: AIQuickPanelProps) {
  const [expanded, setExpanded] =
    useState(false);

  function handleOpenAgents(
    event: React.MouseEvent<HTMLButtonElement>,
  ) {
    event.stopPropagation();

    onOpenAgents?.();
  }

  return (
    <section className={`${orbitron.className} md:hidden`}>
      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-sm
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
          dark:shadow-none
        "
      >
        {/* ---------------------------------------------------------------- */}
        {/* Header */}
        {/* ---------------------------------------------------------------- */}

        <div
          onClick={() =>
            setExpanded((value) => !value)
          }
          className="
            flex
            cursor-pointer
            items-center
            justify-between
            px-4
            py-3
            transition-colors
            hover:bg-blue-50/40
            dark:hover:bg-[#131823]/60
          "
        >
          <CreditBadge />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenAgents}
              className="
                flex
                items-center
                gap-2
                rounded-lg
                border
                border-slate-200
                bg-slate-50
                p-1.5
                text-xs
                font-semibold
                tracking-wide
                text-slate-600
                transition-colors
                hover:border-blue-500/40
                hover:bg-blue-50
                hover:text-blue-600
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:text-slate-300
                dark:hover:border-blue-500/40
                dark:hover:bg-blue-500/15
                dark:hover:text-blue-400
              "
              aria-label="Open menu"
            >
              <Menu size={16} />
            </button>

            <span
              className="
                flex
                h-8
                w-8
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
              {expanded ? (
                <ChevronUp size={18} />
              ) : (
                <ChevronDown size={18} />
              )}
            </span>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Expand */}
        {/* ---------------------------------------------------------------- */}

        {expanded && (
          <div
            className="
              space-y-4
              border-t
              border-slate-200
              bg-slate-50/60
              p-4
              dark:border-slate-800/60
              dark:bg-[#131823]/50
            "
          >
            <div>
              <h3
                className="
                  text-xs
                  font-bold
                  tracking-wide
                  text-slate-900
                  dark:text-white
                "
              >
                ESDS AI Credits
              </h3>

              <p
                className="
                  mt-1
                  text-[11px]
                  font-medium
                  leading-5
                  tracking-normal
                  text-slate-500
                  dark:text-slate-400
                "
              >
                Credits are consumed every time
                you send a request to ESDS AI.
              </p>
            </div>

            <CreditProgress />

            <div className="pt-1">
              <BuyCreditsButton />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}