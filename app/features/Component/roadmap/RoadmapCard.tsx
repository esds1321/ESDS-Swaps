"use client";

import {
  CheckCircle2,
  Circle,
  Clock3,
} from "lucide-react";

import type { RoadmapQuarter } from "./types";

interface RoadmapCardProps {
  item: RoadmapQuarter;
}

// PERBAIKAN: Menambahkan konfigurasi warna untuk light dan dark mode
const statusConfig = {
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    badge:
      "border-emerald-500/30 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    progress:
      "from-emerald-500 to-emerald-400 dark:to-green-400",
  },
  progress: {
    label: "In Progress",
    icon: Clock3,
    badge:
      "border-cyan-500/30 bg-cyan-100 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400",
    progress:
      "from-cyan-500 to-cyan-400 dark:to-sky-400",
  },
  planned: {
    label: "Planned",
    icon: Circle,
    badge:
      "border-slate-300 dark:border-zinc-600 bg-slate-100 dark:bg-zinc-800/60 text-slate-600 dark:text-zinc-300",
    progress:
      "from-slate-400 to-slate-300 dark:from-zinc-500 dark:to-zinc-400",
  },
};

export default function RoadmapCard({
  item,
}: RoadmapCardProps) {
  const config = statusConfig[item.status];
  const StatusIcon = config.icon;

  return (
    <article
      className="
        group
        rounded-3xl
        border
        border-slate-200
        dark:border-white/10
        bg-white
        dark:bg-gradient-to-br
        dark:from-[#0B1220]
        dark:via-[#0A101C]
        dark:to-[#070B14]
        p-7
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-500/40
        dark:hover:border-cyan-500/30
        hover:shadow-[0_8px_30px_rgba(6,182,212,0.1)]
        dark:hover:shadow-[0_20px_60px_rgba(0,255,255,0.08)]
      "
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400 transition-colors">
            {item.quarter} • {item.year}
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white transition-colors">
            {item.title}
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-slate-600 dark:text-slate-400 transition-colors">
            {item.subtitle}
          </p>
        </div>

        <div
          className={`
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            px-4
            py-2
            text-xs
            font-semibold
            transition-colors
            ${config.badge}
          `}
        >
          <StatusIcon size={16} />
          <span>{config.label}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-zinc-400 transition-colors">
            Progress
          </span>
          <span className="text-sm font-semibold text-slate-900 dark:text-white transition-colors">
            {item.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10 transition-colors">
          <div
            className={`
              h-full
              rounded-full
              bg-gradient-to-r
              ${config.progress}
              transition-all
              duration-700
            `}
            style={{
              width: `${item.progress}%`,
            }}
          />
        </div>
      </div>

      {/* Features */}
      <div className="mt-8">
        <h3 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white transition-colors">
          Features
        </h3>

        <div className="space-y-4">
          {item.features.map((feature) => (
            <div
              key={feature.title}
              className="
                flex
                gap-4
                rounded-xl
                border
                border-slate-200
                dark:border-white/5
                bg-slate-50
                dark:bg-white/[0.02]
                p-4
                transition
                duration-300
                hover:border-cyan-500/30
                dark:hover:border-cyan-500/20
                hover:bg-cyan-50
                dark:hover:bg-cyan-500/[0.04]
              "
            >
              <div className="mt-1 transition-colors">
                {item.status === "completed" ? (
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600 dark:text-emerald-400"
                  />
                ) : item.status === "progress" ? (
                  <Clock3
                    size={18}
                    className="text-cyan-600 dark:text-cyan-400"
                  />
                ) : (
                  <Circle
                    size={18}
                    className="text-slate-400 dark:text-zinc-500"
                  />
                )}
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white transition-colors">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400 transition-colors">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}