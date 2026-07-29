"use client";

import { Coins } from "lucide-react";

import { useAIPayment } from "../hooks/useAIPayment";

export default function CreditBadge() {
  const {
    credits,
    loading,
  } = useAIPayment();

  return (
    <div
      className="
        inline-flex
        items-center
        gap-2

        rounded-full

        border
        border-emerald-500/30

        bg-emerald-500/10

        px-4
        py-2

        text-sm
        font-medium

        text-emerald-500

        transition
      "
    >
      <Coins size={16} />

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