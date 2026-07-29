"use client";

import { useState } from "react";
import Image from "next/image";

import { TokenInfo } from "@/app/types/token";
import { ChainInfo } from "@/app/types/chain";

interface Props {
  token: TokenInfo;
  chain: ChainInfo;
  size?: number;
}

export default function TokenLogo({
  token,
  chain,
  size = 36,
}: Props) {
  const [logoError, setLogoError] = useState(false);

  // Ukuran badge chain dihitung otomatis & proporsional berdasarkan `size` koin
  const badgeSize = Math.max(12, Math.round(size * 0.38));

  return (
    <div
      className="relative shrink-0 flex items-center justify-center"
      style={{
        width: size,
        height: size,
      }}
    >
      {/* LOGO TOKEN UTAMA */}
      <div
        className="
          flex
          items-center
          justify-center
          overflow-hidden
          rounded-full
          border
          border-slate-200
          dark:border-slate-800/60
          bg-slate-100
          dark:bg-slate-800
          transition-colors
        "
        style={{
          width: size,
          height: size,
        }}
      >
        {!logoError && token?.logoURI ? (
          <Image
            src={token.logoURI}
            alt={token.symbol || "Token"}
            width={size}
            height={size}
            className="h-full w-full object-cover rounded-full"
            unoptimized
            onError={() => setLogoError(true)}
          />
        ) : (
          <span
            className="font-bold text-slate-600 dark:text-slate-300"
            style={{ fontSize: Math.max(10, Math.round(size * 0.38)) }}
          >
            {token?.symbol ? token.symbol.charAt(0).toUpperCase() : "?"}
          </span>
        )}
      </div>

      {/* BADGE NETWORK / CHAIN */}
      {chain?.logo && (
        <div
          className="
            absolute
            -bottom-0.5
            -right-0.5
            flex
            items-center
            justify-center
            overflow-hidden
            rounded-full
            border
            border-white
            dark:border-[#0b0e14]
            bg-white
            dark:bg-[#0b0e14]
            shadow-sm
            transition-colors
          "
          style={{
            width: badgeSize,
            height: badgeSize,
          }}
        >
          <img
            src={chain.logo}
            alt={chain.name || "Chain"}
            className="h-full w-full object-cover rounded-full select-none pointer-events-none"
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}