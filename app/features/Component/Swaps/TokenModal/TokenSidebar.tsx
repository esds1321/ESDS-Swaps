"use client";

import Image from "next/image";
import { Orbitron } from "next/font/google";

import {
  CHAINS,
  getChainLogo,
} from "@/app/configs/chains";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenSidebarProps {
  selectedChainId: number;
  onChainChange: (chainId: number) => void;
}

export default function TokenSidebar({
  selectedChainId,
  onChainChange,
}: TokenSidebarProps) {
  return (
    <aside
      className={`
        ${orbitron.className}
        shrink-0

        /* Layout untuk scroll di desktop */
        md:flex
        md:flex-col
        md:h-full

        border-b
        md:border-b-0
        md:border-r

        border-slate-200
        dark:border-slate-800

        bg-white
        dark:bg-[#0b0e14]

        md:w-[220px]
      `}
    >
      {/* Desktop Header */}

      <div
        className="
          hidden
          md:flex

          items-center
          gap-3

          h-16
          px-5

          border-b
          border-slate-200
          dark:border-slate-800
        "
      >
        {/* LOGO ALL CHAINS */}
        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-2xl
            bg-blue-600
            text-white
            shrink-0
          "
        >
          {/* Option A: Icon Grid 2x2 khas "All Chains" Web3 */}
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="3" width="7" height="7" rx="2" />
            <rect x="14" y="3" width="7" height="7" rx="2" />
            <rect x="3" y="14" width="7" height="7" rx="2" />
            <rect x="14" y="14" width="7" height="7" rx="2" />
          </svg>

          {/* Option B: Jika Anda punya file gambar khusus (misal: /all-chains.png)
          <Image
            src="/all-chains.png"
            alt="All Chains"
            width={44}
            height={44}
            className="rounded-2xl"
          />
          */}
        </div>

        <div>
          <p
            className="
              text-sm
              font-semibold

              text-slate-900
              dark:text-white
            "
          >
            Networks
          </p>

          <p
            className="
              text-xs

              text-slate-500
              dark:text-slate-400
            "
          >
            Select network
          </p>
        </div>
      </div>

      {/* Networks List */}

      <div
        className="
          flex

          /* Scroll area di desktop */
          md:flex-1
          md:min-h-0

          overflow-x-auto
          md:overflow-y-auto
          md:overflow-x-hidden

          px-3
          py-3

          md:block
          md:p-3

          scrollbar-thin
          scrollbar-thumb-slate-300
          dark:scrollbar-thumb-slate-700
          scrollbar-track-transparent
        "
      >
        <div
          className="
            flex
            gap-2

            md:flex-col
            md:gap-1.5
          "
        >
          {CHAINS.map((chain) => {
            const active =
              chain.id === selectedChainId;

            return (
              <button
                key={chain.id}
                type="button"
                onClick={() =>
                  onChainChange(chain.id)
                }
                className={`
                  group
                  transition-all
                  duration-200

                  ${
                    active
                      ? `
                        bg-blue-600
                        text-white
                        shadow-lg
                      `
                      : `
                        bg-transparent
                        hover:bg-slate-100
                        dark:hover:bg-slate-800
                      `
                  }

                  rounded-2xl

                  flex
                  items-center
                  gap-3

                  shrink-0

                  px-3
                  py-2.5

                  md:w-full
                `}
              >
                <Image
                  src={getChainLogo(chain.id)}
                  alt={chain.name}
                  width={34}
                  height={34}
                  unoptimized
                  className="
                    rounded-full
                    shrink-0

                    /* Ukuran kecil di mobile (w-7 h-7), normal di desktop */
                    w-7
                    h-7
                    md:w-[34px]
                    md:h-[34px]
                  "
                />

                <div
                  className="
                    hidden
                    md:block

                    min-w-0
                    flex-1
                    text-left
                  "
                >
                  <p
                    className={`
                      truncate
                      text-sm
                      font-semibold

                      ${
                        active
                          ? "text-white"
                          : "text-slate-900 dark:text-slate-100"
                      }
                    `}
                  >
                    {chain.name}
                  </p>

                  <p
                    className={`
                      mt-0.5
                      text-xs

                      ${
                        active
                          ? "text-blue-100"
                          : "text-slate-500 dark:text-slate-400"
                      }
                    `}
                  >
                    {chain.nativeCurrency.symbol}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}