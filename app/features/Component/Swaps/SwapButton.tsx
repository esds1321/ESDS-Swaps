"use client";

import { ArrowDownUp } from "lucide-react";

interface SwapButtonProps {
  onClick: () => void;
}

export default function SwapButton({
  onClick,
}: SwapButtonProps) {
  return (
    <div className="flex justify-center -my-2">
      <button
        type="button"
        onClick={onClick}
        className="
          rounded-full
          border 
          border-slate-200 dark:border-white/10
          bg-white dark:bg-slate-700
          text-slate-600 dark:text-white
          p-3
          transition-all
          duration-300
          hover:bg-slate-100 dark:hover:bg-slate-600
          active:scale-95
        "
      >
        <ArrowDownUp size={20} />
      </button>
    </div>
  );
}