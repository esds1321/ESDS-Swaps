"use client";

import {
  useEffect,
  useRef,
} from "react";
import { Orbitron } from "next/font/google";

import AIInput from "./AIInput";
import AIMessage from "./AIMessage";

import type {
  AgentType,
  ChatMessage,
} from "../types";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

/* -------------------------------------------------------------------------- */
/*                                   Props                                    */
/* -------------------------------------------------------------------------- */

interface AIChatWindowProps {
  messages: ChatMessage[];

  input: string;

  currentAgent: AgentType | null;

  isThinking: boolean;

  disabled?: boolean;

  placeholder?: string;

  onInputChange: (
    value: string
  ) => void;

  onSend: (
    text: string
  ) => void;
}

/* -------------------------------------------------------------------------- */
/*                               Chat Window                                  */
/* -------------------------------------------------------------------------- */

export default function AIChatWindow({
  messages,
  input,
  currentAgent,
  isThinking,
  disabled = false,
  placeholder,
  onInputChange,
  onSend,
}: AIChatWindowProps) {
  const containerRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container =
      containerRef.current;

    if (!container) {
      return;
    }

    requestAnimationFrame(() => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    });
  }, [
    messages,
    isThinking,
  ]);

  const inputPlaceholder =
    placeholder ??
    (disabled
      ? "Purchase AI Credits to continue..."
      : "Ask ESDS AI anything...");

  return (
    <section
      className={`
        ${orbitron.className}
        flex
        h-full
        w-full
        flex-col
        overflow-hidden
        bg-white
        text-slate-900
        transition-colors
        duration-300
        dark:bg-[#0b0e14]
        dark:text-slate-200
      `}
    >
      {/* Messages */}

      <div
        ref={containerRef}
        className="
          min-h-0
          flex-1
          overflow-y-auto
          scroll-smooth
        "
      >
        <div
          className="
            mx-auto
            flex
            w-full
            max-w-5xl
            flex-col
            gap-5
            px-4
            py-5
            md:px-8
            md:py-8
          "
        >
          {messages.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {messages.map(
                (message) => (
                  <AIMessage
                    key={message.id}
                    message={message}
                  />
                )
              )}

              {isThinking && (
                <ThinkingBubble />
              )}
            </>
          )}
        </div>
      </div>

      {/* Input */}

      <div
        className="
          shrink-0
          border-t
          border-slate-200
          bg-white
          px-3
          py-3
          transition-colors
          duration-300
          dark:border-slate-800/60
          dark:bg-[#0b0e14]
          md:px-8
          md:py-5
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-5xl
          "
        >
          <AIInput
            value={input}
            onChange={onInputChange}
            onSend={onSend}
            isThinking={isThinking}
            currentAgent={currentAgent}
            disabled={disabled}
            placeholder={inputPlaceholder}
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Empty State                                  */
/* -------------------------------------------------------------------------- */

function EmptyState() {
  return (
    <div
      className="
        flex
        min-h-[420px]
        flex-col
        items-center
        justify-center
        text-center
      "
    >
      <div
        className="
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-3xl
          border
          border-blue-600/20
          bg-blue-50
          text-5xl
          dark:border-blue-400/20
          dark:bg-blue-500/15
        "
      >
        🤖
      </div>

      <h2
        className="
          mt-6
          text-xl
          font-bold
          tracking-wide
          text-slate-900
          dark:text-white
          sm:text-2xl
        "
      >
        ESDS AI
      </h2>

      <p
        className="
          mt-3
          max-w-md
          text-xs
          leading-6
          tracking-normal
          text-slate-500
          dark:text-slate-400
          sm:text-sm
          sm:leading-7
        "
      >
        Ask anything about blockchain,
        wallets, DeFi, bridges,
        swaps, liquidity,
        smart contracts,
        and cross-chain
        infrastructure.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Thinking Bubble                                */
/* -------------------------------------------------------------------------- */

function ThinkingBubble() {
  return (
    <div className="flex">
      <div
        className="
          animate-pulse
          rounded-2xl
          rounded-tl-md
          border
          border-blue-600/20
          bg-blue-50
          px-4
          py-3
          text-xs
          font-semibold
          tracking-wide
          text-blue-700
          dark:border-blue-400/20
          dark:bg-[#131823]
          dark:text-blue-400
        "
      >
        🤖 ESDS AI is thinking...
      </div>
    </div>
  );
}