"use client";

import { Orbitron } from "next/font/google";
import {
  ArrowLeftRight,
  Bot,
  Globe,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

const FEATURES = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Real-time quotes and transactions executed in just a few seconds.",
  },
  {
    icon: ArrowLeftRight,
    title: "Stock & Crypto Swaps",
    description:
      "Swap stock and crypto assets across Ethereum, Base, Polygon, BNB Chain, Arbitrum, and more.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Protocol",
    description: "Using Delora Protocol with secure transaction execution.",
  },
  {
    icon: Bot,
    title: "Smart Routing",
    description:
      "Finding the best swap route across stocks and crypto for optimal pricing.",
  },
  {
    icon: Wallet,
    title: "Multi Wallet",
    description:
      "Supports MetaMask, Rabby, WalletConnect, Coinbase Wallet, and others.",
  },
  {
    icon: Globe,
    title: "Low Fees",
    description: "Routing optimization helps minimize swap costs.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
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
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-600/10" />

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
            Why ESDS Swaps
          </span>

          <h2 className="mt-5 text-2xl font-black tracking-wide text-slate-900 dark:text-white sm:mt-6 sm:text-4xl md:text-5xl">
            Everything You Need
            <br />
            for Stock & Crypto Swaps
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base lg:text-lg">
            ESDS Swaps is built to provide a fast, secure, and efficient swap
            experience for both stocks and crypto using the Delora Protocol.
          </p>
        </div>

        {/* Features Grid: 2 kolom di mobile, 3 kolom di layar besar */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-8 xl:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={feature.title}
                icon={
                  <Icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
                }
                title={feature.title}
                description={feature.description}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div
      className="
        group
        relative
        flex
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-1.5
        hover:border-blue-500/60
        hover:shadow-md
        dark:border-white/10
        dark:bg-slate-900/70
        dark:shadow-none
        dark:hover:border-blue-500/40
        dark:hover:shadow-none
        sm:p-6
        lg:rounded-3xl
        lg:p-8
      "
    >
      {/* Glow Hover Effect */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition
          duration-300
          group-hover:opacity-100
        "
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* Icon Wrapper */}
      <div
        className="
          relative
          mb-3
          flex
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
          sm:mb-4
          sm:h-12
          sm:w-12
          lg:mb-6
          lg:h-14
          lg:w-14
          lg:rounded-2xl
        "
      >
        {icon}
      </div>

      {/* Title */}
      <h3 className="relative text-sm font-bold leading-snug tracking-wide text-slate-900 dark:text-white sm:text-lg lg:text-2xl">
        {title}
      </h3>

      {/* Description */}
      <p className="relative mt-1.5 text-[11px] leading-relaxed tracking-normal text-slate-600 dark:text-slate-400 sm:mt-2 sm:text-sm lg:mt-4 lg:text-base lg:leading-7">
        {description}
      </p>
    </div>
  );
}