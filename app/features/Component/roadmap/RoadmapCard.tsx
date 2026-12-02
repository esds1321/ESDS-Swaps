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
  const clampedProgress = Math.min(
    100,
    Math.max(0, Number(item.progress) || 0)
  );

  return (
    <article
      className={`
        ${orbitron.className}
        group
        min-w-0
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-300
        active:scale-[0.99]
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
        dark:shadow-none
        sm:rounded-3xl
        sm:p-7
        sm:hover:-translate-y-1
        sm:hover:border-blue-500/40
        sm:hover:shadow-lg
        sm:hover:shadow-blue-500/10
        sm:dark:hover:border-blue-500/40
      `}
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-600 transition-colors dark:text-blue-400 sm:text-sm sm:tracking-[0.25em]">
            {item.quarter} • {item.year}
          </p>

          <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900 transition-colors dark:text-white sm:mt-3 sm:text-2xl">
            {item.title}
          </h2>

          <p className="mt-2 max-w-xl text-xs leading-6 text-slate-600 transition-colors dark:text-slate-400 sm:mt-3 sm:text-base sm:leading-7">
            {item.subtitle}
          </p>
        </div>

        <div
          className={`
            inline-flex
            w-fit
            shrink-0
            items-center
            gap-1.5
            rounded-full
            border
            px-3
            py-1.5
            text-[11px]
            font-semibold
            transition-colors
            sm:gap-2
            sm:px-4
            sm:py-2
            sm:text-xs
            ${config.badge}
          `}
        >
          <StatusIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>{config.label}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-6 sm:mt-8">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-slate-500 transition-colors dark:text-slate-400 sm:text-sm">
            Progress
          </span>
          <span className="text-xs font-semibold text-blue-600 transition-colors dark:text-blue-400 sm:text-sm">
            {clampedProgress}%
          </span>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-slate-200 transition-colors dark:bg-[#131823]"
          role="progressbar"
          aria-valuenow={clampedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${item.title} progress`}
        >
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
              width: `${clampedProgress}%`,
            }}
          />
        </div>
      </div>

      {/* Features */}
      <div className="mt-6 sm:mt-8">
        <h3 className="mb-3.5 text-sm font-semibold text-slate-900 transition-colors dark:text-white sm:mb-5 sm:text-lg">
          Features
        </h3>

        <div className="space-y-3 sm:space-y-4">
          {item.features.map((feature) => (
            <div
              key={feature.title}
              className="
                flex
                items-start
                gap-3
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                p-3
                transition
                duration-300
                dark:border-slate-800/60
                dark:bg-[#131823]
                sm:gap-4
                sm:p-4
                sm:hover:border-blue-500/30
                sm:hover:bg-blue-50/70
                sm:dark:hover:border-blue-500/40
                sm:dark:hover:bg-blue-500/15
              "
            >
              <div className="mt-0.5 shrink-0 transition-colors sm:mt-1">
                {item.status === "completed" ? (
                  <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400 sm:h-[18px] sm:w-[18px]" />
                ) : item.status === "progress" ? (
                  <Clock3 className="h-4 w-4 text-sky-600 dark:text-sky-400 sm:h-[18px] sm:w-[18px]" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-400 dark:text-slate-500 sm:h-[18px] sm:w-[18px]" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-semibold leading-snug text-slate-900 transition-colors dark:text-white sm:text-base">
                  {feature.title}
                </h4>

                <p className="mt-1.5 text-xs leading-5 text-slate-600 transition-colors dark:text-slate-400 sm:mt-2 sm:text-sm sm:leading-6">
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