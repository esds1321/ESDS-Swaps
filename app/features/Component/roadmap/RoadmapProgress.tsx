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
    <section className={`${orbitron.className} space-y-12`}>
      {/* Header */}
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 transition-colors dark:text-blue-400">
          Progress
        </p>

        <h2 className="mt-3 text-4xl font-bold text-slate-900 transition-colors dark:text-white">
          Development Progress
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 transition-colors dark:text-slate-400">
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
          bg-white
          p-8
          shadow-sm
          transition-all
          duration-300
          dark:border-slate-800/60
          dark:bg-[#131823]
          dark:shadow-none
        "
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600 transition-colors dark:text-slate-400">
            Overall Completion
          </span>

          <span className="text-3xl font-bold text-blue-600 transition-colors dark:text-blue-400">
            {progress}%
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="h-4 overflow-hidden rounded-full bg-slate-200 transition-colors dark:bg-slate-800/80">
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

        <div className="mt-6 flex items-center gap-3 text-sm text-slate-600 transition-colors dark:text-slate-400">
          <TrendingUp
            size={18}
            className="shrink-0 text-blue-600 dark:text-blue-400"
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

              <h3 className="text-4xl font-bold text-slate-900 transition-colors dark:text-white">
                {item.value}
              </h3>

              <p className="mt-2 text-sm text-slate-600 transition-colors dark:text-slate-400">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}