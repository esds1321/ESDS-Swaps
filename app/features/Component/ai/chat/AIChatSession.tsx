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
          items-center
          gap-3
          rounded-xl
          border
          px-3
          py-3
          text-left
          transition-all
          cursor-pointer
          select-none
          outline-none
          focus-visible:ring-2
          focus-visible:ring-cyan-500

          ${
            active
              ? "border-cyan-500 bg-cyan-500/10"
              : "border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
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
                bg-transparent
                px-2
                py-1
                text-sm
                outline-none
                focus:border-cyan-500
                dark:border-slate-700
              "
            />
          ) : (
            <>
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {session.title}
                </p>

                {session.pinned && (
                  <span className="text-xs text-cyan-500">
                    📌
                  </span>
                )}
              </div>

              <p className="mt-1 text-xs text-slate-500">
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
              transition-all
              text-slate-500
              hover:bg-slate-200
              hover:text-slate-900
              dark:text-slate-400
              dark:hover:bg-slate-800
              dark:hover:text-white

              ${
                menuOpen
                  ? "bg-slate-200 dark:bg-slate-700 opacity-100"
                  : "opacity-100 md:opacity-0 md:group-hover:opacity-100"
              }
            `}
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