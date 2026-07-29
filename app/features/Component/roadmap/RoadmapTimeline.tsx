"use client";

import {
  CheckCircle2,
  Clock3,
  Circle,
} from "lucide-react";

import { roadmapData } from "./roadmapData";
import RoadmapCard from "./RoadmapCard";

export default function RoadmapTimeline() {
  return (
    <section className="space-y-14">
      {/* Header */}
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-cyan-400 transition-colors">
          Roadmap
        </p>

        <h2 className="mt-3 text-4xl font-bold text-slate-900 dark:text-white transition-colors">
          Project Timeline
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-400 transition-colors">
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
            from-emerald-500
            via-cyan-500/70
            to-transparent
          "
        />

        <div className="space-y-12">
          {roadmapData.map((item) => {
            const icon =
              item.status === "completed" ? (
                <CheckCircle2
                  size={26}
                  className="text-emerald-600 dark:text-emerald-400 transition-colors"
                />
              ) : item.status === "progress" ? (
                <Clock3
                  size={26}
                  className="text-amber-600 dark:text-amber-400 transition-colors"
                />
              ) : (
                <Circle
                  size={24}
                  className="text-slate-400 dark:text-zinc-500 transition-colors"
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
                    dark:border-white/10
                    bg-white
                    dark:bg-[#070B14]
                    shadow-md
                    dark:shadow-lg
                    transition-colors
                    duration-300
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
      <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 shadow-sm dark:shadow-none transition-colors duration-300">
        <Legend
          color="bg-emerald-500"
          label="Completed"
        />

        <Legend
          color="bg-amber-500"
          label="In Progress"
        />

        <Legend
          color="bg-slate-400 dark:bg-zinc-500"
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

      <span className="text-sm text-slate-600 dark:text-slate-400 transition-colors">
        {label}
      </span>
    </div>
  );
}