"use client";

import { Orbitron } from "next/font/google";
import {
  Rocket,
  Globe,
  Cpu,
  ShieldCheck,
  Users,
  Sparkles,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

const visions = [
  {
    icon: Globe,
    title: "Global DeFi Ecosystem",
    description:
      "Build an open financial ecosystem where anyone can securely access decentralized services without geographical limitations.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Finance",
    description:
      "Integrate artificial intelligence into every aspect of decentralized finance, including portfolio analysis, trading assistance, risk management, and market insights.",
  },
  {
    icon: ShieldCheck,
    title: "Security First",
    description:
      "Prioritize security through smart contract audits, continuous monitoring, decentralized architecture, and transparent development practices.",
  },
  {
    icon: Users,
    title: "Community Governance",
    description:
      "Empower the community through decentralized governance, allowing token holders to participate in important protocol decisions.",
  },
];

export default function RoadmapVision() {
  return (
    <section
      className={`
        ${orbitron.className}
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-gradient-to-br
        from-blue-500/10
        via-sky-500/5
        to-white
        p-10
        shadow-sm
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:from-blue-500/10
        dark:via-[#131823]
        dark:to-[#131823]
        dark:shadow-none
      `}
    >
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <div
          className="
            mx-auto
            mb-6
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-blue-50
            transition-colors
            dark:bg-blue-500/15
          "
        >
          <Rocket
            size={32}
            className="text-blue-600 transition-colors dark:text-blue-400"
          />
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 transition-colors dark:text-blue-400">
          Long-Term Vision
        </p>

        <h2 className="mt-4 text-4xl font-bold text-slate-900 transition-colors dark:text-white">
          Building the Future of
          <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-300">
            {" "}
            AI + DeFi
          </span>
        </h2>

        <p className="mt-6 text-base leading-8 text-slate-600 transition-colors dark:text-slate-400">
          ESDS Swap is more than a decentralized exchange.
          Our vision is to build a complete ecosystem that
          combines decentralized finance, artificial intelligence,
          cross-chain infrastructure, and community governance into
          a secure and scalable platform.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {visions.map((vision) => {
          const Icon = vision.icon;

          return (
            <div
              key={vision.title}
              className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-500/40
                hover:shadow-lg
                hover:shadow-blue-500/10
                dark:border-slate-800/60
                dark:bg-[#0b0e14]/70
                dark:shadow-none
                dark:hover:border-blue-500/40
              "
            >
              <div
                className="
                  mb-5
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-50
                  transition-colors
                  dark:bg-blue-500/15
                "
              >
                <Icon
                  size={24}
                  className="text-blue-600 transition-colors dark:text-blue-400"
                />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
                {vision.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600 transition-colors dark:text-slate-400">
                {vision.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom Banner */}
      <div
        className="
          mt-14
          rounded-2xl
          border
          border-blue-600/20
          bg-blue-50/80
          p-8
          transition-colors
          duration-300
          dark:border-blue-400/20
          dark:bg-blue-500/10
        "
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <Sparkles
              size={28}
              className="mt-1 shrink-0 text-blue-600 transition-colors dark:text-blue-400"
            />

            <div>
              <h3 className="text-2xl font-bold text-slate-900 transition-colors dark:text-white">
                The Journey Has Just Begun
              </h3>

              <p className="mt-3 max-w-3xl leading-7 text-slate-700 transition-colors dark:text-slate-300">
                Every roadmap milestone brings ESDS Swap closer to
                becoming a complete decentralized ecosystem where
                users can trade, invest, manage digital assets,
                utilize AI-powered tools, and participate in
                decentralized governance with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}