"use client";

import { Orbitron } from "next/font/google";
import { X } from "lucide-react";
import History from "../History";

const orbitron = Orbitron({
  subsets: ["latin"],
});

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function HistoryModal({
  open,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className={`
        ${orbitron.className}
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-slate-900/20 dark:bg-black/70
        backdrop-blur-sm
        p-4
        transition-colors duration-300
      `}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full
          max-w-xl
          overflow-hidden
          rounded-3xl
          border
          border-slate-200 dark:border-slate-700
          bg-white dark:bg-slate-900
          shadow-2xl
          transition-colors duration-300
        "
      >
        {/* Header */}
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-slate-200 dark:border-slate-800
            px-6
            py-4
            transition-colors
          "
        >
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Swaps History
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              text-slate-500 dark:text-slate-400
              transition-colors
              hover:bg-slate-100 dark:hover:bg-slate-800
              hover:text-slate-900 dark:hover:text-white
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[70vh] overflow-y-auto">
          <History />
        </div>
      </div>
    </div>
  );
}