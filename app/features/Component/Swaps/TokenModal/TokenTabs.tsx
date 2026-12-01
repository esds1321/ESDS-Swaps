"use client";

import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface TokenTabsProps {
  value: string;
  onChange: (value: string) => void;

  tabs: {
    label: string;
    value: string;
    count?: number;
  }[];
}

export default function TokenTabs({
  value,
  onChange,
  tabs,
}: TokenTabsProps) {
  return (
    <div
      className={`
        ${orbitron.className}
        flex
        w-full
        items-center
        gap-2

        overflow-x-auto
        whitespace-nowrap

        pb-1

        scrollbar-none
      `}
    >
      {tabs.map((tab) => {
        const active = value === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            className={`
              group
              flex
              shrink-0
              items-center
              gap-2

              rounded-full

              px-4
              py-2

              text-sm
              font-medium

              transition-all
              duration-200

              active:scale-95

              ${
                active
                  ? `
                    bg-slate-900
                    text-white
                    shadow-sm

                    dark:bg-white
                    dark:text-slate-900
                  `
                  : `
                    border
                    border-slate-200
                    bg-slate-100
                    text-slate-600

                    hover:bg-slate-200
                    hover:text-slate-900

                    dark:border-slate-800
                    dark:bg-[#151b24]
                    dark:text-slate-400
                    dark:hover:bg-[#1b2430]
                    dark:hover:text-slate-200
                  `
              }
            `}
          >
            <span>{tab.label}</span>

            {tab.count !== undefined && (
              <span
                className={`
                  flex
                  min-w-[22px]
                  items-center
                  justify-center

                  rounded-full

                  px-2
                  py-0.5

                  text-[10px]
                  font-semibold

                  transition-colors

                  ${
                    active
                      ? `
                        bg-white/20
                        text-white

                        dark:bg-slate-900/10
                        dark:text-slate-900
                      `
                      : `
                        bg-slate-200
                        text-slate-600

                        dark:bg-slate-700
                        dark:text-slate-300
                      `
                  }
                `}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}