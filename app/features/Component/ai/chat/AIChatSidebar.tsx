"use client";

import {
  useMemo,
  useCallback,
} from "react";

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
      className="
      flex
      h-full
      flex-col

      border-r
      border-slate-200
      dark:border-slate-800

      bg-slate-50
      dark:bg-[#070B15]
      "
    >
      {/* Header */}

      <div className="p-5">
        <button
          onClick={onNewChat}
          className="
          flex
          w-full
          items-center
          justify-center
          gap-2

          rounded-xl

          bg-cyan-600

          py-3

          font-semibold

          text-white

          transition

          hover:bg-cyan-500
          "
        >
          <Plus size={18} />

          New Chat
        </button>
      </div>

      {/* History */}

      <div className="flex-1 overflow-y-auto px-5">

        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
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

          <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">

            <Sparkles
              size={13}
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
                    onClick={() =>
                      handleAgent(
                        agent.id
                      )
                    }
                    className="
                    flex
                    w-full
                    items-center
                    gap-3

                    rounded-xl

                    px-3
                    py-3

                    text-sm

                    transition

                    hover:bg-slate-200
                    dark:hover:bg-slate-800
                    "
                  >
                    <Icon
                      size={18}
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
        dark:border-slate-800

        p-5
        "
      >
        <div
          className="
          rounded-xl

          border
          border-slate-200
          dark:border-slate-800

          bg-white
          dark:bg-slate-900

          p-4
          "
        >
          <h3 className="font-semibold">
            ESDS AI Beta
          </h3>

          <p className="mt-4 text-[11px] text-slate-400">
            Version 0.1.0
          </p>
        </div>
      </footer>
    </aside>
  );
}