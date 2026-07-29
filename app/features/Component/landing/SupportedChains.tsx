"use client";

import Image from "next/image";

const CHAINS = [
  {
    name: "Ethereum",
    logo: "/chains/ethereum.svg",
  },
  {
    name: "Base",
    logo: "/chains/base.svg",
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
];

export default function SupportedChains() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#050816] py-20 lg:py-28 transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-500/20 dark:bg-violet-500/10 blur-[120px]" />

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
            Supported Networks
          </span>

          <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl md:text-5xl transition-colors">
            Trade Across
            <br />
            Multiple Blockchains
          </h2>

          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed sm:leading-8 text-slate-600 dark:text-slate-400 transition-colors">
             ESDS Swap supports various popular blockchain networks to
             provide a fast and secure cross-chain experience.
          </p>
        </div>

        {/* Chain Cards Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {CHAINS.map((chain) => (
            <div
              key={chain.name}
              className="
                group
                flex
                flex-col
                items-center
                justify-center
                rounded-2xl
                lg:rounded-3xl
                border
                border-slate-200
                dark:border-white/10
                bg-white
                dark:bg-slate-900/70
                p-5
                lg:p-8
                text-center
                backdrop-blur-xl
                shadow-sm
                dark:shadow-none
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-blue-500/60
                dark:hover:border-blue-500/40
                aspect-square
              "
            >
              <div className="flex items-center justify-center">
                <Image
                  src={chain.logo}
                  alt={chain.name}
                  width={60}
                  height={60}
                  className="
                    h-12
                    w-12
                    sm:h-14
                    sm:w-14
                    lg:h-[70px]
                    lg:w-[70px]
                    object-contain
                    transition
                    duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white sm:text-base lg:text-xl transition-colors">
                {chain.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}