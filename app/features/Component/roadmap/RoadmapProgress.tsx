"use client";

import {
  CheckCircle2,
  Clock3,
  Rocket,
  TrendingUp,
} from "lucide-react";

export default function RoadmapProgress() {
  const progress = 42;

  const stats = [
    {
      title: "Completed",
      value: "5",
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-100 dark:bg-emerald-500/10",
    },
    {
      title: "In Progress",
      value: "2",
      icon: Clock3,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-100 dark:bg-amber-500/10",
    },
    {
      title: "Planned",
      value: "5",
      icon: Rocket,
      color: "text-cyan-600 dark:text-cyan-400",
      bg: "bg-cyan-100 dark:bg-cyan-500/10",
    },
  ];

  return (
    <section className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400 transition-colors">
          Progress
        </p>

        <h2 className="mt-3 text-4xl font-bold text-slate-900 dark:text-white transition-colors">
          Development Progress
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-400 transition-colors">
          ESDS Swap is continuously evolving. Our roadmap is designed to
          deliver secure infrastructure, AI-powered tools, liquidity
          solutions, and a complete decentralized trading ecosystem.
        </p>
      </div>

      {/* Progress Card */}
      <div
        className="
          rounded-3xl
          border
          border-slate-200
          dark:border-white/10
          bg-white
          dark:bg-white/[0.03]
          p-8
          shadow-sm
          dark:shadow-none
          transition-all
          duration-300
        "
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400 transition-colors">
            Overall Completion
          </span>

          <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 transition-colors">
            {progress}%
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10 transition-colors">
          <div
            className="
              h-full
              rounded-full
              bg-gradient-to-r
              from-emerald-500
              via-cyan-500
              to-blue-500
              transition-all
              duration-1000
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="mt-6 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 transition-colors">
          <TrendingUp
            size={18}
            className="text-emerald-600 dark:text-emerald-400 shrink-0"
          />

          <span>
            Development continues every month with
            additional protocol upgrades, security
            improvements, and new ecosystem features.
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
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
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-emerald-500/40
                hover:shadow-md
                dark:hover:shadow-none
              "
            >
              <div
                className={`
                  mb-5
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  transition-colors
                  ${item.bg}
                `}
              >
                <Icon
                  size={28}
                  className={item.color}
                />
              </div>

              <h3 className="text-4xl font-bold text-slate-900 dark:text-white transition-colors">
                {item.value}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 transition-colors">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}