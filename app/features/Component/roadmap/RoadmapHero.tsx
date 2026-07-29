"use client";

import {
  Rocket,
  ArrowRight,
  CalendarDays,
  Target,
} from "lucide-react";

export default function RoadmapHero() {
  return (
    <section
      className="
        relative
        overflow-hidden
        border-b
        border-slate-200
        dark:border-white/10
        bg-slate-50
        dark:bg-gradient-to-b
        dark:from-[#08101D]
        dark:via-[#070B14]
        dark:to-[#050816]
        transition-colors
        duration-300
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          left-1/2
          top-0
          h-[420px]
          w-[420px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/20
          dark:bg-cyan-500/10
          blur-[120px]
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
            border-cyan-500/30
            bg-cyan-100
            dark:bg-cyan-500/10
            px-5
            py-2
            text-sm
            font-medium
            text-cyan-700
            dark:text-cyan-300
            transition-colors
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
            dark:text-white
            md:text-6xl
            transition-colors
          "
        >
          Building the Future of
          <span
            className="
              bg-gradient-to-r
              from-cyan-600
              via-cyan-400
              to-blue-600
              dark:from-emerald-400
              dark:via-cyan-400
              dark:to-blue-500
              bg-clip-text
              text-transparent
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
            dark:text-slate-400
            transition-colors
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
  icon: React.ReactNode;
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
        dark:border-white/10
        bg-white
        dark:bg-white/[0.03]
        p-7
        shadow-sm
        dark:shadow-none
        backdrop-blur
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-500/40
        dark:hover:border-cyan-500/30
        hover:shadow-md
        dark:hover:bg-white/[0.05]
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
          bg-cyan-100
          dark:bg-cyan-500/10
          text-cyan-600
          dark:text-cyan-400
          transition-colors
        "
      >
        {icon}
      </div>

      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 transition-colors">
        {title}
      </p>

      <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white transition-colors">
        {value}
      </h3>
    </div>
  );
}