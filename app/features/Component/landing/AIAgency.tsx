"use client";

import Link from "next/link";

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
    // PERBAIKAN: Background disesuaikan untuk Light Mode (slate-50) & Dark Mode (#050816)
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] py-16 lg:py-32 transition-colors duration-300">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 dark:bg-cyan-500/10 blur-[160px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-violet-500/20 dark:bg-violet-500/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        
        {/* PERBAIKAN: Mengurangi gap-20 menjadi gap-12 di mobile */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          
          {/* LEFT (Content Info) */}
          <div>
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-100 dark:bg-cyan-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-cyan-800 dark:text-cyan-400 transition-colors">
              AI Powered
            </span>

            {/* PERBAIKAN: Menyesuaikan warna judul & gradien untuk Light/Dark mode */}
            <h2 className="mt-6 text-3xl font-black leading-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Your Personal
              <br />
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-400 dark:via-blue-400 dark:to-violet-500 bg-clip-text text-transparent">
                AI Trading Agent
              </span>
            </h2>

            <p className="mt-4 lg:mt-8 text-sm sm:text-base lg:text-lg leading-relaxed lg:leading-8 text-slate-600 dark:text-slate-400">
               ESDS AI Agency helps analyze wallets, tokens, 
               and smart contracts, and assists with your desired trading strategies.
            </p>

            <div className="mt-6 lg:mt-10 flex flex-wrap gap-4">
              <Link href="/ai">
                <Button size="lg" className="w-full sm:w-auto">
                  Launch AI
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* RIGHT (Interactive AI Agent Card) */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-500/20 dark:bg-cyan-500/10 blur-[120px]" />

            {/* Container Kaca/Card Kanan */}
            <div className="relative rounded-3xl lg:rounded-[40px] border border-cyan-500/30 dark:border-cyan-500/20 bg-white/80 dark:bg-slate-900/70 p-5 sm:p-8 lg:p-10 backdrop-blur-xl shadow-xl dark:shadow-none transition-colors">
              
              {/* Bot Icon */}
              <div className="mb-6 lg:mb-10 flex justify-center">
                <div className="flex h-20 w-20 lg:h-28 lg:w-28 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-md">
                  <Bot className="h-10 w-10 lg:h-14 lg:w-14 text-white" />
                </div>
              </div>

              {/* List Fitur AI */}
              <div className="space-y-3 lg:space-y-5">
                {FEATURES.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex gap-3 sm:gap-5 rounded-xl lg:rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 p-4 lg:p-5 transition-colors"
                    >
                      {/* Icon wrapper responsif */}
                      <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-lg lg:rounded-xl bg-cyan-100 dark:bg-cyan-500/10 transition-colors">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-700 dark:text-cyan-400" />
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sparkles Live Status */}
              <div className="mt-6 lg:mt-8 flex items-center gap-3 rounded-xl lg:rounded-2xl border border-cyan-300 dark:border-cyan-500/20 bg-cyan-50 dark:bg-cyan-500/10 p-4 lg:p-5 transition-colors">
                <Sparkles className="h-5 w-5 flex-shrink-0 text-cyan-600 dark:text-cyan-400" />
                <p className="text-xs sm:text-sm text-cyan-900 dark:text-cyan-300 leading-relaxed font-medium dark:font-normal">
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