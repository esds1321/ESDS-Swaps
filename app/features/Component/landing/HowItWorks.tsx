"use client";

import { Orbitron } from "next/font/google";
import {
  Wallet,
  Network,
  Route,
  PenSquare,
  CircleCheckBig,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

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
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-500/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header Section */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-20">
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
            How It Works
          </span>

          <h2 className="mt-5 text-2xl font-black tracking-wide text-slate-900 transition-colors dark:text-white sm:mt-6 sm:text-4xl lg:text-5xl">
            Swap Stocks & Crypto In
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
              {" "}5 Simple Steps
            </span>
          </h2>

          <p className="mt-3 text-xs leading-relaxed tracking-normal text-slate-600 transition-colors dark:text-slate-400 sm:mt-4 sm:text-sm lg:text-base lg:leading-8">
            ESDS Swap is designed to let anyone swap both stocks and crypto
            across chains smoothly in just a few steps.
          </p>
        </div>

        {/* Steps Grid: 2 kolom di mobile, 5 kolom di desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5 lg:gap-8">
          {STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="
                  group
                  relative
                  flex
                  flex-col
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  p-4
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
                  sm:p-6
                  lg:block
                  lg:rounded-3xl
                  lg:p-8
                "
              >
                {/* Step Number Badge */}
                <div
                  className="
                    absolute
                    right-3
                    top-3
                    text-xl
                    font-black
                    text-slate-200
                    transition-colors
                    dark:text-white/5
                    sm:right-4
                    sm:top-4
                    sm:text-3xl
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
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-50
                    text-blue-600
                    transition-colors
                    dark:bg-blue-500/10
                    dark:text-blue-400
                    sm:h-12
                    sm:w-12
                    lg:mb-8
                    lg:h-14
                    lg:w-14
                    lg:rounded-2xl
                  "
                >
                  <Icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
                </div>

                {/* Text Content */}
                <div className="mt-3 flex-1 lg:mt-0 lg:block">
                  <h3 className="text-sm font-bold leading-snug tracking-wide text-slate-900 transition-colors dark:text-white sm:text-base lg:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-relaxed tracking-normal text-slate-600 transition-colors dark:text-slate-400 sm:mt-2 sm:text-xs lg:mt-4 lg:text-sm lg:leading-7">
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