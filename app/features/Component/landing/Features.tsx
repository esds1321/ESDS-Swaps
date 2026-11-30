"use client";

import {
  ArrowLeftRight,
  Bot,
  Globe,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";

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
      className="relative overflow-hidden bg-slate-50 py-16 transition-colors duration-300 dark:bg-[#050816] lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-600/10" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header Section */}
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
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
            Why ESDS Swap
          </span>

          <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Everything You Need
            <br />
            for Stock & Crypto Swaps
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base lg:text-lg">
            ESDS Swap is built to provide a fast, secure, and efficient swap
            experience for both stocks and crypto using the Delora Protocol.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={feature.title}
                icon={<Icon className="h-6 w-6 lg:h-8 lg:w-8" />}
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
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-blue-500/60
        hover:shadow-md
        dark:border-white/10
        dark:bg-slate-900/70
        dark:shadow-none
        dark:hover:border-blue-500/40
        dark:hover:shadow-none
        lg:rounded-3xl
        lg:p-8
      "
    >
      {/* Glow Hover Effect - Dark mode only glow effect */}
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
          mb-4
          inline-flex
          rounded-xl
          bg-blue-50
          p-3
          text-blue-600
          transition-colors
          dark:bg-blue-500/10
          dark:text-blue-400
          lg:mb-6
          lg:rounded-2xl
          lg:p-4
        "
      >
        {icon}
      </div>

      {/* Title */}
      <h3 className="relative text-lg font-bold text-slate-900 dark:text-white lg:text-2xl">
        {title}
      </h3>

      {/* Description */}
      <p className="relative mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm lg:mt-4 lg:text-base lg:leading-7">
        {description}
      </p>
    </div>
  );
}