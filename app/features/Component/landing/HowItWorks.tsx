"use client";

import {
  Wallet,
  Network,
  Route,
  PenSquare,
  CircleCheckBig,
} from "lucide-react";

const STEPS = [
  {
    icon: Wallet,
    title: "Connect Wallet",
    description:
      "Connect MetaMask, Rabby, WalletConnect, or your favorite wallet..",
  },
  {
    icon: Network,
    title: "Choose Networks",
    description:
      "Select the source blockchain and destination blockchain you wish to use..",
  },
  {
    icon: Route,
    title: "Best Route",
    description:
      "ESDS Swap finds the best route using the Delora Protocol..",
  },
  {
    icon: PenSquare,
    title: "Confirm Swap",
    description:
      "Securely confirm the transaction via your wallet..",
  },
  {
    icon: CircleCheckBig,
    title: "Receive Assets",
    description:
      "Tokens are received instantly on the destination network within seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] py-16 lg:py-28 transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 dark:bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        
        {/* Header Section */}
        <div className="mx-auto mb-12 lg:mb-20 max-w-3xl text-center">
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
            How It Works
          </span>

          <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Swap In
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              {" "}5 Simple Steps
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            ESDS Swap is designed to allow anyone to perform 
             cross-chain swaps easily in just a few steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-4 lg:grid-cols-5 lg:gap-8">
          {STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="
                  relative
                  group
                  rounded-2xl
                  lg:rounded-3xl
                  border
                  border-slate-200
                  dark:border-white/10
                  bg-white
                  dark:bg-slate-900/70
                  p-5
                  lg:p-8
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-500/60
                  dark:hover:border-blue-500/40
                  shadow-sm
                  dark:shadow-none
                  
                  flex
                  items-start 
                  gap-4 
                  lg:block
                "
              >
                {/* Step Number Badge */}
                <div
                  className="
                    absolute
                    right-4
                    top-4
                    text-3xl
                    font-black
                    text-slate-200
                    dark:text-white/5
                    lg:right-5
                    lg:top-5
                    lg:text-5xl
                    transition-colors
                  "
                >
                  0{index + 1}
                </div>

                {/* Icon Container */}
                <div
                  className="
                    flex-shrink-0
                    inline-flex
                    rounded-xl
                    lg:rounded-2xl
                    bg-blue-50
                    dark:bg-blue-500/10
                    p-3
                    lg:p-4
                    text-blue-600
                    dark:text-blue-400
                    lg:mb-8
                    transition-colors
                  "
                >
                  <Icon className="h-6 w-6 lg:h-8 lg:w-8" />
                </div>

                {/* Text Content */}
                <div className="flex-1 lg:block">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg lg:text-2xl">
                    {step.title}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed lg:mt-4 lg:text-base lg:leading-7">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}