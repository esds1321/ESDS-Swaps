import type {
  ChatState,
} from "../hooks/chatReducer";

import type {
  ChatMessage,
  ChatSession,
} from "../types";

const STORAGE_KEY =
  "esds-ai-chat";

/* -------------------------------------------------------------------------- */
/*                                   Save                                     */
/* -------------------------------------------------------------------------- */

export function saveChatState(
  state: ChatState
): void {
  try {
    if (
      state.sessions.length === 0
    ) {
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch (error) {
    console.error(
      "[ChatStorage] Save failed",
      error
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                   Load                                     */
/* -------------------------------------------------------------------------- */

export function loadChatState():
  | ChatState
  | null {
  try {
    const raw =
      localStorage.getItem(
        STORAGE_KEY
      );

    if (!raw) {
      return null;
    }

    const parsed =
      JSON.parse(raw) as Partial<ChatState>;

    if (
      !parsed.sessions ||
      !Array.isArray(parsed.sessions)
    ) {
      return null;
    }

    const sessions =
      parsed.sessions.map(
        restoreSession
      );

    let activeSessionId =
      parsed.activeSessionId ?? "";

    const exists =
      sessions.some(
        (session) =>
          session.id ===
          activeSessionId
      );

    if (!exists) {
      activeSessionId =
        sessions[0]?.id ?? "";
    }

    return {
      sessions,

      activeSessionId,

      isThinking: false,

      currentAgent:
        parsed.currentAgent ??
        null,

      paymentRequired:
        parsed.paymentRequired ?? false,

      input:
        parsed.input ?? "",
    };
  } catch (error) {
    console.error(
      "[ChatStorage] Load failed",
      error
    );

    return null;
  }
}

/* -------------------------------------------------------------------------- */
/*                                   Clear                                    */
/* -------------------------------------------------------------------------- */

export function clearChatState(): void {
  try {
    localStorage.removeItem(
      STORAGE_KEY
    );
  } catch (error) {
    console.error(
      "[ChatStorage] Clear failed",
      error
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                              Restore Helpers                               */
/* -------------------------------------------------------------------------- */

function restoreSession(
  session: Partial<ChatSession>
): ChatSession {
  return {
    id:
      session.id ??
      crypto.randomUUID(),

    title:
      typeof session.title ===
      "string"
        ? session.title
        : "New Chat",

    pinned:
      session.pinned ?? false,

    createdAt: new Date(
      session.createdAt ??
        Date.now()
    ),

    updatedAt: new Date(
      session.updatedAt ??
        Date.now()
    ),

    messages: Array.isArray(
      session.messages
    )
      ? session.messages.map(
          restoreMessage
        )
      : [],
  };
}

function restoreMessage(
  message: Partial<ChatMessage>
): ChatMessage {
  return {
    id:
      message.id ??
      crypto.randomUUID(),

    role:
      message.role ??
      "assistant",

    content:
      typeof message.content ===
      "string"
        ? message.content
        : "",

    createdAt: new Date(
      message.createdAt ??
        Date.now()
    ),

    attachments:
      message.attachments ?? [],

    streaming:
      message.streaming ??
      false,
  };
}