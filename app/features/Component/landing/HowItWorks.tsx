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
      "Connect MetaMask, Rabby, WalletConnect, or your favorite wallet.",
  },
  {
    icon: Network,
    title: "Select Asset & Chain",
    description:
      "Choose your source and destination networks along with the stock or crypto asset to swap.",
  },
  {
    icon: Route,
    title: "Best Route",
    description:
      "ESDS Swap finds the optimal execution route across stocks and crypto using the Delora Protocol.",
  },
  {
    icon: PenSquare,
    title: "Confirm Swap",
    description:
      "Securely review and confirm the transaction directly in your wallet.",
  },
  {
    icon: CircleCheckBig,
    title: "Receive Assets",
    description:
      "Your swapped stock or crypto assets arrive on the destination network within seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 transition-colors duration-300 dark:bg-[#050816] lg:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-500/10" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header Section */}
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-20">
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
              text-blue-700
              transition-colors
              dark:bg-blue-500/10
              dark:text-blue-400
              sm:text-sm
            "
          >
            How It Works
          </span>

          <h2 className="mt-6 text-3xl font-black text-slate-900 transition-colors dark:text-white sm:text-4xl lg:text-5xl">
            Swap Stocks & Crypto In
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
              {" "}5 Simple Steps
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 transition-colors dark:text-slate-400 sm:text-base lg:text-lg">
            ESDS Swap is designed to let anyone swap both stocks and crypto
            across chains smoothly in just a few steps.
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
                  group
                  relative
                  flex
                  items-start
                  gap-4
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  p-5
                  shadow-sm
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-500/60
                  dark:border-white/10
                  dark:bg-slate-900/70
                  dark:shadow-none
                  dark:hover:border-blue-500/40
                  lg:block
                  lg:rounded-3xl
                  lg:p-8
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
                    transition-colors
                    dark:text-white/5
                    lg:right-5
                    lg:top-5
                    lg:text-5xl
                  "
                >
                  0{index + 1}
                </div>

                {/* Icon Container */}
                <div
                  className="
                    inline-flex
                    flex-shrink-0
                    rounded-xl
                    bg-blue-50
                    p-3
                    text-blue-600
                    transition-colors
                    dark:bg-blue-500/10
                    dark:text-blue-400
                    lg:mb-8
                    lg:rounded-2xl
                    lg:p-4
                  "
                >
                  <Icon className="h-6 w-6 lg:h-8 lg:w-8" />
                </div>

                {/* Text Content */}
                <div className="flex-1 lg:block">
                  <h3 className="text-base font-bold text-slate-900 transition-colors dark:text-white sm:text-lg lg:text-2xl">
                    {step.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-slate-600 transition-colors dark:text-slate-400 sm:text-sm lg:mt-4 lg:text-base lg:leading-7">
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