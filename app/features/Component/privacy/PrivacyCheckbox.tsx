"use client";

import { Orbitron } from "next/font/google";
import { Check } from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  checked: boolean;
  onChange: (value: boolean) => void;
}

export default function PrivacyCheckbox({
  checked,
  onChange,
}: Props) {
  return (
    <label
      className={`
        ${orbitron.className}
        group
        flex
        cursor-pointer
        select-none
        items-center
        gap-3.5
        rounded-2xl
        border
        border-slate-200
        bg-slate-50
        p-4
        text-sm
        transition-all
        duration-300
        hover:border-blue-500/40
        hover:bg-blue-50/70
        dark:border-slate-800/60
        dark:bg-[#131823]
        dark:hover:border-blue-500/40
        dark:hover:bg-blue-500/15
      `}
    >
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) =>
            onChange(e.target.checked)
          }
          className="peer sr-only"
        />

        <div
          className="
            flex
            h-5
            w-5
            shrink-0
            items-center
            justify-center
            rounded-md
            border
            border-slate-300
            bg-white
            transition-all
            duration-200
            group-hover:border-blue-500/60
            peer-checked:border-blue-600
            peer-checked:bg-blue-600
            peer-focus-visible:ring-2
            peer-focus-visible:ring-blue-500/40
            dark:border-slate-700
            dark:bg-[#0b0e14]
            dark:group-hover:border-blue-400/60
            dark:peer-checked:border-blue-500
            dark:peer-checked:bg-blue-500
          "
        >
          <Check
            size={14}
            strokeWidth={3}
            className={`
              text-white
              transition-all
              duration-200
              ${
                checked
                  ? "scale-100 opacity-100"
                  : "scale-50 opacity-0"
              }
            `}
          />
        </div>
      </div>

      <span className="font-medium leading-6 text-slate-700 transition-colors group-hover:text-slate-900 dark:text-slate-300 dark:group-hover:text-white">
        I agree to the Privacy Policy and Terms of Service
      </span>
    </label>
  );
}