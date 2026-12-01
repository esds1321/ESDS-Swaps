"use client";

import { KeyboardEvent, useEffect, useRef } from "react";
import { Orbitron } from "next/font/google";
import { AlertCircle, Bot, Loader2, SendHorizontal } from "lucide-react";
import type { AgentType } from "../types";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface AIInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (message: string) => void;
  isThinking?: boolean;
  currentAgent?: AgentType | null;
  placeholder?: string;
  disabled?: boolean;
  disabledMessage?: string;
}

export default function AIInput({
  value,
  onChange,
  onSend,
  isThinking = false,
  currentAgent = null,
  placeholder = "Ask ESDS AI anything...",
  disabled = false,
  disabledMessage,
}: AIInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "0px";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 220)}px`;
  }, [value]);

  function handleSend() {
    if (disabled) return;
    const message = value.trim();
    if (message.length === 0 || isThinking) return;

    onSend(message);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (disabled) return;

    if (
      (event.key === "Enter" && !event.shiftKey) ||
      ((event.ctrlKey || event.metaKey) && event.key === "Enter")
    ) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div className={`${orbitron.className} space-y-3`}>
      {/* Badge Agent */}
      {currentAgent && (
        <div className="flex items-center gap-2">
          <Bot size={14} className="shrink-0 text-blue-600 dark:text-blue-400" />
          <span className="rounded-full border border-blue-600/20 bg-blue-50 px-3 py-1 text-[11px] font-semibold tracking-wider text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/15 dark:text-blue-400">
            {currentAgent}
          </span>
        </div>
      )}

      {/* Warning Message Saat Disabled */}
      {disabled && disabledMessage && (
        <div className="flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium tracking-wide text-amber-800 dark:border-yellow-500/20 dark:bg-yellow-500/10 dark:text-yellow-300">
          <AlertCircle size={16} className="shrink-0" />
          <span>{disabledMessage}</span>
        </div>
      )}

      {/* Container Input & Tombol Send */}
      <div
        className={`flex items-end gap-3 rounded-3xl border p-3 shadow-sm transition-all duration-300 dark:shadow-none ${
          disabled
            ? "border-slate-200 bg-slate-50 opacity-60 dark:border-slate-800/60 dark:bg-[#131823]"
            : "border-slate-200 bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-800/60 dark:bg-[#0b0e14] dark:focus-within:border-blue-400"
        }`}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          disabled={disabled || isThinking}
          placeholder={
            disabled
              ? disabledMessage ?? "Chat unavailable"
              : placeholder
          }
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          className={`
            ${orbitron.className}
            max-h-[220px]
            min-h-[28px]
            flex-1
            resize-none
            overflow-y-auto
            bg-transparent
            text-xs
            font-medium
            leading-6
            tracking-normal
            text-slate-900
            outline-none
            placeholder:text-[11px]
            placeholder:tracking-wide
            placeholder:text-slate-400
            disabled:cursor-not-allowed
            disabled:opacity-70
            dark:text-white
            dark:placeholder:text-slate-500
            sm:text-sm
          `}
        />

        {/* Tombol Send Disamakan Dengan Warna Tombol "New Chat" */}
        <button
          type="button"
          onClick={handleSend}
          disabled={disabled || isThinking || value.trim().length === 0}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:bg-blue-700 disabled:cursor-not-allowed disabled:scale-100 disabled:opacity-30 disabled:hover:bg-blue-600 dark:bg-blue-500 dark:hover:bg-blue-400 dark:disabled:hover:bg-blue-500"
        >
          {isThinking ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <SendHorizontal size={18} />
          )}
        </button>
      </div>

      {/* Info Footer */}
      <div className="flex items-center justify-between px-2 text-[10px] font-medium tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
        <span>Enter to send • Shift + Enter for new line</span>
        {value.length > 0 && <span>{value.length} characters</span>}
      </div>
    </div>
  );
}