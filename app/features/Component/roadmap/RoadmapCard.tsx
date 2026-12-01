"use client";

import { Orbitron } from "next/font/google";
import {
  CheckCircle2,
  Circle,
  Clock3,
} from "lucide-react";

import type { RoadmapQuarter } from "./types";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface RoadmapCardProps {
  item: RoadmapQuarter;
}

const statusConfig = {
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    badge:
      "border-blue-600/20 bg-blue-50 text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/15 dark:text-blue-400",
    progress:
      "from-blue-600 to-blue-400 dark:from-blue-500 dark:to-blue-400",
  },
  progress: {
    label: "In Progress",
    icon: Clock3,
    badge:
      "border-sky-600/20 bg-sky-50 text-sky-600 dark:border-sky-400/20 dark:bg-sky-500/15 dark:text-sky-400",
    progress:
      "from-blue-600 via-blue-500 to-sky-400 dark:from-blue-500 dark:via-blue-400 dark:to-sky-300",
  },
  planned: {
    label: "Planned",
    icon: Circle,
    badge:
      "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800/60 dark:bg-[#131823] dark:text-slate-400",
    progress:
      "from-slate-400 to-slate-300 dark:from-slate-600 dark:to-slate-500",
  },
};

export default function RoadmapCard({
  item,
}: RoadmapCardProps) {
  const config = statusConfig[item.status];
  const StatusIcon = config.icon;

  return (
    <article
      className={`
        ${orbitron.className}
        group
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
        dark:bg-[#0b0e14]
        dark:shadow-none
        dark:hover:border-blue-500/40
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-blue-600 transition-colors dark:text-blue-400">
            {item.quarter} • {item.year}
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900 transition-colors dark:text-white">
            {item.title}
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-slate-600 transition-colors dark:text-slate-400">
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
          <span className="text-sm text-slate-500 transition-colors dark:text-slate-400">
            Progress
          </span>
          <span className="text-sm font-semibold text-blue-600 transition-colors dark:text-blue-400">
            {item.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-200 transition-colors dark:bg-[#131823]">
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
        <h3 className="mb-5 text-lg font-semibold text-slate-900 transition-colors dark:text-white">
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
                bg-slate-50
                p-4
                transition
                duration-300
                hover:border-blue-500/30
                hover:bg-blue-50/70
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:hover:border-blue-500/40
                dark:hover:bg-blue-500/15
              "
            >
              <div className="mt-1 transition-colors">
                {item.status === "completed" ? (
                  <CheckCircle2
                    size={18}
                    className="text-blue-600 dark:text-blue-400"
                  />
                ) : item.status === "progress" ? (
                  <Clock3
                    size={18}
                    className="text-sky-600 dark:text-sky-400"
                  />
                ) : (
                  <Circle
                    size={18}
                    className="text-slate-400 dark:text-slate-500"
                  />
                )}
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 transition-colors dark:text-white">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-600 transition-colors dark:text-slate-400">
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