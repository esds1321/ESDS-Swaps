"use client";

import {
  memo,
  useMemo,
  useState,
  useEffect,
} from "react";
import { Orbitron } from "next/font/google";

import {
  Bot,
  Copy,
  Check,
} from "lucide-react";

import type {
  ChatMessage,
} from "../types";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

interface AIMessageProps {
  message: ChatMessage;
}

function AIMessage({
  message,
}: AIMessageProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Mencegah Hydration Mismatch pada datetime
  useEffect(() => {
    setMounted(true);
  }, []);

  const content = useMemo(() => {
    if (typeof message.content === "string") {
      return message.content;
    }
    return JSON.stringify(message.content, null, 2);
  }, [message.content]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin teks: ", err);
    }
  };

  // Helper untuk merender format markdown sederhana (Code Blocks & Bold)
  const renderFormattedMessage = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      // 1. Render Blok Kode (JSON, Code, dll)
      if (part.startsWith("```")) {
        const match = part.match(/```(\w*)\n([\s\S]*?)```/);
        const lang = match ? match[1] : "code";
        const codeText = match ? match[2] : part.slice(3, -3);

        return (
          <div
            key={index}
            className="my-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100 shadow-md dark:border-slate-800"
          >
            <div className="flex items-center justify-between border-b border-slate-900 bg-slate-900/80 px-4 py-2 font-mono text-xs text-slate-400">
              <span className="uppercase tracking-wider">{lang}</span>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(codeText.trim());
                }}
                className="flex items-center gap-1 transition-colors hover:text-cyan-400 active:scale-95"
              >
                Copy
              </button>
            </div>
            <pre className="max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed">
              <code>{codeText.trim()}</code>
            </pre>
          </div>
        );
      }

      // 2. Render teks biasa dengan dukungan format Tebal (**text**)
      const boldParts = part.split(/(\*\*.*?\*\*)/g);
      return (
        <p
          key={index}
          className="whitespace-pre-wrap break-words text-xs font-medium leading-relaxed tracking-normal sm:text-sm sm:leading-7"
        >
          {boldParts.map((bPart, bIndex) => {
            if (bPart.startsWith("**") && bPart.endsWith("**")) {
              return (
                <strong
                  key={bIndex}
                  className="font-bold text-slate-900 dark:text-white"
                >
                  {bPart.slice(2, -2)}
                </strong>
              );
            }
            return bPart;
          })}
        </p>
      );
    });
  };

  // Format Jam yang aman dari perbedaan waktu server/klien
  const formattedTime = useMemo(() => {
    if (!mounted) return "";
    try {
      return new Date(message.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  }, [message.createdAt, mounted]);

  return (
    <article
      className={`
        ${orbitron.className}
        flex w-full gap-2 py-1 md:gap-3
        ${isUser ? "justify-end" : "justify-start"}
      `}
    >
      {/* Avatar AI */}
      {!isUser && (
        <div
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-br
            from-cyan-500
            to-blue-600
            text-white
            shadow-md
            shadow-cyan-500/10
            md:h-9
            md:w-9
          "
        >
          <Bot size={16} className="md:h-[18px] md:w-[18px]" />
        </div>
      )}

      {/* Konten Utama Bubble */}
      <div
        className={`
          flex
          max-w-[90%]
          flex-col
          md:max-w-[80%]
          ${isUser ? "items-end" : "items-start"}
        `}
      >
        {/* Nama Pengirim & Waktu */}
        <div className="mb-1 flex items-center gap-2 px-1 text-[10px] tracking-wider text-slate-400 dark:text-slate-500">
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {isUser ? "You" : "ESDS AI"}
          </span>
          <span>•</span>
          <span>{formattedTime}</span>
        </div>

        {/* Bubble Text */}
        <div
          className={`
            w-full
            rounded-2xl
            border
            px-4
            py-3
            shadow-sm
            md:px-5
            md:py-4
            ${
              isUser
                ? "rounded-tr-sm border-transparent bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-cyan-500/5"
                : "rounded-tl-sm border-slate-200/80 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
            }
          `}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap break-words text-xs font-medium leading-relaxed tracking-normal sm:text-sm sm:leading-7">
              {content}
            </p>
          ) : (
            <div className="space-y-1">
              {renderFormattedMessage(content)}
            </div>
          )}
        </div>

        {/* Tombol Copy */}
        <button
          type="button"
          onClick={handleCopy}
          className={`
            mt-1.5
            flex
            items-center
            gap-1
            rounded-md
            px-2
            py-1
            text-[10px]
            font-semibold
            tracking-wider
            transition-all
            active:scale-95
            ${
              copied
                ? "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
                : "text-slate-400 hover:bg-slate-100 hover:text-cyan-500 dark:hover:bg-slate-800/60"
            }
          `}
        >
          {copied ? (
            <>
              <Check size={12} className="shrink-0 stroke-[2.5]" />
              Copied!
            </>
          ) : (
            <>
              <Copy size={12} className="shrink-0" />
              Copy
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default memo(AIMessage);