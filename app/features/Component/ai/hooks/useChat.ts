"use client";

import { useEffect, useMemo, useReducer } from "react";

import { streamText } from "../utils/streamText";
import { useAISignature } from "./useAISignature";

import {
  chatReducer,
  ChatState,
} from "./chatReducer";

import {
  loadChatState,
  saveChatState,
} from "../storage";

import {
  AgentType,
  ChatMessage,
  ChatSession,
} from "../types";

const createWelcomeMessage = (): ChatMessage => ({
  id: crypto.randomUUID(),
  role: "assistant",
  content:
    "👋 Hello! I'm ESDS AI.\n\nI can help you with:\n\n• Wallet Analysis\n• Token Scanner\n• Smart Contract Audit\n• Portfolio Analysis\n• Trading & DeFi\n\nHow can I help you today?",
  createdAt: new Date(),
});

const createSession = (
  title = "New Chat"
): ChatSession => ({
  id: crypto.randomUUID(),
  title,
  createdAt: new Date(),
  updatedAt: new Date(),
  pinned: false,
  messages: [createWelcomeMessage()],
});

const createInitialState = (): ChatState => {
  const session = createSession();

  return {
    sessions: [session],
    activeSessionId: session.id,
    isThinking: false,
    currentAgent: null,
    input: "",
    paymentRequired: false,
  };
};

