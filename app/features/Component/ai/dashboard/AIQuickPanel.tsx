"use client";

import { useState } from "react";

import {
  ChevronDown,
  ChevronUp,
  Menu,
} from "lucide-react";

import CreditBadge from "./CreditBadge";
import CreditProgress from "./CreditProgress";
import BuyCreditsButton from "./BuyCreditsButton";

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
    <section className="md:hidden">
      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-sm

          dark:border-slate-800
          dark:bg-[#0B1121]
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

                px-2
                py-1

                text-sm
                font-medium

                text-slate-600
                transition-colors

                hover:bg-slate-100

                dark:text-slate-300
                dark:hover:bg-slate-800
              "
            >
              <Menu size={16} />

              <span></span>
            </button>

            {expanded ? (
              <ChevronUp
                size={18}
                className="text-slate-500"
              />
            ) : (
              <ChevronDown
                size={18}
                className="text-slate-500"
              />
            )}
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

              p-4

              dark:border-slate-800
            "
          >
            <div>
              <h3
                className="
                  text-sm
                  font-semibold

                  text-slate-900
                  dark:text-white
                "
              >
                ESDS AI Credits
              </h3>

              <p
                className="
                  mt-1

                  text-xs
                  leading-5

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