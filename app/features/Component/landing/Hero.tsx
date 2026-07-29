"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/app/features/Component/Swaps/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] transition-colors duration-300">
      {/* Background (Moved slightly up with content) */}
      <div className="absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-400/30 dark:bg-blue-600/20 blur-[140px]" />
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-400/30 dark:bg-violet-600/20 blur-[140px]" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-400/30 dark:bg-cyan-500/10 blur-[140px]" />

      {/* PERBAIKAN: Padding top dikurangi (pt-12 dari pt-24), py dikurangi agar konten naik */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-12 pb-24 lg:pt-16">
        
        {/* Gap diperkecil di mobile, normal di desktop */}
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          
          {/* LEFT */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* LOGO */}
            {/* PERBAIKAN: Menghapus margin bottom dari container logo untuk lifting yang lebih presisi */}
            <div className="mb-0 flex items-center">
              <Image
                src="logo/esdsNews.svg"
                alt="ESDS"
                width={500}
                height={500} // PERBAIKAN: Nilai height ditingkatkan agar logo besar
                className="w-[250px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-auto block" // PERBAIKAN: Responsif width untuk logo besar di semua layar, h-auto untuk aspect ratio
                priority
              />
            </div>

            {/* Ukuran teks disesuaikan, ditambahkan mt-6 untuk jarak yang rapi dari logo setelah lifting */}
            <h1 className="mt-6 text-4xl font-black leading-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Cross-Chain
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 dark:from-blue-400 dark:via-cyan-400 dark:to-violet-500 bg-clip-text text-transparent">
                Liquidity
              </span>
              <br />
              Made Simple
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg sm:leading-8">
               ESDS Swap is a cross-chain DEX aggregator that enables you to swap assets across blockchains quickly and securely, 
               with low fees and optimal liquidity
            </p>

            {/* Tombol dibuat stack (menumpuk) di layar sangat kecil, berjajar di layar besar */}
            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
              <Link href="/swap" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="
                    h-12
                    w-full
                    sm:w-auto
                    px-8
                    border-slate-300
                    dark:border-white/20
                    bg-transparent
                    text-slate-900
                    dark:text-white
                    hover:bg-slate-900
                    hover:text-white
                    dark:hover:bg-white
                    dark:hover:text-slate-900
                    transition-colors
                  "
                >
                  Launch App
                </Button>
              </Link>

              <Link href="#features" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="
                    h-12
                    w-full
                    sm:w-auto
                    px-8
                    border-slate-300
                    dark:border-white/20
                    bg-transparent
                    text-slate-900
                    dark:text-white
                    hover:bg-slate-900
                    hover:text-white
                    dark:hover:bg-white
                    dark:hover:text-slate-900
                    transition-colors
                  "
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          {/* PERBAIKAN: 1 kolom di mobile (HP), 2 kolom mulai dari ukuran layar sm. Jarak mt diperkecil. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-6 lg:mt-0">
            <StatCard title="Liquidity" value="$12.4M" />
            <StatCard title="Supported Chains" value="10+" />
            <StatCard title="Transactions" value="154K+" />
            <StatCard title="Wallet Support" value="Multi Wallet" />
          </div>
        </div>
      </div>
    </section>
  );
}

interface StatCardProps {
  title: string;
  value: string;
}

function StatCard({ title, value }: StatCardProps) {
  return (
    <div
      className="
        rounded-2xl
        sm:rounded-3xl
        border
        border-slate-200
        dark:border-white/10
        bg-white/60
        dark:bg-white/5
        p-5
        sm:p-8
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-blue-500/60
        dark:hover:border-blue-500/40
        hover:bg-white
        dark:hover:bg-white/10
        shadow-sm
        dark:shadow-none
      "
    >
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <h2 className="mt-2 sm:mt-4 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
        {value}
      </h2>
    </div>
  );
}