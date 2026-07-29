"use client";

import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

import TokenItem from "./TokenItem";
import type { TokenInfo } from "@/app/types/token";

interface TokenListProps {
  loading: boolean;
  tokens: TokenInfo[];
  selected?: TokenInfo;
  onSelect: (token: TokenInfo) => void;
  toggleFavorite: (address: string, chainId: number) => void;
  isFavorite: (address: string, chainId: number) => boolean;
}

export default function TokenList({
  loading,
  tokens,
  selected,
  onSelect,
  toggleFavorite,
  isFavorite,
}: TokenListProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: tokens.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 72,
    overscan: 10,
  });

  // State: Loading
  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-400">
        Loading tokens...
      </div>
    );
  }

  // State: Empty / Not Found
  if (tokens.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
          No tokens found
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Try another token name or contract.
        </p>
      </div>
    );
  }

  // State: List Rendered
  return (
    <div
      ref={parentRef}
      className="
        h-full overflow-y-auto
        scrollbar-thin scrollbar-track-transparent 
        scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700
      "
    >
      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          width: "100%",
          position: "relative",
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const token = tokens[virtualRow.index];

          return (
            <div
              key={`${token.chainId}-${token.address}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <div className="pb-2">
                <TokenItem
                  token={token}
                  selected={selected}
                  onSelect={onSelect}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}