"use client";

import Link from "next/link";
import { Orbitron } from "next/font/google";
import { Button } from "@/app/features/Component/Swaps/ui/button";
import { ArrowUpRight } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

export default function Hero() {
  return (
    <section
      className={`
        ${orbitron.className}
        relative
        overflow-hidden
        bg-slate-50
        transition-colors
        duration-300
        dark:bg-[#0b0e14]
      `}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-400/25 blur-[140px] dark:bg-blue-600/20" />
      <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-300/25 blur-[140px] dark:bg-blue-500/15" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sky-300/25 blur-[140px] dark:bg-blue-400/10" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-24 pt-12 lg:pt-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* LOGO: besar, sejajar kiri dengan Stock & Crypto, dan beranimasi saat hover */}
            <div className="mb-1 flex w-full items-center justify-center lg:justify-start">
              <div className="group relative inline-flex cursor-pointer items-center justify-center rounded-3xl p-2 transition-transform duration-300 ease-out hover:-translate-y-1">
                {/* Glow biru halus saat cursor mengarah ke logo */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-2
                    rounded-3xl
                    bg-blue-500/0
                    blur-2xl
                    transition-all
                    duration-500
                    group-hover:scale-110
                    group-hover:bg-blue-500/20
                    dark:group-hover:bg-blue-400/25
                  "
                />

                {/* Garis kilau menyapu saat hover */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-y-2
                    -left-1/3
                    z-10
                    w-1/3
                    -skew-x-12
                    bg-gradient-to-r
                    from-transparent
                    via-white/35
                    to-transparent
                    opacity-0
                    transition-all
                    duration-700
                    ease-out
                    group-hover:left-[125%]
                    group-hover:opacity-100
                  "
                />

                <img
                  src="/logo/EsdsFavicon.png"
                  alt="ESDS"
                  style={{ maxWidth: "none" }}
                  className="
                    relative
                    block
                    h-auto
                    w-[300px]
                    shrink-0
                    object-contain
                    object-center
                    brightness-0
                    transition-all
                    duration-300
                    ease-out
                    group-hover:scale-[1.05]
                    group-hover:-rotate-1
                    group-active:scale-[0.98]
                    dark:brightness-100
                    dark:group-hover:drop-shadow-[0_0_24px_rgba(96,165,250,0.45)]
                    sm:w-[380px]
                    md:w-[440px]
                    lg:w-[520px]
                    lg:object-left
                  "
                />
              </div>
            </div>

            {/* Ukuran teks disesuaikan, ditambahkan mt-4 untuk jarak yang rapi dari logo */}
            <h1 className="mt-4 text-4xl font-black leading-tight tracking-wide text-slate-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Stock & Crypto
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-300">
                Swaps
              </span>
              <br />
              Made Simple
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
              ESDS Swap enables you to swap both stock and crypto assets across
              blockchains quickly and securely, with low fees and optimal
              liquidity.
            </p>

            {/* Tombol dibuat stack di layar sangat kecil, berjajar di layar besar */}
            <div className="mt-10 flex flex-col flex-wrap gap-4 sm:flex-row">
              <Link href="/swap" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="
                    h-12
                    w-full
                    border-0
                    bg-gradient-to-r
                    from-blue-600
                    to-blue-500
                    px-8
                    font-semibold
                    tracking-wider
                    text-white
                    shadow-lg
                    shadow-blue-500/20
                    transition-all
                    duration-300
                    hover:scale-[1.02]
                    hover:from-blue-500
                    hover:to-blue-400
                    hover:text-white
                    hover:shadow-blue-500/35
                    active:scale-[0.98]
                    dark:from-blue-500
                    dark:to-blue-400
                    dark:text-white
                    sm:w-auto
                  "
                >
                  Launch App
                <ArrowUpRight size={17} />
                </Button>
               
              </Link>

              <Link href="#features" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full border-slate-300 bg-transparent px-8 font-semibold tracking-wider text-slate-900 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-800/60 dark:text-white dark:hover:border-blue-500 dark:hover:bg-blue-500 dark:hover:text-white sm:w-auto"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:mt-0">
            <StatCard title="Liquidity" value="$12.4M" />
            <StatCard title="Supported Chains" value="10+" />
            <StatCard title="Asset Markets" value="Stocks & Crypto" />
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
        border
        border-slate-200
        bg-white/80
        p-5
        shadow-sm
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-blue-500/60
        hover:bg-white
        dark:border-slate-800/60
        dark:bg-[#131823]/80
        dark:shadow-none
        dark:hover:border-blue-500/40
        dark:hover:bg-[#131823]
        sm:rounded-3xl
        sm:p-8
      "
    >
      <p className="text-xs tracking-wide text-slate-500 dark:text-slate-400 sm:text-sm">
        {title}
      </p>
      <h2 className="mt-2 text-xl font-bold tracking-wide text-slate-900 dark:text-white sm:mt-4 sm:text-2xl lg:text-3xl">
        {value}
      </h2>
    </div>
  );
}