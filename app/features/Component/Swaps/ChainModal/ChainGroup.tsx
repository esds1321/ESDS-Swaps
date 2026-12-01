"use client";

import { Orbitron } from "next/font/google";
import ChainItem from "./ChainItem";
import type { ChainGroupProps } from "./types";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function ChainGroup({
  title,
  chains,
  selectedChainId,
  onSelect,
  emptyMessage,
}: ChainGroupProps) {
  return (
    <section className={`${orbitron.className} space-y-3`}>
      <div className="flex items-center justify-between">
        <h3
          className="
            text-xs
            font-semibold
            uppercase
            tracking-[0.2em]
            text-muted-foreground
          "
        >
          {title}
        </h3>

        <span
          className="
            rounded-full
            bg-muted
            px-2
            py-0.5
            text-[11px]
            text-muted-foreground
          "
        >
          {chains.length}
        </span>
      </div>

      {chains.length === 0 ? (
        <div
          className="
            flex
            h-28
            items-center
            justify-center
            rounded-xl
            border
            border-dashed
            border-border
            text-sm
            text-muted-foreground
          "
        >
          {emptyMessage}
        </div>
      ) : (
        <div className="space-y-2">
          {chains.map((chain) => (
            <ChainItem
              key={chain.id}
              chain={chain}
              selected={chain.id === selectedChainId}
              onClick={onSelect}
            />
          ))}
        </div>
      )}
    </section>
  );
}