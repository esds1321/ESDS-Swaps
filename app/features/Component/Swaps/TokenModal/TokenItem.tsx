"use client";

import React, {
  memo,
  useCallback,
  useMemo,
  useState,
  useEffect, // Tambahkan useEffect
} from "react";

import Image from "next/image";
import { Orbitron } from "next/font/google";
import { Star, CheckCircle2 } from "lucide-react";

import { TokenInfo } from "@/app/types/token";
import { CHAINS } from "@/app/configs/chains";

import { usePriceStore } from "@/app/store/price-store";
import { useTokenBalance } from "@/app/features/Component/hooks/useTokenBalance";
import { getTokenPrice } from "@/app/features/Component/services/prices";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenItemProps {
  token: TokenInfo;
  selected?: TokenInfo;
  onSelect: (token: TokenInfo) => void;
  toggleFavorite: (address: string, chainId: number) => void;
  isFavorite: (address: string, chainId: number) => boolean;
}

function TokenItem({
  token,
  selected,
  onSelect,
  toggleFavorite,
  isFavorite,
}: TokenItemProps) {
  const [logoError, setLogoError] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  // 1. Evaluasi props dari parent secara langsung (tanpa useMemo agar lebih akurat)
  const isFavProp = token ? isFavorite(token.address, token.chainId) : false;

  // 2. Buat local state untuk UI yang responsif (Optimistic UI)
  const [localFav, setLocalFav] = useState(isFavProp);

  // 3. Sinkronisasi local state jika ada perubahan dari parent/API
  useEffect(() => {
    setLocalFav(isFavProp);
  }, [isFavProp]);

  const active = useMemo(() => {
    if (!selected || !token) return false;

    return (
      selected.chainId === token.chainId &&
      selected.address.toLowerCase() === token.address.toLowerCase()
    );
  }, [selected, token]);

  const chain = useMemo(() => {
    return CHAINS.find((x) => x.id === token?.chainId);
  }, [token?.chainId]);

  // ==========================================
  // LOGIKA HARGA (TANPA SPAM AUTO-FETCH)
  // ==========================================
  const chainId = token?.chainId;
  const address = token?.address;
  const symbol = token?.symbol;

  const priceKey = chainId && address ? `${chainId}-${address.toLowerCase()}` : "";
  const tokenPriceData = usePriceStore((state) => state.prices[priceKey]);
  const price = tokenPriceData?.price || 0;
  const setPrice = usePriceStore((state) => state.setPrice);

  const handleMouseEnter = useCallback(async () => {
    if (!chainId || !address || price > 0 || isFetching) return;

    setIsFetching(true);
    try {
      const result = await getTokenPrice(chainId as number, address as string);

      if (result !== undefined && result !== null) {
        const finalPriceData =
          typeof result === "number"
            ? {
                chainId: chainId as number,
                address: address as string,
                symbol: symbol || "",
                price: result,
                updatedAt: Date.now(),
              }
            : {
                ...result,
                chainId: result.chainId ?? chainId,
                address: result.address ?? address,
                symbol: result.symbol ?? symbol,
                updatedAt: Date.now(),
              };

        setPrice(finalPriceData);
      }
    } catch (error) {
      // Abaikan error agar console bersih
    } finally {
      setIsFetching(false);
    }
  }, [chainId, address, symbol, price, isFetching, setPrice]);
  // ==========================================

  const { balance } = useTokenBalance(token);

  const usdValue = useMemo(() => {
    return Number(balance || 0) * price;
  }, [balance, price]);

  const handleSelect = useCallback(() => {
    if (token) onSelect(token);
  }, [onSelect, token]);

  // 4. Perbaiki handler tombol bintang
  const handleFavorite = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault(); // Mencegah aksi default
      e.stopPropagation(); // Mencegah event merambat ke div parent (handleSelect)

      if (token) {
        setLocalFav((prev) => !prev); // Ubah warna bintang seketika secara visual
        toggleFavorite(token.address, token.chainId); // Jalankan fungsi dari parent
      }
    },
    [toggleFavorite, token]
  );

  if (!token) return null;

  return (
    <div
      onClick={handleSelect}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleMouseEnter}
      // 5. Rapikan class Tailwind menjadi single-line string
      className={`${orbitron.className} group flex items-center justify-between rounded-xl border px-3 py-2 transition-all duration-200 cursor-pointer ${
        active
          ? "border-blue-500/40 bg-blue-50 dark:bg-blue-500/10"
          : "border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#0b0e14] hover:border-blue-500/30 hover:bg-slate-50 dark:hover:bg-[#131823]"
      }`}
    >
      {/* LEFT */}
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <div className="relative h-9 w-9 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {!logoError && token.logoURI ? (
              <Image
                src={token.logoURI}
                alt={token.symbol}
                width={36}
                height={36}
                loading="lazy"
                sizes="36px"
                unoptimized
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="text-sm font-bold text-slate-500 dark:text-slate-300">
                {token.symbol.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          {chain?.logo && (
            <div className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center overflow-hidden rounded-full border border-white bg-white transition-colors dark:border-[#0b0e14] dark:bg-[#0b0e14]">
              <img
                src={chain.logo}
                alt={chain.name}
                className="pointer-events-none h-full w-full select-none rounded-full object-cover"
                draggable={false}
              />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col justify-center">
          <div className="mb-0.5 flex items-center gap-1.5">
            <p className="truncate text-sm font-medium leading-none text-slate-900 transition-colors dark:text-slate-200">
              {token.symbol}
            </p>
            {active && (
              <CheckCircle2 size={13} className="text-blue-600 dark:text-blue-500" />
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <p className="truncate text-[11px] leading-none text-slate-500 transition-colors dark:text-slate-400">
              {token.name}
            </p>
            {chain && (
              <span className="inline-flex rounded-sm bg-slate-100 px-1 py-[1px] text-[8px] uppercase tracking-wider text-slate-600 transition-colors dark:bg-[#1a2235] dark:text-slate-400">
                {chain.name}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="ml-3 flex items-center gap-2">
        <div className="flex flex-col justify-center space-y-0.5 text-right">
          <p className="min-h-[14px] text-xs font-medium leading-none text-slate-900 transition-colors dark:text-slate-200">
            {isFetching ? (
              <span className="animate-pulse text-slate-400 dark:text-slate-500">
                ...
              </span>
            ) : price > 0 ? (
              `$${price.toLocaleString(undefined, { maximumFractionDigits: 4 })}`
            ) : (
              <span className="text-slate-400 dark:text-slate-600">--</span>
            )}
          </p>

          <p className="text-[11px] leading-none text-slate-600 transition-colors dark:text-slate-400">
            {Number(balance) > 0 ? Number(balance).toFixed(3) : "0.000"}
          </p>

          <p className="text-[10px] leading-none text-slate-400 transition-colors dark:text-slate-500">
            ${usdValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>

        {/* 6. Gunakan localFav pada rendering ikon */}
        <button
          type="button"
          onClick={handleFavorite}
          className="rounded-full p-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Star
            size={15}
            className={
              localFav
                ? "fill-yellow-400 text-yellow-400"
                : "text-slate-300 transition-colors group-hover:text-slate-400 dark:text-slate-600 dark:group-hover:text-slate-400"
            }
          />
        </button>
      </div>
    </div>
  );
}

export default memo(TokenItem);