"use client";

import { Orbitron } from "next/font/google";
import ConsentWizard from "../ConsentWizard";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  open: boolean;
  onAccept: () => void;
}

export default function ConsentModal({
  open,
  onAccept,
}: Props) {
  if (!open) return null;

  return (
    <div
      className={`
        ${orbitron.className}
        fixed
        inset-0
        z-[99999]
        flex
        items-center
        justify-center
        bg-slate-900/60
        p-6
        backdrop-blur-xl
        transition-colors
        duration-300
        dark:bg-[#050811]/80
      `}
    >
      <div
        className="
          flex
          h-[90vh]
          w-full
          max-w-5xl
          flex-col
          overflow-hidden
          rounded-3xl
          border
          border-slate-200
          bg-white
          shadow-2xl
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
          dark:shadow-[0_30px_80px_rgba(0,0,0,0.75)]
        "
      >
        {/* Header */}
        <header
          className="
            shrink-0
            border-b
            border-slate-200
            bg-slate-50/80
            px-8
            py-5
            transition-colors
            duration-300
            dark:border-slate-800/60
            dark:bg-[#131823]/60
          "
        >
          <p
            className="
              text-xs
              font-semibold
              uppercase
              tracking-[0.28em]
              text-blue-600
              transition-colors
              dark:text-blue-400
            "
          >
            Legal Documents
          </p>

          <p className="mt-1 text-sm text-slate-600 transition-colors dark:text-slate-400">
            Please review the required documents before continuing.
          </p>
        </header>

        {/* Content */}
        <main
          className="
            flex
            flex-1
            min-h-0
            flex-col
            px-8
            py-6
          "
        >
          <ConsentWizard
            onAccept={onAccept}
          />
        </main>
      </div>
    </div>
  );
}