"use client";

import {
  useEffect,
  useRef,
} from "react";

import AIInput from "./AIInput";
import AIMessage from "./AIMessage";

import type {
  AgentType,
  ChatMessage,
} from "../types";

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
      className="
        flex
        h-full
        w-full
        flex-col
        overflow-hidden

        bg-white
        text-slate-900

        dark:bg-[#0B1121]
        dark:text-slate-200
      "
    >
      {/* Messages */}

      <div
        ref={containerRef}
        className="
          flex-1
          min-h-0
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
          dark:border-slate-800

          bg-white
          dark:bg-[#0B1121]

          px-3
          py-3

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
      <div className="text-5xl">
        🤖
      </div>

      <h2
        className="
          mt-6
          text-2xl
          font-semibold
        "
      >
        ESDS AI
      </h2>

      <p
        className="
          mt-3
          max-w-md
          text-sm
          leading-7
          text-slate-500
          dark:text-slate-400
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
          border-slate-200
          dark:border-slate-700

          bg-slate-100
          dark:bg-slate-800

          px-4
          py-3

          text-sm
        "
      >
        🤖 ESDS AI is thinking...
      </div>
    </div>
  );
}