"use client";

import Image from "next/image";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
});

const CHAINS = [
  {
    name: "Base",
    logo: "/chains/base.svg",
  },
  {
    name: "Ethereum",
    logo: "/chains/ethereum.svg",
  },
  {
    name: "BNB Chain",
    logo: "/chains/bnb.svg",
  },
  {
    name: "Polygon",
    logo: "/chains/polygon.svg",
  },
  {
    name: "Arbitrum",
    logo: "/chains/arbitrum.svg",
  },
  {
    name: "Hyperliquid",
    logo: "/chains/Hyperliquid.svg",
  },
  {
    name: "Ink",
    logo: "/chains/ink.svg",
  },
  {
    name: "Robinhood",
    logo: "/chains/robinhood.svg",
  },
  {
    name: "Soenium",
    logo: "/chains/SoeniumPurple.svg",
  },
  {
    name: "Unichain",
    logo: "/chains/Unichain.svg",
  },
  {
    name: "WorldChain",
    logo: "/chains/WorldChain.svg",
  },
  {
    name: "BeraChain",
    logo: "/chains/Berachain.png",
  },
  {
    name: "Avalance",
    logo: "/chains/Avalance.png",
  },
];

export default function SupportedChains() {
  return (
    <section
      className={`
        ${orbitron.className}
        relative
        overflow-hidden
        bg-slate-50
        py-20
        transition-colors
        duration-300
        dark:bg-[#050816]
        lg:py-28
      `}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px] dark:bg-violet-500/10" />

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
              tracking-wider
              text-blue-700
              transition-colors
              dark:bg-blue-500/10
              dark:text-blue-400
              sm:text-sm
            "
          >
            Supported Networks
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-wide text-slate-900 transition-colors dark:text-white sm:text-4xl md:text-5xl">
            Trade Across
            <br />
            Multiple Blockchains
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed tracking-normal text-slate-600 transition-colors dark:text-slate-400 sm:mt-6 sm:text-sm lg:text-base lg:leading-8">
            ESDS Swap supports various popular blockchain networks to provide a
            fast and secure cross-chain experience.
          </p>
        </div>
      </div>

      {/* Moving Right Marquee */}
      <div className="group relative mx-auto max-w-7xl overflow-hidden px-4 sm:px-6">
        {/* Left & Right Edge Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent dark:from-[#050816] sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#050816] sm:w-20" />

        <div className="flex w-max animate-[scrollRight_32s_linear_infinite] items-stretch py-4 will-change-transform group-hover:[animation-play-state:paused]">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6 lg:gap-8 lg:pr-8"
            >
              {CHAINS.map((chain) => (
                <div
                  key={`${loopIndex}-${chain.name}`}
                  className="
                    flex
                    h-40
                    w-40
                    shrink-0
                    flex-col
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-5
                    text-center
                    shadow-sm
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-1.5
                    hover:border-blue-500/60
                    dark:border-white/10
                    dark:bg-slate-900/70
                    dark:shadow-none
                    dark:hover:border-blue-500/40
                    sm:h-44
                    sm:w-44
                    lg:h-52
                    lg:w-52
                    lg:rounded-3xl
                    lg:p-7
                  "
                >
                  <div className="flex items-center justify-center">
                    <Image
                      src={chain.logo}
                      alt={chain.name}
                      width={60}
                      height={60}
                      unoptimized
                      className="
                        h-12
                        w-12
                        object-contain
                        transition
                        duration-300
                        hover:scale-110
                        sm:h-14
                        sm:w-14
                        lg:h-[68px]
                        lg:w-[68px]
                      "
                    />
                  </div>

                  <h3 className="mt-4 text-xs font-bold tracking-wide text-slate-900 transition-colors dark:text-white sm:text-sm lg:text-base">
                    {chain.name}
                  </h3>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}