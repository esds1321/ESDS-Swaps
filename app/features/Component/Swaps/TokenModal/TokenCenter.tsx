"use client";

import { Orbitron } from "next/font/google";
import type { TokenInfo } from "@/app/types/token";

import TokenSearch from "./TokenSearch";
import TokenImport from "./TokenImport";
import TokenPanel from "./TokenPanel";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenCenterProps {
  search: string;
  onSearch: (value: string) => void;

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

  isAddressSearch: boolean;
  address: `0x${string}` | null;

  importing: boolean;
  importError?: string | null;

  hasTokens: boolean;

  onImport: () => void;
}

export default function TokenCenter({
  search,
  onSearch,

  loading,

  tokens,
  favoriteTokens,
  recentTokens,

  onSelect,

  toggleFavorite,
  isFavorite,

  isAddressSearch,
  address,

  importing,
  importError,

  hasTokens,

  onImport,
}: TokenCenterProps) {
  return (
    <section
      className={`
        ${orbitron.className}
        flex
        min-w-0
        flex-1
        flex-col
        overflow-hidden

        bg-background
      `}
    >
      {/* Search */}

      <div
        className="
          shrink-0

          border-b
          border-border

          px-5
          py-4

          space-y-4
        "
      >
        <TokenSearch
          value={search}
          onChange={onSearch}
        />

        <TokenImport
          isAddressSearch={isAddressSearch}
          address={address}
          hasTokens={hasTokens}
          importing={importing}
          error={importError}
          onImport={onImport}
        />
      </div>

      {/* Token List */}

      <TokenPanel
        loading={loading}
        tokens={tokens}
        favoriteTokens={favoriteTokens}
        recentTokens={recentTokens}
        onSelect={onSelect}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
      />
    </section>
  );
}