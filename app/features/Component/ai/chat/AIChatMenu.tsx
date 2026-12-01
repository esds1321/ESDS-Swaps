"use client";

import type {
  ReactNode,
  MouseEvent,
} from "react";
import { Orbitron } from "next/font/google";

import {
  Pencil,
  Pin,
  Copy,
  Download,
  Trash2,
} from "lucide-react";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface AIChatMenuProps {
  onRename: () => void;

  onDelete: () => void;

  onPin?: () => void;

  onDuplicate?: () => void;

  onExport?: () => void;
}

interface MenuItemProps {
  icon: ReactNode;

  label: string;

  shortcut?: string;

  danger?: boolean;

  disabled?: boolean;

  onClick?: () => void;
}

export default function AIChatMenu({
  onRename,
  onDelete,
  onPin,
  onDuplicate,
  onExport,
}: AIChatMenuProps) {
  return (
    <div
      role="menu"
      onClick={(event) =>
        event.stopPropagation()
      }
      className={`
        ${orbitron.className}
        absolute
        right-0
        top-12
        z-50
        w-60
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-2
        shadow-2xl
        ring-1
        ring-black/5
        transition-all
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
        dark:ring-white/5
      `}
    >
      <MenuItem
        icon={<Pencil size={16} />}
        label="Rename"
        shortcut="F2"
        onClick={onRename}
      />

      <MenuItem
        icon={<Pin size={16} />}
        label="Pin Chat"
        onClick={onPin}
      />

      <MenuItem
        icon={<Copy size={16} />}
        label="Duplicate"
        shortcut="⌘D"
        onClick={onDuplicate}
      />

      <MenuItem
        icon={<Download size={16} />}
        label="Export JSON"
        onClick={onExport}
      />

      <div className="my-2 border-t border-slate-200 dark:border-slate-800/60" />

      <MenuItem
        danger
        icon={<Trash2 size={16} />}
        label="Delete Chat"
        shortcut="Del"
        onClick={onDelete}
      />
    </div>
  );
}

function MenuItem({
  icon,
  label,
  shortcut,
  danger = false,
  disabled = false,
  onClick,
}: MenuItemProps) {
  function handleClick(
    event: MouseEvent<HTMLButtonElement>
  ) {
    event.stopPropagation();

    if (disabled) {
      return;
    }

    onClick?.();
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`
        group
        flex
        w-full
        items-center
        justify-between
        rounded-xl
        px-3
        py-2.5
        text-xs
        transition-all

        ${
          disabled
            ? "cursor-not-allowed opacity-40"
            : danger
            ? `
                text-red-600
                hover:bg-red-50
                dark:text-red-400
                dark:hover:bg-red-500/10
              `
            : `
                text-slate-700
                hover:bg-blue-50
                hover:text-blue-600
                dark:text-slate-300
                dark:hover:bg-blue-500/15
                dark:hover:text-blue-400
              `
        }
      `}
    >
      <div className="flex items-center gap-3">
        <span className="shrink-0 opacity-85">
          {icon}
        </span>

        <span className="font-semibold tracking-wide">
          {label}
        </span>
      </div>

      {shortcut && (
        <span
          className="
            rounded-md
            border
            border-slate-200
            bg-slate-50
            px-2
            py-0.5
            text-[10px]
            font-medium
            tracking-wider
            text-slate-500
            transition-colors
            group-hover:border-blue-500/30
            group-hover:text-blue-600
            dark:border-slate-800/60
            dark:bg-[#131823]
            dark:text-slate-400
            dark:group-hover:border-blue-500/30
            dark:group-hover:text-blue-400
          "
        >
          {shortcut}
        </span>
      )}
    </button>
  );
}