"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import AIChatMenu from "./AIChatMenu";

import type {
  ChatSession,
} from "../types";

interface AIChatSessionProps {
  session: ChatSession;
  active: boolean;
  onSelect: () => void;
  onRename?: (title: string) => void;
  onDelete?: () => void;
  onPin?: () => void;
  onDuplicate?: () => void;
  onExport?: () => void;
}

export default function AIChatSession({
  session,
  active,
  onSelect,
  onRename,
  onDelete,
  onPin,
  onDuplicate,
  onExport,
}: AIChatSessionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(session.title);

  /**
   * Sync title
   */
  useEffect(() => {
    setTitle(session.title);
  }, [session.title]);

  /**
   * Focus input
   */
  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  /**
   * Click outside
   */
  useEffect(() => {
    function handler(event: MouseEvent) {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);

        if (editing) {
          cancelRename();
        }
      }
    }

    window.addEventListener("mousedown", handler);
    return () => window.removeEventListener("mousedown", handler);
  }, [editing, title]);

  function saveRename() {
    const value = title.trim();

    if (value && value !== session.title) {
      onRename?.(value);
    }

    setEditing(false);
    setMenuOpen(false);
  }

  function cancelRename() {
    setTitle(session.title);
    setEditing(false);
  }

  return (
    <div ref={rootRef} className="relative">
      <div
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        className={`
          group
          flex
          w-full
          cursor-pointer
          select-none
          items-center
          gap-3
          rounded-xl
          border
          px-3
          py-3
          text-left
          outline-none
          transition-all
          duration-200
          focus-visible:ring-2
          focus-visible:ring-blue-500

          ${
            active
              ? "border-blue-600 bg-blue-50 text-blue-950 dark:border-blue-400 dark:bg-blue-500/15 dark:text-white"
              : "border-slate-200 bg-white hover:border-blue-500/40 hover:bg-blue-50/50 dark:border-slate-800/60 dark:bg-[#0b0e14] dark:hover:border-blue-500/40 dark:hover:bg-[#131823]"
          }
        `}
      >
        <div className="flex-1 overflow-hidden">
          {editing ? (
            <input
              ref={inputRef}
              value={title}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={saveRename}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  saveRename();
                }
                if (e.key === "Escape") {
                  cancelRename();
                }
              }}
              className="
                w-full
                rounded-lg
                border
                border-slate-300
                bg-slate-50
                px-2
                py-1
                text-sm
                text-slate-900
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
                dark:border-slate-800/60
                dark:bg-[#131823]
                dark:text-white
                dark:focus:border-blue-400
              "
            />
          ) : (
            <>
              <div className="flex items-center gap-2">
                <p
                  className={`truncate text-sm font-semibold ${
                    active
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {session.title}
                </p>

                {session.pinned && (
                  <span className="text-xs text-blue-600 dark:text-blue-400">
                    📌
                  </span>
                )}
              </div>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {session.messages.length} messages
              </p>
            </>
          )}
        </div>

        {!editing && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            className={`
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              text-slate-500
              transition-all
              hover:bg-blue-50
              hover:text-blue-600
              dark:text-slate-400
              dark:hover:bg-blue-500/15
              dark:hover:text-blue-400

              ${
                menuOpen
                  ? "bg-blue-50 text-blue-600 opacity-100 dark:bg-blue-500/15 dark:text-blue-400"
                  : "opacity-100 md:opacity-0 md:group-hover:opacity-100"
              }
            `}
            aria-label="Session options"
          >
            ⋮
          </button>
        )}
      </div>

      {menuOpen && (
        <AIChatMenu
          onRename={() => {
            setEditing(true);
          }}
          onDelete={() => {
            onDelete?.();
            setMenuOpen(false);
          }}
          onPin={() => {
            onPin?.();
            setMenuOpen(false);
          }}
          onDuplicate={() => {
            onDuplicate?.();
            setMenuOpen(false);
          }}
          onExport={() => {
            onExport?.();
            setMenuOpen(false);
          }}
        />
      )}
    </div>
  );
}