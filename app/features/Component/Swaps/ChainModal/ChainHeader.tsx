"use client";

import { Orbitron } from "next/font/google";
import { Globe, X } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface ChainHeaderProps {
  onClose: () => void;
}

export default function ChainHeader({
  onClose,
}: ChainHeaderProps) {
  return (
    <header
      className={`
        ${orbitron.className}
        flex
        shrink-0         {/* <--- PENTING: Mencegah header menyusut tertekan list di mobile */}
        items-center
        justify-between
        
        px-4             {/* Penyesuaian padding mobile */}
        py-3.5
        md:px-5          {/* Kembali ke ukuran asli di desktop */}
        md:py-4

        border-b
        border-slate-200
        dark:border-white/10
      `}
    >
      {/* Left */}
      <div className="flex min-w-0 items-center gap-3"> {/* <--- min-w-0 menahan anak elemen agar tidak meluber */}
        <div
          className="
            flex
            shrink-0     {/* Mencegah icon gepeng */}
            h-10
            w-10
            md:h-11
            md:w-11
            items-center
            justify-center
            rounded-2xl

            bg-blue-50
            text-blue-600

            dark:bg-blue-500/10
            dark:text-blue-400
          "
        >
          <Globe className="h-5 w-5" />
        </div>

        <div className="flex flex-col min-w-0 leading-tight">
          <h2
            className="
              truncate   {/* <--- Menambahkan elipsis (...) jika layar HP sangat sempit */}
              text-base
              font-semibold

              text-slate-900
              dark:text-white
            "
          >
            Select Network
          </h2>

          <p
            className="
              mt-0.5
              truncate   {/* <--- Sama seperti di atas */}
              text-xs

              text-slate-500
              dark:text-slate-400
            "
          >
            Choose the blockchain to swap on
          </p>
        </div>
      </div>

      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="
          flex
          shrink-0       {/* Mencegah tombol close gepeng */}
          h-9
          w-9
          md:h-10
          md:w-10
          items-center
          justify-center
          rounded-xl

          text-slate-500

          transition-colors

          hover:bg-slate-100
          hover:text-slate-900

          dark:text-slate-400
          dark:hover:bg-white/10
          dark:hover:text-white
        "
      >
        <X className="h-5 w-5" />
      </button>
    </header>
  );
}