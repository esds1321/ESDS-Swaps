"use client";

import {
  ArrowLeftRight,
  Bot,
  Globe,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";

// REFACTOR: Menggunakan array untuk pengelolaan data yang lebih bersih dan konsisten
const FEATURES = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Real-time quotes and transactions executed in just a few seconds..",
  },
  {
    icon: ArrowLeftRight,
    title: "Cross-Chain Swap",
    description:
      "Swap assets between Ethereum, Base, Polygon, BNB Chain, Arbitrum and other networks.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Protocol",
    description: "Using Delora Protocol with secure transaction execution..",
  },
  {
    icon: Bot,
    title: "Smart Routing",
    description:
      "Finding the best swap route to obtain the most optimal price..",
  },
  {
    icon: Wallet,
    title: "Multi Wallet",
    description:
      "Supports MetaMask, Rabby, WalletConnect, Coinbase Wallet, and others..",
  },
  {
    icon: Globe,
    title: "Low Fees",
    description: "Routing optimization helps minimize swap costs..",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] py-16 lg:py-28 transition-colors duration-300"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 dark:bg-blue-600/10 blur-[120px]" />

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
            Why ESDS Swap
          </span>

          <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Everything You Need
            <br />
            for Cross-Chain Swaps
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            ESDS Swap is built to provide a fast, secure, and efficient
            cross-blockchain swap experience using the Delora Protocol.
          </p>
        </div>

        {/* Features Grid */}
        {/* PERBAIKAN: Mengurangi gap di mobile (gap-4) agar lebih rapat */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 lg:gap-8">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={feature.title}
                icon={<Icon className="h-6 w-6 lg:h-8 lg:w-8" />} // PERBAIKAN: Ukuran ikon responsif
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
        hover:-translate-y-2
        hover:border-blue-500/60
        dark:hover:border-blue-500/40
        shadow-sm
        dark:shadow-none
        hover:shadow-md
        dark:hover:shadow-none
      "
    >
      {/* Glow Hover Effect - Dark mode only glow effect */}
      <div
        className="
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
      {/* PERBAIKAN: Mengurangi padding (p-3) dan margin bawah (mb-4) di mobile */}
      <div
        className="
          relative
          mb-4
          lg:mb-6
          inline-flex
          rounded-xl
          lg:rounded-2xl
          bg-blue-50
          dark:bg-blue-500/10
          p-3
          lg:p-4
          text-blue-600
          dark:text-blue-400
          transition-colors
        "
      >
        {icon}
      </div>

      {/* Title */}
      {/* PERBAIKAN: Menyesuaikan ukuran font judul di mobile (text-lg) */}
      <h3 className="relative text-lg font-bold text-slate-900 dark:text-white lg:text-2xl">
        {title}
      </h3>

      {/* Description */}
      {/* PERBAIKAN: Menyesuaikan ukuran font deskripsi (text-xs sm:text-sm) dan margin atas (mt-2) */}
      <p className="relative mt-2 text-xs sm:text-sm lg:text-base leading-relaxed lg:mt-4 lg:leading-7 text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}