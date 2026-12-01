"use client";

import { useMemo, useState } from "react";
import { Orbitron } from "next/font/google";

import RecentTokens from "./RecentTokens";
import TokenTabs from "./TokenTabs";
import TokenList from "./TokenList";

import type { TokenInfo } from "@/app/types/token";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenPanelProps {
  loading: boolean;

  tokens: TokenInfo[];

  favoriteTokens: TokenInfo[];

  recentTokens: TokenInfo[];

  onSelect: (token: TokenInfo) => void;

  toggleFavorite: (
    address: string,
    chainId: number
  ) => void;

  isFavorite: (
    address: string,
    chainId: number
  ) => boolean;
}

export default function TokenPanel({
  loading,
  tokens,
  favoriteTokens,
  recentTokens,
  onSelect,
  toggleFavorite,
  isFavorite,
}: TokenPanelProps) {
  const [tab, setTab] = useState("all");

  const displayTokens = useMemo(() => {
    switch (tab) {
      case "favorites":
        return favoriteTokens;

      case "recent":
        return recentTokens;

      default:
        return tokens;
    }
  }, [
    tab,
    tokens,
    favoriteTokens,
    recentTokens,
  ]);

  if (loading) {
    return (
      <div
        className={`
          ${orbitron.className}
          flex
          flex-1
          items-center
          justify-center

          text-sm
          text-muted-foreground
        `}
      >
        Loading tokens...
      </div>
    );
  }

  return (
    <div
      className={`
        ${orbitron.className}
        flex
        flex-1
        min-h-0
        flex-col
      `}
    >
      {/* Recent */}

      {recentTokens.length > 0 && (
        <div className="shrink-0 px-5 pt-5">
          <RecentTokens
            tokens={recentTokens}
            onSelect={onSelect}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
        </div>
      )}

      {/* Tabs */}

      <div className="shrink-0 px-5 pt-4 pb-3">
        <TokenTabs
          value={tab}
          onChange={setTab}
          tabs={[
            {
              label: "All",
              value: "all",
              count: tokens.length,
            },
            {
              label: "Favorites",
              value: "favorites",
              count: favoriteTokens.length,
            },
            {
              label: "Recent",
              value: "recent",
              count: recentTokens.length,
            },
          ]}
        />
      </div>

      {/* List */}

      <div
        className="
          flex-1
          min-h-0
          px-5
          pb-5
        "
      >
        <TokenList
          loading={false}
          
          tokens={displayTokens}
          onSelect={onSelect}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      </div>
    </div>
  );
}