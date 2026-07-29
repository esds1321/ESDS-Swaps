"use client";

import { KeyboardEvent, useEffect, useRef } from "react";
import { AlertCircle, Bot, Loader2, SendHorizontal } from "lucide-react";
import type { AgentType } from "../types";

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
    <div className="space-y-3">
      {/* Badge Agent */}
      {currentAgent && (
        <div className="flex items-center gap-2">
          <Bot size={14} className="text-cyan-600 dark:text-cyan-400" />
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">
            {currentAgent}
          </span>
        </div>
      )}

      {/* Warning Message Saat Disabled */}
      {disabled && disabledMessage && (
        <div className="flex items-center gap-2 rounded-2xl border border-amber-500/30 dark:border-yellow-500/20 bg-amber-500/10 dark:bg-yellow-500/10 px-4 py-3 text-sm text-amber-800 dark:text-yellow-300">
          <AlertCircle size={16} />
          <span>{disabledMessage}</span>
        </div>
      )}

      {/* Container Input & Tombol Send */}
      <div
       className={`flex items-end gap-3 rounded-3xl border p-3 shadow-sm dark:shadow-none transition-all duration-300 ${
          disabled
            ? "border-slate-200 dark:border-slate-800/50 bg-slate-50 dark:bg-[#050816] opacity-60"
            : "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1121] focus-within:border-cyan-500/60 dark:focus-within:border-cyan-500/50 focus-within:ring-2 focus-within:ring-cyan-500/20"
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
          className="min-h-[28px] max-h-[220px] flex-1 resize-none overflow-y-auto bg-transparent text-sm leading-6 text-zinc-900 dark:text-white outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-70"
        />

        {/* Tombol Send Disamakan Dengan Warna Tombol "New Chat" */}
        <button
          type="button"
          onClick={handleSend}
          disabled={disabled || isThinking || value.trim().length === 0}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:scale-100 disabled:opacity-30 disabled:hover:bg-cyan-500"
        >
          {isThinking ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <SendHorizontal size={18} />
          )}
        </button>
      </div>

      {/* Info Footer */}
      <div className="flex items-center justify-between px-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span>Enter to send • Shift + Enter for new line</span>
        {value.length > 0 && <span>{value.length} characters</span>}
      </div>
    </div>
  );
}