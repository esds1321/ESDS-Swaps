"use client";

import { Orbitron } from "next/font/google";
import { Coins } from "lucide-react";

import { useAIPayment } from "../hooks/useAIPayment";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function CreditBadge() {
  const {
    credits,
    loading,
  } = useAIPayment();

  return (
    <div
      className={`
        ${orbitron.className}
        inline-flex
        shrink-0
        items-center
        gap-2
        rounded-full
        border
        border-blue-600/20
        bg-blue-50
        px-4
        py-2
        text-xs
        font-semibold
        tracking-wider
        text-blue-600
        transition-colors
        duration-300
        dark:border-blue-400/20
        dark:bg-blue-500/15
        dark:text-blue-400
      `}
    >
      <Coins size={16} className="shrink-0" />

      {loading ? (
        <span>Loading...</span>
      ) : (
        <span>
          {credits.toLocaleString()} AI Credits
        </span>
      )}
    </div>
  );
}