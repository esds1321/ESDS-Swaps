"use client";

import { History } from "lucide-react";

interface Props {
  onClick: () => void;
}

export default function HistoryButton({
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        flex
        h-9
        w-9
        items-center
        justify-center

        rounded-xl

        border
        border-slate-200
        dark:border-slate-800/60

        bg-slate-50
        dark:bg-[#131823]

        text-slate-600
        dark:text-slate-400

        transition-all
        duration-200

        hover:border-slate-300
        dark:hover:border-slate-700
        hover:bg-slate-100
        dark:hover:bg-[#1a2130]
        hover:text-slate-900
        dark:hover:text-slate-200

        active:scale-95
      "
    >
      <History
        size={18}
        className="transition-colors"
      />
    </button>
  );
}