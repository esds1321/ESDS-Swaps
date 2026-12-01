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
    <section className={`${orbitron.className} space-y-14`}>
      {/* Header */}
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 transition-colors dark:text-blue-400">
          Roadmap
        </p>

        <h2 className="mt-3 text-4xl font-bold text-slate-900 transition-colors dark:text-white">
          Project Timeline
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 transition-colors dark:text-slate-400">
          Every milestone represents an important stage in building
          the ESDS ecosystem. Features are released progressively,
          focusing on security, scalability, decentralized finance,
          artificial intelligence, and community growth.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mx-auto max-w-5xl">
        {/* Vertical Line */}
        <div
          className="
            absolute
            left-6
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
          "
        />

        <div className="space-y-12">
          {roadmapData.map((item) => {
            const icon =
              item.status === "completed" ? (
                <CheckCircle2
                  size={26}
                  className="text-blue-600 transition-colors dark:text-blue-400"
                />
              ) : item.status === "progress" ? (
                <Clock3
                  size={26}
                  className="text-sky-600 transition-colors dark:text-sky-400"
                />
              ) : (
                <Circle
                  size={24}
                  className="text-slate-400 transition-colors dark:text-slate-500"
                />
              );

            return (
              <div
                key={item.id}
                className="
                  relative
                  flex
                  gap-8
                "
              >
                {/* Timeline Dot */}
                <div
                  className="
                    relative
                    z-10
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-slate-200
                    bg-white
                    shadow-md
                    transition-colors
                    duration-300
                    dark:border-slate-800/60
                    dark:bg-[#131823]
                    dark:shadow-lg
                    dark:shadow-black/20
                  "
                >
                  {icon}
                </div>

                {/* Card */}
                <div className="flex-1 pb-4">
                  <RoadmapCard item={item} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-slate-800/60 dark:bg-[#131823] dark:shadow-none">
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
    <div className="flex items-center gap-3">
      <div
        className={`h-3 w-3 rounded-full ${color}`}
      />

      <span className="text-sm text-slate-600 transition-colors dark:text-slate-400">
        {label}
      </span>
    </div>
  );
}