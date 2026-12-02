"use client";

import { Orbitron } from "next/font/google";
import {
  CheckCircle2,
  Clock3,
  Circle,
} from "lucide-react";

import { roadmapData } from "./roadmapData";
import RoadmapCard from "./RoadmapCard";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function RoadmapTimeline() {
  return (
    <section
      className={`${orbitron.className} space-y-10 overflow-x-clip px-1 sm:space-y-14 sm:px-0`}
    >
      {/* Header */}
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 transition-colors dark:text-blue-400 sm:text-sm sm:tracking-[0.3em]">
          Roadmap
        </p>

        <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 transition-colors dark:text-white sm:mt-3 sm:text-4xl">
          Project Timeline
        </h2>

        <p className="mx-auto mt-3 max-w-3xl text-xs leading-6 text-slate-600 transition-colors dark:text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
          Every milestone represents an important stage in building
          the ESDS ecosystem. Features are released progressively,
          focusing on security, scalability, decentralized finance,
          artificial intelligence, and community growth.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mx-auto max-w-5xl">
        {/* Vertical Line — selaras dengan titik tengah dot di mobile (left-4 / 16px) & desktop (left-6 / 24px) */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-4
            top-0
            bottom-0
            w-px
            bg-gradient-to-b
            from-blue-600
            via-blue-400/60
            to-transparent
            dark:from-blue-400
            dark:via-blue-500/40
            dark:to-transparent
            sm:left-6
          "
        />

        <div className="space-y-8 sm:space-y-12">
          {roadmapData.map((item) => {
            const icon =
              item.status === "completed" ? (
                <CheckCircle2
                  className="h-5 w-5 text-blue-600 transition-colors dark:text-blue-400 sm:h-6 sm:w-6"
                />
              ) : item.status === "progress" ? (
                <Clock3
                  className="h-5 w-5 text-sky-600 transition-colors dark:text-sky-400 sm:h-6 sm:w-6"
                />
              ) : (
                <Circle
                  className="h-4 w-4 text-slate-400 transition-colors dark:text-slate-500 sm:h-6 sm:w-6"
                />
              );

            return (
              <div
                key={item.id}
                className="
                  relative
                  flex
                  items-start
                  gap-3.5
                  sm:gap-8
                "
              >
                {/* Timeline Dot — lebar 32px (w-8) di mobile agar pusatnya tepat di left-4 (16px) */}
                <div
                  className="
                    relative
                    z-10
                    mt-1
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                    transition-colors
                    duration-300
                    dark:border-slate-800/60
                    dark:bg-[#131823]
                    dark:shadow-lg
                    dark:shadow-black/20
                    sm:mt-0
                    sm:h-12
                    sm:w-12
                    sm:shadow-md
                  "
                >
                  {icon}
                </div>

                {/* Card */}
                <div className="min-w-0 flex-1 pb-2 sm:pb-4">
                  <RoadmapCard item={item} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition-colors duration-300 dark:border-slate-800/60 dark:bg-[#131823] dark:shadow-none sm:gap-8 sm:p-6">
        <Legend
          color="bg-blue-600 dark:bg-blue-400"
          label="Completed"
        />

        <Legend
          color="bg-sky-500 dark:bg-sky-400"
          label="In Progress"
        />

        <Legend
          color="bg-slate-400 dark:bg-slate-500"
          label="Planned"
        />
      </div>
    </section>
  );
}

interface LegendProps {
  color: string;
  label: string;
}

function Legend({
  color,
  label,
}: LegendProps) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div
        className={`h-2.5 w-2.5 shrink-0 rounded-full sm:h-3 sm:w-3 ${color}`}
      />

      <span className="text-xs text-slate-600 transition-colors dark:text-slate-400 sm:text-sm">
        {label}
      </span>
    </div>
  );
}