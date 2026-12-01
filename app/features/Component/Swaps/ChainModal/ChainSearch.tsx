"use client";

import { Orbitron } from "next/font/google";
import { Search } from "lucide-react";

import { Input } from "../ui/input";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface ChainSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function ChainSearch({
  value,
  onChange,
  placeholder = "Search networks",
}: ChainSearchProps) {
  return (
    <div 
      className={`
        ${orbitron.className}
        group            {/* <--- TAMBAHKAN INI: Agar ikon di dalamnya bisa mendeteksi status focus input */}
        relative 
        w-full           {/* <--- TAMBAHKAN INI: Memastikan lebar penuh yang stabil */}
        shrink-0         {/* <--- PENTING: Mencegah kolom search gepeng saat list network di bawahnya penuh */}
      `}
    >
      <Search
        className="
          pointer-events-none
          absolute
          left-4
          top-1/2
          h-5
          w-5
          -translate-y-1/2
          text-slate-400
          transition-colors

          /* Efek Interaktif: Ikon ikut berubah warna saat kolom diklik/diketik */
          group-focus-within:text-blue-500
          dark:group-focus-within:text-blue-400

          dark:text-slate-500
        "
      />

      <Input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="
          h-12
          w-full
          rounded-2xl

          border
          border-slate-200
          bg-slate-50

          pl-11
          pr-4

          text-sm
          font-medium
          text-slate-900

          placeholder:text-slate-400

          shadow-sm
          transition-all
          duration-200

          hover:border-slate-300
          hover:bg-white

          focus:border-blue-500
          focus:bg-white
          focus:ring-4
          focus:ring-blue-500/10

          dark:border-slate-700
          dark:bg-slate-800
          dark:text-white
          dark:placeholder:text-slate-500

          dark:hover:border-slate-600
          dark:hover:bg-slate-800

          dark:focus:border-blue-500
          dark:focus:bg-slate-800
          dark:focus:ring-blue-500/20
        "
      />
    </div>
  );
}