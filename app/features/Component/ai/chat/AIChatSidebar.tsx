"use client";

import {
  useMemo,
  useCallback,
} from "react";
import { Orbitron } from "next/font/google";

import {
  Plus,
  Wallet,
  ScanSearch,
  ShieldCheck,
  TrendingUp,
  PieChart,
  Bot,
  Sparkles,
} from "lucide-react";

import AIChatSession from "./AIChatSession";

import type {
  AgentType,
  ChatSession,
} from "../types";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

/* -------------------------------------------------------------------------- */

interface Props {
  sessions: ChatSession[];

  activeSessionId: string;

  onSelect(id: string): void;

  onNewChat(): void;

  onRename?(id: string, title: string): void;

  onDelete?(id: string): void;

  onPin?(id: string): void;

  onDuplicate?(id: string): void;

  onExport?(session: ChatSession): void;

  onToolClick?(agent: AgentType): void;
}

/* -------------------------------------------------------------------------- */

const AGENTS = [
  {
    id: "wallet",
    title: "Wallet",
    icon: Wallet,
  },
  {
    id: "token",
    title: "Token",
    icon: ScanSearch,
  },
  {
    id: "contract",
    title: "Contract",
    icon: ShieldCheck,
  },
  {
    id: "market",
    title: "Market",
    icon: TrendingUp,
  },
  {
    id: "portfolio",
    title: "Portfolio",
    icon: PieChart,
  },
  {
    id: "trading",
    title: "Trading",
    icon: Bot,
  },
] as const;

/* -------------------------------------------------------------------------- */

export default function AIChatSidebar({
  sessions,

  activeSessionId,

  onSelect,

  onNewChat,

  onRename,

  onDelete,

  onPin,

  onDuplicate,

  onExport,

  onToolClick,
}: Props) {
  const sortedSessions =
    useMemo(() => {
      return [...sessions].sort(
        (a, b) => {
          if (
            a.pinned &&
            !b.pinned
          )
            return -1;

          if (
            !a.pinned &&
            b.pinned
          )
            return 1;

          return (
            new Date(
              b.updatedAt
            ).getTime() -
            new Date(
              a.updatedAt
            ).getTime()
          );
        }
      );
    }, [sessions]);

  const handleAgent =
    useCallback(
      (agent: AgentType) => {
        onToolClick?.(agent);
      },
      [onToolClick]
    );

  return (
    <aside
      className={`
        ${orbitron.className}
        flex
        h-full
        flex-col
        border-r
        border-slate-200
        bg-slate-50
        transition-colors
        duration-300
        dark:border-slate-800/60
        dark:bg-[#0b0e14]
      `}
    >
      {/* Header */}

      <div className="p-5">
        <button
          type="button"
          onClick={onNewChat}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-blue-600
            py-3
            text-xs
            font-semibold
            tracking-wider
            text-white
            shadow-lg
            shadow-blue-500/20
            transition-colors
            hover:bg-blue-700
            dark:bg-blue-500
            dark:hover:bg-blue-400
          "
        >
          <Plus size={18} className="shrink-0" />

          New Chat
        </button>
      </div>

      {/* History */}

      <div className="flex-1 overflow-y-auto px-5">
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Chats
        </h2>

        <div className="space-y-2">
          {sortedSessions.map(
            (session) => (
              <AIChatSession
                key={session.id}
                session={session}
                active={
                  session.id ===
                  activeSessionId
                }
                onSelect={() =>
                  onSelect(
                    session.id
                  )
                }
                onRename={(
                  title
                ) =>
                  onRename?.(
                    session.id,
                    title
                  )
                }
                onDelete={() =>
                  onDelete?.(
                    session.id
                  )
                }
                onPin={() =>
                  onPin?.(
                    session.id
                  )
                }
                onDuplicate={() =>
                  onDuplicate?.(
                    session.id
                  )
                }
                onExport={() =>
                  onExport?.(
                    session
                  )
                }
              />
            )
          )}
        </div>

        {/* Agents */}

        <div className="mt-8">
          <h2 className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <Sparkles
              size={13}
              className="shrink-0 text-blue-600 dark:text-blue-400"
            />

            AI Agents
          </h2>

          <div className="space-y-1">
            {AGENTS.map(
              (agent) => {
                const Icon =
                  agent.icon;

                return (
                  <button
                    key={
                      agent.id
                    }
                    type="button"
                    onClick={() =>
                      handleAgent(
                        agent.id
                      )
                    }
                    className="
                      group
                      flex
                      w-full
                      items-center
                      gap-3
                      rounded-xl
                      px-3
                      py-3
                      text-xs
                      font-medium
                      tracking-wide
                      text-slate-700
                      transition-colors
                      hover:bg-blue-50
                      hover:text-blue-600
                      dark:text-slate-300
                      dark:hover:bg-blue-500/15
                      dark:hover:text-blue-400
                    "
                  >
                    <Icon
                      size={18}
                      className="shrink-0 text-slate-500 transition-colors group-hover:text-blue-600 dark:text-slate-400 dark:group-hover:text-blue-400"
                    />

                    {agent.title}
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* Footer */}

      <footer
        className="
          border-t
          border-slate-200
          p-5
          dark:border-slate-800/60
        "
      >
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-white
            p-4
            dark:border-slate-800/60
            dark:bg-[#131823]
          "
        >
          <h3 className="text-xs font-bold tracking-wide text-slate-900 dark:text-white">
            ESDS AI Beta
          </h3>

          <p className="mt-3 text-[10px] font-medium tracking-wider text-slate-500 dark:text-slate-400">
            Version 0.1.0
          </p>
        </div>
      </footer>
    </aside>
  );
}