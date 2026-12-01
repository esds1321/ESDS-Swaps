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
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[420px]
          w-[420px]
          -translate-x-1/2
          rounded-full
          bg-blue-500/15
          blur-[120px]
          dark:bg-blue-500/20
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
          px-6
          py-24
          text-center
        "
      >
        {/* Badge */}
        <div
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-blue-600/20
            bg-blue-50
            px-5
            py-2
            text-sm
            font-medium
            text-blue-600
            transition-colors
            dark:border-blue-400/20
            dark:bg-blue-500/15
            dark:text-blue-400
          "
        >
          <Rocket size={18} />
          ESDS Swap Development Roadmap
        </div>

        {/* Title */}
        <h1
          className="
            mt-8
            max-w-4xl
            text-5xl
            font-black
            leading-tight
            text-slate-900
            transition-colors
            dark:text-white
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
            mt-8
            max-w-3xl
            text-lg
            leading-8
            text-slate-600
            transition-colors
            dark:text-slate-400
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
            mt-14
            grid
            w-full
            max-w-5xl
            gap-6
            md:grid-cols-3
          "
        >
          <StatCard
            icon={<CalendarDays size={26} />}
            title="2026 Roadmap"
            value="4 Development Phases"
          />

          <StatCard
            icon={<Target size={26} />}
            title="Current Stage"
            value="AI Ecosystem"
          />

          <StatCard
            icon={<ArrowRight size={26} />}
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
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-7
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-500/40
        hover:shadow-lg
        hover:shadow-blue-500/10
        dark:border-slate-800/60
        dark:bg-[#131823]
        dark:shadow-none
        dark:hover:border-blue-500/40
      "
    >
      <div
        className="
          mb-5
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          bg-blue-50
          text-blue-600
          transition-colors
          dark:bg-blue-500/15
          dark:text-blue-400
        "
      >
        {icon}
      </div>

      <p className="text-sm font-medium text-slate-600 transition-colors dark:text-slate-400">
        {title}
      </p>

      <h3 className="mt-2 text-xl font-bold text-slate-900 transition-colors dark:text-white">
        {value}
      </h3>
    </div>
  );
}