"use client";

import Link from "next/link";
import { Orbitron } from "next/font/google";
import {
  Bot,
  BrainCircuit,
  Route,
  Gauge,
  Wallet,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/app/features/Component/Swaps/ui/button";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

const FEATURES = [
  {
    icon: BrainCircuit,
    title: "AI Route Optimizer",
    description:
      "AI mencari jalur swap terbaik di seluruh liquidity source.",
  },
  {
    icon: Route,
    title: "Smart Cross Chain",
    description:
      "Memilih bridge tercepat dengan biaya paling rendah.",
  },
  {
    icon: Gauge,
    title: "Gas Optimization",
    description:
      "Prediksi gas fee sebelum transaksi dilakukan.",
  },
  {
    icon: Wallet,
    title: "Portfolio Assistant",
    description:
      "Membantu mengelola aset lintas blockchain.",
  },
];

export default function AIAgency() {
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
        lg:py-32
      `}
    >
      {/* Background Glow Selaras (Blue/Sky) */}
      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[160px] dark:bg-blue-600/10" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-500/20 blur-[160px] dark:bg-blue-500/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          {/* LEFT (Content Info) */}
          <div>
            <span className="inline-block rounded-full border border-blue-500/30 bg-blue-100 px-4 py-1.5 text-xs font-medium tracking-wider text-blue-700 transition-colors dark:bg-blue-500/10 dark:text-blue-400 sm:text-sm">
              AI Powered
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-wide text-slate-900 transition-colors dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Your Personal
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
                AI Trading Agent
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed tracking-normal text-slate-600 transition-colors dark:text-slate-400 sm:text-base lg:mt-8 lg:text-lg lg:leading-8">
              ESDS AI Agency helps analyze wallets, tokens, and smart contracts,
              and assists with your desired trading strategies.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 lg:mt-10">
              <Link href="/ai" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="
                    group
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
                  Launch AI
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* RIGHT (Interactive AI Agent Card) */}
          <div className="relative">
            {/* Glow Bulat Belakang Card */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-500/10" />

            {/* Container Kaca/Card Kanan */}
            <div className="relative rounded-3xl border border-blue-500/20 bg-white/80 p-4 shadow-xl backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-slate-900/70 dark:shadow-none sm:p-8 lg:rounded-[40px] lg:p-10">
              {/* Bot Icon Wrapper */}
              <div className="mb-6 flex justify-center lg:mb-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-md transition-transform duration-300 hover:scale-105 sm:h-20 sm:w-20 lg:h-28 lg:w-28">
                  <Bot className="h-8 w-8 shrink-0 text-white sm:h-10 sm:w-10 lg:h-14 lg:w-14" />
                </div>
              </div>

              {/* Grid Fitur AI */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
                {FEATURES.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex flex-col rounded-xl border border-slate-200 bg-slate-100/80 p-3.5 transition-colors hover:border-blue-500/40 dark:border-white/10 dark:bg-white/5 sm:p-4 lg:rounded-2xl lg:p-5"
                    >
                      {/* Icon Box */}
                      <div className="mb-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 transition-colors dark:bg-blue-500/10 sm:h-11 sm:w-11 lg:mb-3 lg:h-12 lg:w-12 lg:rounded-xl">
                        <Icon className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                      </div>

                      <h3 className="text-xs font-semibold leading-snug tracking-wide text-slate-900 dark:text-white sm:text-sm lg:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:text-xs lg:text-sm">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Sparkles Live Status Banner */}
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3.5 transition-colors dark:border-blue-500/20 dark:bg-blue-500/10 sm:mt-6 sm:p-4 lg:rounded-2xl lg:p-5">
                <Sparkles className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <p className="text-xs font-medium leading-relaxed tracking-normal text-blue-900 dark:font-normal dark:text-blue-300 sm:text-sm">
                  AI continuously analyzes liquidity, slippage, gas prices, and
                  bridge performance in real time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}