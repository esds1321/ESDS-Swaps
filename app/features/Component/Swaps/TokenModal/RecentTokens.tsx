"use client";

import { useRef, useState, useEffect } from "react";
import { Orbitron } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";

import TokenItem from "./TokenItem";
import type { TokenInfo } from "@/app/types/token";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface RecentTokensProps {
  tokens: TokenInfo[];
  onSelect: (token: TokenInfo) => void;
  toggleFavorite: (address: string, chainId: number) => void;
  isFavorite: (address: string, chainId: number) => boolean;
}

export default function RecentTokens({
  tokens,
  onSelect,
  toggleFavorite,
  isFavorite,
}: RecentTokensProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // State untuk mengontrol visibilitas tombol panah
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Fungsi untuk mengecek posisi scroll saat ini
  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  // Jalankan pengecekan saat komponen dimuat atau jumlah token berubah
  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [tokens]);

  // Fungsi untuk menggeser container secara manual
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      // Geser sejauh 300px (mendekati lebar satu card)
      const scrollAmount = direction === "left" ? -300 : 300; 
      
      container.scrollBy({ 
        left: scrollAmount, 
        behavior: "smooth" 
      });
    }
  };

  if (!tokens.length) return null;

  return (
    <section className={`${orbitron.className} space-y-3`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
            Recent
          </h3>
        </div>

        <span className="inline-flex min-w-6 h-6 items-center justify-center rounded-full bg-slate-100 px-2 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {tokens.length}
        </span>
      </div>

      {/* Recent List Container */}
      <div className="relative group">
        
        {/* Tombol Panah Kiri (Hanya tampil di Desktop: md:flex) */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-1 top-1/2 z-10 -translate-y-1/2 hidden md:flex items-center justify-center h-8 w-8 rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-3 overflow-x-auto overflow-y-hidden pb-2 snap-x snap-mandatory scrollbar-none"
        >
          {tokens.map((token) => (
            <div
              key={`${token.chainId}-${token.address}`}
              className="snap-start shrink-0 w-[260px] sm:w-[290px] lg:w-[320px]"
            >
              <TokenItem
                token={token}
                onSelect={onSelect}
                toggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />
            </div>
          ))}
        </div>

        {/* Tombol Panah Kanan (Hanya tampil di Desktop: md:flex) */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-1 top-1/2 z-10 -translate-y-1/2 hidden md:flex items-center justify-center h-8 w-8 rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        )}
        
      </div>
    </section>
  );
}