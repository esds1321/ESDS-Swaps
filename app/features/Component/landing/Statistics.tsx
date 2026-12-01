"use client";

import { Orbitron } from "next/font/google";
import {
  Activity,
  ArrowLeftRight,
  Globe,
  Wallet,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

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
    <section
      className={`
        ${orbitron.className}
        relative
        overflow-hidden
        bg-slate-50
        py-16
        transition-colors
        duration-300
        dark:bg-[#050816]
        lg:py-28
      `}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[140px] dark:bg-blue-600/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header Section */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-16">
          <span
            className="
              inline-block
              rounded-full
              border
              border-blue-500/30
              bg-blue-100
              px-4
              py-2
              text-xs
              font-medium
              tracking-wider
              text-blue-700
              transition-colors
              dark:bg-blue-500/10
              dark:text-blue-400
              sm:text-sm
            "
          >
            Live Ecosystem
          </span>

          <h2 className="mt-5 text-2xl font-black tracking-wide text-slate-900 dark:text-white sm:mt-6 sm:text-4xl lg:text-5xl">
            ESDS Swap
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-blue-500">
              {" "}Statistics
            </span>
          </h2>

          <p className="mt-3 text-xs leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-sm lg:text-base lg:leading-8">
            Our infrastructure continues to grow alongside transaction volumes,
            active users, and expanding multi-chain support.
          </p>
        </div>

        {/* Stats Grid: 2 kolom di mobile, 4 kolom di layar besar */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-8 xl:grid-cols-4">
          {STATS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group
                  relative
                  flex
                  min-h-[140px]
                  flex-col
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  p-4
                  text-center
                  shadow-sm
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1.5
                  hover:border-cyan-500/60
                  dark:border-white/10
                  dark:bg-slate-900/70
                  dark:shadow-none
                  dark:hover:border-cyan-500/40
                  sm:min-h-[180px]
                  sm:p-6
                  lg:min-h-[240px]
                  lg:rounded-3xl
                  lg:p-8
                "
              >
                {/* Icon Wrapper Responsif */}
                <div
                  className={`
                    mb-3
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    transition-colors
                    sm:h-12
                    sm:w-12
                    lg:mb-6
                    lg:h-14
                    lg:w-14
                    lg:rounded-2xl
                    ${item.bg}
                  `}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 lg:h-7 lg:w-7 ${item.color}`}
                  />
                </div>

                {/* Value / Angka Statistik */}
                <h3 className="text-xl font-black tracking-wide text-slate-900 transition-colors dark:text-white sm:text-2xl lg:text-3xl">
                  {item.value}
                </h3>

                {/* Title / Label */}
                <p className="mt-1 text-xs font-medium tracking-wide text-slate-600 transition-colors dark:text-slate-400 sm:text-sm lg:mt-3 lg:text-base">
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