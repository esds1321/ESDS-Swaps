"use client";

import type { ReactNode } from "react";
import { Orbitron } from "next/font/google";

import {
  Rocket,
  ArrowRight,
  CalendarDays,
  Target,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function RoadmapHero() {
  return (
    <section
      className={`
        ${orbitron.className}
        relative
        overflow-hidden
        border-b
        border-slate-200
        bg-slate-50
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
      `}
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[260px]
          w-[260px]
          -translate-x-1/2
          rounded-full
          bg-blue-500/15
          blur-[100px]
          dark:bg-blue-500/20
          sm:h-[420px]
          sm:w-[420px]
          sm:blur-[120px]
        "
      />

      <div
        className="
          relative
          mx-auto
          flex
          max-w-7xl
          flex-col
          items-center
          px-4
          py-14
          text-center
          sm:px-6
          sm:py-24
        "
      >
        {/* Badge */}
        <div
          className="
            inline-flex
            max-w-full
            items-center
            gap-2
            rounded-full
            border
            border-blue-600/20
            bg-blue-50
            px-3.5
            py-1.5
            text-xs
            font-medium
            text-blue-600
            transition-colors
            dark:border-blue-400/20
            dark:bg-blue-500/15
            dark:text-blue-400
            sm:px-5
            sm:py-2
            sm:text-sm
          "
        >
          <Rocket className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
          <span className="truncate">ESDS Swap Development Roadmap</span>
        </div>

        {/* Title */}
        <h1
          className="
            mt-6
            max-w-4xl
            text-3xl
            font-black
            leading-tight
            tracking-tight
            text-slate-900
            transition-colors
            dark:text-white
            sm:mt-8
            sm:text-5xl
            md:text-6xl
          "
        >
          Building the Future of
          <span
            className="
              bg-gradient-to-r
              from-blue-600
              to-blue-400
              bg-clip-text
              text-transparent
              dark:from-blue-400
              dark:to-blue-300
            "
          >
            {" "}
            Decentralized Finance
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            mt-4
            max-w-3xl
            text-xs
            leading-6
            text-slate-600
            transition-colors
            dark:text-slate-400
            sm:mt-8
            sm:text-lg
            sm:leading-8
          "
        >
          Our roadmap outlines the long-term vision for
          ESDS Swap. Every milestone represents our
          commitment to building a secure, scalable,
          AI-powered decentralized ecosystem for users,
          developers, and institutions.
        </p>

        {/* Stats */}
        <div
          className="
            mt-9
            grid
            w-full
            max-w-5xl
            grid-cols-1
            gap-3.5
            sm:mt-14
            sm:gap-6
            md:grid-cols-3
          "
        >
          <StatCard
            icon={
              <CalendarDays className="h-5 w-5 sm:h-[26px] sm:w-[26px]" />
            }
            title="2026 Roadmap"
            value="4 Development Phases"
          />

          <StatCard
            icon={
              <Target className="h-5 w-5 sm:h-[26px] sm:w-[26px]" />
            }
            title="Current Stage"
            value="AI Ecosystem"
          />

          <StatCard
            icon={
              <ArrowRight className="h-5 w-5 sm:h-[26px] sm:w-[26px]" />
            }
            title="Next Goal"
            value="Cross-Chain Expansion"
          />
        </div>
      </div>
    </section>
  );
}

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string;
}

function StatCard({
  icon,
  title,
  value,
}: StatCardProps) {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
        text-left
        shadow-sm
        transition-all
        duration-300
        active:scale-[0.99]
        dark:border-slate-800/60
        dark:bg-[#131823]
        dark:shadow-none
        sm:block
        sm:rounded-3xl
        sm:p-7
        sm:text-left
        sm:hover:-translate-y-1
        sm:hover:border-blue-500/40
        sm:hover:shadow-lg
        sm:hover:shadow-blue-500/10
        sm:dark:hover:border-blue-500/40
      "
    >
      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-blue-50
          text-blue-600
          transition-colors
          dark:bg-blue-500/15
          dark:text-blue-400
          sm:mb-5
          sm:h-14
          sm:w-14
          sm:rounded-2xl
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-600 transition-colors dark:text-slate-400 sm:text-sm">
          {title}
        </p>

        <h3 className="mt-1 text-base font-bold leading-snug text-slate-900 transition-colors dark:text-white sm:mt-2 sm:text-xl">
          {value}
        </h3>
      </div>
    </div>
  );
}