export function useChat() {
  const [state, dispatch] = useReducer(
    chatReducer,
    undefined,
    createInitialState
  );

  // Hook untuk proses signature & API request AI
  const { signMessage } = useAISignature();
  
  /**
   * Load LocalStorage setelah mount
   */
  useEffect(() => {
    const stored = loadChatState();

    if (!stored) return;

    dispatch({
      type: "LOAD_SESSIONS",
      payload: stored.sessions,
    });

    if (stored.activeSessionId) {
      dispatch({
        type: "SELECT_SESSION",
        payload: stored.activeSessionId,
      });
    }

    dispatch({
      type: "SET_INPUT",
      payload: stored.input ?? "",
    });

    dispatch({
      type: "SET_AGENT",
      payload: stored.currentAgent ?? null,
    });
  }, []);

  /**
   * Auto Save
   */
  useEffect(() => {
    saveChatState(state);
  }, [state]);

  /**
   * Active Session
   */
  const activeSession = useMemo(() => {
    return (
      state.sessions.find(
        (session) =>
          session.id ===
          state.activeSessionId
      ) ?? null
    );
  }, [
    state.sessions,
    state.activeSessionId,
  ]);

  const messages =
    activeSession?.messages ?? [];

  /**
   * Session
   */
  const createNewChat = () => {
    dispatch({
      type: "CREATE_SESSION",
      payload: createSession(),
    });
  };

  const setActiveSessionId = (
    id: string
  ) => {
    dispatch({
      type: "SELECT_SESSION",
      payload: id,
    });
  };

  const renameSession = (
    sessionId: string,
    title: string
  ) => {
    dispatch({
      type: "RENAME_SESSION",
      payload: {
        sessionId,
        title,
      },
    });
  };

  const deleteSession = (
    sessionId: string
  ) => {
    dispatch({
      type: "DELETE_SESSION",
      payload: sessionId,
    });
  };

  const pinSession = (
    sessionId: string
  ) => {
    dispatch({
      type: "PIN_SESSION",
      payload: sessionId,
    });
  };

  const duplicateSession = (
    sessionId: string
  ) => {
    dispatch({
      type: "DUPLICATE_SESSION",
      payload: sessionId,
    });
  };

  const exportSession = (
    session: ChatSession
  ) => {
    const blob = new Blob(
      [
        JSON.stringify(
          session,
          null,
          2
        ),
      ],
      {
        type: "application/json",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download = `${session.title
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .toLowerCase()}.json`;

    a.click();

    URL.revokeObjectURL(url);
  };

  /**
   * Input
   */
  const setInput = (
    value: string
  ) => {
    dispatch({
      type: "SET_INPUT",
      payload: value,
    });
  };

  /**
   * Agent
   */
  const setCurrentAgent = (
    agent: AgentType | null
  ) => {
    dispatch({
      type: "SET_AGENT",
      payload: agent,
    });
  };

  /**
   * Helper Deteksi Auto Agent
   */
  function detectAgent(
    prompt: string,
    selected: AgentType | null
  ): AgentType {
    if (selected) {
      return selected;
    }

    const text =
      prompt.toLowerCase();

    const walletRegex =
      /0x[a-fA-F0-9]{40}/;

    if (walletRegex.test(prompt)) {
      if (
        text.includes("wallet") ||
        text.includes("portfolio") ||
        text.includes("holder") ||
        text.includes("address") ||
        text.includes("analyze")
      ) {
        return "wallet";
      }

      if (
        text.includes("contract") ||
        text.includes("audit") ||
        text.includes("bytecode") ||
        text.includes("source")
      ) {
        return "contract";
      }
    }

    if (
      text.includes("token") ||
      text.includes("price") ||
      text.includes("symbol")
    ) {
      return "token";
    }

    if (
      text.includes("trade") ||
      text.includes("swap") ||
      text.includes("buy") ||
      text.includes("sell")
    ) {
      return "trading";
    }

    if (
      text.includes("market") ||
      text.includes("btc") ||
      text.includes("eth")
    ) {
      return "market";
    }

    if (
      text.includes("portfolio")
    ) {
      return "portfolio";
    }

    return "default";
  }

  /**
   * Send
   */
  const handleSend = async (
    text?: string
  ) => {
    const message = (
      text ??
      state.input ??
      ""
    ).trim();

    if (!message) return;

    const sessionId =
      state.activeSessionId;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      createdAt: new Date(),
    };

    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sessionId,
        message: userMessage,
      },
    });

    dispatch({
      type: "CLEAR_INPUT",
    });

    const current =
      state.sessions.find(
        (s) => s.id === sessionId
      );

    if (
      current &&
      current.title === "New Chat"
    ) {
      renameSession(
        sessionId,
        message.substring(0, 35)
      );
    }

    dispatch({
      type: "SET_THINKING",
      payload: true,
    });

    const assistantId =
      crypto.randomUUID();

    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sessionId,
        message: {
          id: assistantId,
          role: "assistant",
          content: "",
          createdAt: new Date(),
        },
      },
    });

    try {
      const agent =
        detectAgent(
          message,
          state.currentAgent
        );
        
      console.log(
        "================================"
      );
      console.log(
        "[AI CLIENT]"
      );
      console.log(
        "Agent :",
        agent
      );
      console.log(
        "Prompt:",
        message
      );
      console.log(
        "================================"
      );

      // Sign wallet
      const auth = await signMessage();

      // Request AI
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: message,
          agent,
          wallet: auth.wallet,
          signature: auth.signature,
          timestamp: auth.timestamp,
        }),
      });

      const data = await res.json();
      console.log(
        "[AI RESPONSE]",
        data
      );

      // Tidak punya quota / credit
      if (res.status === 403) {
        dispatch({
          type: "SET_PAYMENT_REQUIRED",
          payload: true,
        });

        throw new Error(data.message);
      }

      if (!res.ok || !data.success) {
        throw new Error(data.message);
      }

      await streamText(data.message, {
        speed: 15,
        onChunk(content) {
          dispatch({
            type: "UPDATE_MESSAGE",
            payload: {
              sessionId,
              messageId: assistantId,
              content,
            },
          });
        },
      });
    } catch (error) {
      let text = "Unknown error.";

      if (error instanceof Error) {
        switch (error.message) {
          case "Wallet not connected.":
            text = "🔗 Please connect your wallet first.";
            break;

          case "User rejected the request.":
            text = "❌ Signature request rejected.";
            break;

          case "Wallet authentication is required.":
            text = "🔐 Wallet authentication failed.";
            break;

          default:
            if (
              error.message.includes("AI credits") ||
              error.message.includes("credits remaining") ||
              error.message.includes("No AI credits")
            ) {
              text =
                "💳 Your free AI messages have been used up. Please purchase more AI Credits.";
            } else {
              text = error.message;
            }
        }
      }

      dispatch({
        type: "UPDATE_MESSAGE",
        payload: {
          sessionId,
          messageId: assistantId,
          content: text,
        },
      });
    } finally {
      dispatch({
        type: "SET_THINKING",
        payload: false,
      });
    }
  };

  return {
    sessions: state.sessions,
    activeSessionId: state.activeSessionId,
    messages,

    input: state.input,

    currentAgent: state.currentAgent,

    isThinking: state.isThinking,

    paymentRequired: state.paymentRequired,

    createNewChat,
    setActiveSessionId,
    renameSession,
    deleteSession,

    pinSession,
    duplicateSession,
    exportSession,

    setInput,
    setCurrentAgent,

    closePaymentModal() {
      dispatch({
        type: "SET_PAYMENT_REQUIRED",
        payload: false,
      });
    },

    handleSend,
  };
}