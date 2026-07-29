"use client";

import {
  Activity,
  ArrowLeftRight,
  Globe,
  Wallet,
} from "lucide-react";

const STATS = [
  {
    title: "Total Volume",
    value: "$12.4M",
    icon: Activity,
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-100 dark:bg-cyan-500/10",
  },
  {
    title: "Completed Swaps",
    value: "154K+",
    icon: ArrowLeftRight,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-500/10",
  },
  {
    title: "Supported Chains",
    value: "10+",
    icon: Globe,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-100 dark:bg-violet-500/10",
  },
  {
    title: "Active Wallets",
    value: "58K+",
    icon: Wallet,
    color: "text-emerald-600 dark:text-green-400",
    bg: "bg-emerald-100 dark:bg-green-500/10",
  },
];

export default function Statistics() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] py-16 lg:py-28 transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/20 dark:bg-blue-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        
        {/* Header Section */}
        <div className="mx-auto mb-12 lg:mb-16 max-w-3xl text-center">
          <span
            className="
              inline-block
              rounded-full
              border
              border-blue-500/30
              bg-blue-100
              dark:bg-blue-500/10
              px-4
              py-2
              text-xs
              sm:text-sm
              font-medium
              text-blue-700
              dark:text-blue-400
              transition-colors
            "
          >
            Live Ecosystem
          </span>

          <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            ESDS Swap
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
              {" "}Statistics
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
             Our infrastructure continues to grow alongside transaction volumes,
             active users, and expanding multi-chain support.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-8">
          {STATS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group
                  relative
                  flex
                  flex-col
                  items-center
                  justify-center
                  aspect-square
                  rounded-2xl
                  lg:rounded-3xl
                  border
                  border-slate-200
                  dark:border-white/10
                  bg-white
                  dark:bg-slate-900/70
                  p-4
                  sm:p-6
                  lg:p-8
                  text-center
                  backdrop-blur-xl
                  shadow-sm
                  dark:shadow-none
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-cyan-500/60
                  dark:hover:border-cyan-500/40
                "
              >
                {/* Icon Wrapper Responsif */}
                <div
                  className={`
                    mb-3
                    lg:mb-6
                    inline-flex
                    rounded-xl
                    lg:rounded-2xl
                    p-2.5
                    lg:p-4
                    transition-colors
                    ${item.bg}
                  `}
                >
                  <Icon
                    className={`h-5 w-5 lg:h-8 lg:w-8 ${item.color}`}
                  />
                </div>

                {/* Value / Angka Statistik */}
                <h3 className="text-xl sm:text-2xl lg:text-4xl font-black text-slate-900 dark:text-white transition-colors">
                  {item.value}
                </h3>

                {/* Title / Label */}
                <p className="mt-1 lg:mt-3 text-[11px] sm:text-xs lg:text-base text-slate-600 dark:text-slate-400 font-medium transition-colors">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}