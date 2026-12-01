"use client";

import { memo } from "react";
import { Orbitron } from "next/font/google";
import { Star } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenFavoriteProps {
  active: boolean;
  onToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function TokenFavorite({ active, onToggle }: TokenFavoriteProps) {
  // 1. Buat handler khusus untuk mencegah event bubbling
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation(); // Mencegah baris (row) token ikut terklik
    onToggle(e);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      // 2. Tambahkan class "group" di sini agar "group-hover" pada ikon Star berfungsi
      className={`
        ${orbitron.className}
        group 
        flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200
        hover:bg-slate-100 dark:hover:bg-[#171c26] active:scale-95
      `}
    >
      <Star
        size={16}
        strokeWidth={2}
        // 3. Rapikan penulisan class agar Tailwind membacanya dengan lebih baik
        className={
          active
            ? "fill-amber-400 text-amber-400 transition-colors"
            : "text-slate-400 dark:text-slate-600 transition-colors group-hover:text-slate-500 dark:group-hover:text-slate-400"
        }
      />
    </button>
  );
}

export default memo(TokenFavorite);