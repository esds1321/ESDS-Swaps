"use client";

import { Orbitron } from "next/font/google";
import { X } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenHeaderProps {
  onClose: () => void;
}

export default function TokenHeader({
  onClose,
}: TokenHeaderProps) {
  return (
    <header
      className={`
        ${orbitron.className}
        flex
        h-16
        shrink-0
        items-center
        justify-between

        border-b
        border-border

        bg-background

        px-5
      `}
    >
      {/* Left */}

      <div className="flex flex-col">
        <h2
          className="
            text-lg
            font-semibold
            tracking-tight
            text-foreground
          "
        >
          Select Token
        </h2>

        <span
          className="
            mt-0.5
            text-xs
            text-muted-foreground
          "
        >
          Search across all supported networks
        </span>
      </div>

      {/* Right */}

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"

        className="
          flex
          h-9
          w-9
          items-center
          justify-center

          rounded-xl

          text-muted-foreground

          transition-all
          duration-200

          hover:bg-muted
          hover:text-foreground

          active:scale-95
        "
      >
        <X size={18} />
      </button>
    </header>
  );
}