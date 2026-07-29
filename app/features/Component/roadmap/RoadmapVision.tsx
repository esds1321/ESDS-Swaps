"use client";

import {
  Rocket,
  Globe,
  Cpu,
  ShieldCheck,
  Users,
  Sparkles,
} from "lucide-react";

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
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        dark:border-white/10
        bg-gradient-to-br
        from-cyan-500/10
        via-blue-500/5
        to-slate-50/50
        dark:to-transparent
        p-10
        transition-colors
        duration-300
      "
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
            bg-cyan-100
            dark:bg-cyan-500/10
            transition-colors
          "
        >
          <Rocket
            size={32}
            className="text-cyan-600 dark:text-cyan-400 transition-colors"
          />
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400 transition-colors">
          Long-Term Vision
        </p>

        <h2 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white transition-colors">
          Building the Future of
          <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
            {" "}
            AI + DeFi
          </span>
        </h2>

        <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400 transition-colors">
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
                dark:border-white/10
                bg-white
                dark:bg-white/[0.03]
                p-6
                shadow-sm
                dark:shadow-none
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-cyan-500/40
                hover:bg-slate-50
                dark:hover:bg-white/[0.05]
                hover:shadow-md
                dark:hover:shadow-none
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
                  bg-cyan-100
                  dark:bg-cyan-500/10
                  transition-colors
                "
              >
                <Icon
                  size={24}
                  className="text-cyan-600 dark:text-cyan-400 transition-colors"
                />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 dark:text-white transition-colors">
                {vision.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400 transition-colors">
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
          border-cyan-500/20
          bg-cyan-50/80
          dark:bg-cyan-500/10
          p-8
          transition-colors
          duration-300
        "
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <Sparkles
              size={28}
              className="mt-1 text-cyan-600 dark:text-cyan-400 shrink-0 transition-colors"
            />

            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors">
                The Journey Has Just Begun
              </h3>

              <p className="mt-3 max-w-3xl leading-7 text-slate-700 dark:text-zinc-300 transition-colors">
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