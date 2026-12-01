"use client";

import { Orbitron } from "next/font/google";
import { Search, X } from "lucide-react";

import { Input } from "@/app/features/Component/Swaps/ui/input";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenSearchProps {
  value: string;
  onChange: (value: string) => void;

  placeholder?: string;
}

export default function TokenSearch({
  value,
  onChange,
  placeholder = "Search name or paste address",
}: TokenSearchProps) {
  return (
    <div className={`${orbitron.className} relative`}>
      {/* Search Icon */}

      <Search
        size={18}
        className="
          pointer-events-none

          absolute
          left-4
          top-1/2
          -translate-y-1/2

          text-muted-foreground
        "
      />

      {/* Input */}

      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        className="
          h-12

          rounded-2xl

          border-border

          bg-muted/40

          pl-11
          pr-11

          text-sm

          shadow-none

          transition-all
          duration-200

          placeholder:text-muted-foreground

          focus-visible:border-primary/40
          focus-visible:bg-background
          focus-visible:ring-0
        "
      />

      {/* Clear */}

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="
            absolute
            right-3
            top-1/2

            flex
            h-7
            w-7
            -translate-y-1/2

            items-center
            justify-center

            rounded-full

            text-muted-foreground

            transition-all

            hover:bg-muted
            hover:text-foreground
          "
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}