"use client";

import { Settings2 } from "lucide-react";

interface SettingsButtonProps {
  onClick: () => void;

  hasChanges?: boolean;
}

export default function SettingsButton({
  onClick,
  hasChanges = false,
}: SettingsButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Swap Settings"
      className="
        relative
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-2xl
        border
        border-white/10
        bg-slate-800/70
        text-slate-300
        transition-all
        duration-300
        hover:rotate-90
        hover:border-cyan-500/40
        hover:bg-slate-700
        hover:text-cyan-400
        active:scale-95
      "
    >
      <Settings2 size={20} strokeWidth={2} />

      {hasChanges && (
        <span
          className="
            absolute
            right-2
            top-2
            h-2.5
            w-2.5
            rounded-full
            bg-cyan-400
            ring-2
            ring-slate-900
          "
        />
      )}
    </button>
  );
}