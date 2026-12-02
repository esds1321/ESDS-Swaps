"use client";

import { Orbitron } from "next/font/google";
import {
  CheckCircle2,
  Clock3,
  Rocket,
  TrendingUp,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function RoadmapProgress() {
  const progress = 42;

  const stats = [
    {
      title: "Completed",
      value: "5",
      icon: CheckCircle2,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-500/15",
    },
    {
      title: "In Progress",
      value: "2",
      icon: Clock3,
      color: "text-sky-600 dark:text-sky-400",
      bg: "bg-sky-50 dark:bg-sky-500/15",
    },
    {
      title: "Planned",
      value: "5",
      icon: Rocket,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-500/15",
    },
  ];

  return (
    <section
      className={`${orbitron.className} space-y-8 overflow-x-clip px-1 sm:space-y-12 sm:px-0`}
    >
      {/* Header */}
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 transition-colors dark:text-blue-400 sm:text-sm sm:tracking-[0.3em]">
          Progress
        </p>

        <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 transition-colors dark:text-white sm:mt-3 sm:text-4xl">
          Development Progress
        </h2>

        <p className="mx-auto mt-3 max-w-3xl text-xs leading-6 text-slate-600 transition-colors dark:text-slate-400 sm:mt-5 sm:text-base sm:leading-8">
          ESDS Swap is continuously evolving. Our roadmap is designed to
          deliver secure infrastructure, AI-powered tools, liquidity
          solutions, and a complete decentralized trading ecosystem.
        </p>
      </div>

      {/* Progress Card */}
      <div
        className="
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-5
          shadow-sm
          transition-all
          duration-300
          dark:border-slate-800/60
          dark:bg-[#131823]
          dark:shadow-none
          sm:rounded-3xl
          sm:p-8
        "
      >
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
          <span className="text-xs font-medium text-slate-600 transition-colors dark:text-slate-400 sm:text-sm">
            Overall Completion
          </span>

          <span className="text-2xl font-bold text-blue-600 transition-colors dark:text-blue-400 sm:text-3xl">
            {progress}%
          </span>
        </div>

        {/* Progress Bar Track */}
        <div
          className="h-3 overflow-hidden rounded-full bg-slate-200 transition-colors dark:bg-slate-800/80 sm:h-4"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall roadmap completion"
        >
          <div
            className="
              h-full
              rounded-full
              bg-gradient-to-r
              from-blue-600
              via-blue-500
              to-sky-400
              transition-all
              duration-1000
              dark:from-blue-500
              dark:via-blue-400
              dark:to-sky-300
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="mt-4 flex items-start gap-2.5 text-xs leading-6 text-slate-600 transition-colors dark:text-slate-400 sm:mt-6 sm:items-center sm:gap-3 sm:text-sm">
          <TrendingUp
            className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 sm:mt-0 sm:h-[18px] sm:w-[18px]"
          />

          <span>
            Development continues every month with
            additional protocol upgrades, security
            improvements, and new ecosystem features.
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="
                flex
                items-center
                gap-4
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
                dark:bg-[#131823]
                dark:shadow-none
                sm:block
                sm:rounded-3xl
                sm:p-7
                sm:hover:-translate-y-1
                sm:hover:border-blue-500/40
                sm:hover:shadow-lg
                sm:hover:shadow-blue-500/10
                sm:dark:hover:border-blue-500/40
              "
            >
              <div
                className={`
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  transition-colors
                  ${item.bg}
                  sm:mb-5
                  sm:h-14
                  sm:w-14
                  sm:rounded-2xl
                `}
              >
                <Icon
                  className={`h-6 w-6 sm:h-7 sm:w-7 ${item.color}`}
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-2xl font-bold text-slate-900 transition-colors dark:text-white sm:text-4xl">
                  {item.value}
                </h3>

                <p className="mt-1 text-xs text-slate-600 transition-colors dark:text-slate-400 sm:mt-2 sm:text-sm">
                  {item.title}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}