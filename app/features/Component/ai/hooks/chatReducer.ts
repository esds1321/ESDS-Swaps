import type {
  AgentType,
  ChatMessage,
  ChatSession,
} from "../types";

/* -------------------------------------------------------------------------- */
/*                                  State                                     */
/* -------------------------------------------------------------------------- */

export interface ChatState {
  sessions: ChatSession[];

  activeSessionId: string;

  currentAgent: AgentType | null;

  isThinking: boolean;

  input: string;

  paymentRequired: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                  Actions                                   */
/* -------------------------------------------------------------------------- */

export type ChatAction =

    | {
    type: "SET_PAYMENT_REQUIRED";
    payload: boolean;
  }
   
  
  | {
      type: "CREATE_SESSION";
      payload: ChatSession;
    }
  | {
      type: "LOAD_SESSIONS";
      payload: ChatSession[];
    }
  | {
      type: "SELECT_SESSION";
      payload: string;
    }
  | {
      type: "DELETE_SESSION";
      payload: string;
    }
  | {
      type: "RENAME_SESSION";
      payload: {
        sessionId: string;
        title: string;
      };
    }
  | {
      type: "PIN_SESSION";
      payload: string;
    }
  | {
      type: "DUPLICATE_SESSION";
      payload: string;
    }
  | {
      type: "ADD_MESSAGE";
      payload: {
        sessionId: string;
        message: ChatMessage;
      };
    }
  | {
      type: "UPDATE_MESSAGE";
      payload: {
        sessionId: string;
        messageId: string;
        content: string;
      };
    }
  | {
      type: "REMOVE_MESSAGE";
      payload: {
        sessionId: string;
        messageId: string;
      };
    }
  | {
      type: "SET_INPUT";
      payload: string;
    }
  | {
      type: "CLEAR_INPUT";
    }
  | {
      type: "SET_AGENT";
      payload: AgentType | null;
    }
  | {
      type: "SET_THINKING";
      payload: boolean;
    }
  | {
      type: "CLEAR_ALL";
    };

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

function touch(
  session: ChatSession
): ChatSession {
  return {
    ...session,
    updatedAt: new Date(),
  };
}

function updateSession(
  sessions: ChatSession[],
  sessionId: string,
  updater: (
    session: ChatSession
  ) => ChatSession
): ChatSession[] {
  return sessions.map((session) =>
    session.id === sessionId
      ? updater(touch(session))
      : session
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Reducer                                   */
/* -------------------------------------------------------------------------- */

export function chatReducer(
  state: ChatState,
  action: ChatAction
): ChatState {
  switch (action.type) {


     case "SET_PAYMENT_REQUIRED":
  return {
    ...state,
    paymentRequired: action.payload,
  };

    case "CREATE_SESSION":
      return {
        ...state,

        sessions: [
          action.payload,
          ...state.sessions,
        ],

        activeSessionId:
          action.payload.id,
      };

    case "LOAD_SESSIONS":
      return {
        ...state,

        sessions: action.payload,

        activeSessionId:
          action.payload.find(
            (s) =>
              s.id ===
              state.activeSessionId
          )?.id ??
          action.payload[0]?.id ??
          "",
      };

    case "SELECT_SESSION":
      return {
        ...state,

        activeSessionId:
          action.payload,
      };

    case "DELETE_SESSION": {
      const sessions =
        state.sessions.filter(
          (session) =>
            session.id !==
            action.payload
        );

      return {
        ...state,

        sessions,

        activeSessionId:
          state.activeSessionId ===
          action.payload
            ? sessions[0]?.id ?? ""
            : state.activeSessionId,
      };
    }

    case "RENAME_SESSION":
      return {
        ...state,

        sessions: updateSession(
          state.sessions,
          action.payload.sessionId,
          (session) => ({
            ...session,

            title:
              action.payload.title,
          })
        ),
      };

    case "PIN_SESSION":
      return {
        ...state,

        sessions: updateSession(
          state.sessions,
          action.payload,
          (session) => ({
            ...session,

            pinned:
              !session.pinned,
          })
        ),
      };

    case "DUPLICATE_SESSION": {
      const source =
        state.sessions.find(
          (s) =>
            s.id === action.payload
        );

      if (!source) {
        return state;
      }

      const copy: ChatSession = {
        ...source,

        id: crypto.randomUUID(),

        title:
          source.title + " (Copy)",

        createdAt: new Date(),

        updatedAt: new Date(),

        pinned: false,

        messages:
          source.messages.map(
            (message) => ({
              ...message,

              id: crypto.randomUUID(),

              createdAt:
                new Date(),
            })
          ),
      };

      return {
        ...state,

        sessions: [
          copy,
          ...state.sessions,
        ],

        activeSessionId:
          copy.id,
      };
    }

    case "ADD_MESSAGE":
      return {
        ...state,

        sessions: updateSession(
          state.sessions,
          action.payload.sessionId,
          (session) => ({
            ...session,

            messages: [
              ...session.messages,
              action.payload.message,
            ],
          })
        ),
      };

    case "UPDATE_MESSAGE":
      return {
        ...state,

        sessions: updateSession(
          state.sessions,
          action.payload.sessionId,
          (session) => ({
            ...session,

            messages:
              session.messages.map(
                (message) =>
                  message.id ===
                  action.payload
                    .messageId
                    ? {
                        ...message,

                        content:
                          action
                            .payload
                            .content,
                      }
                    : message
              ),
          })
        ),
      };

    case "REMOVE_MESSAGE":
      return {
        ...state,

        sessions: updateSession(
          state.sessions,
          action.payload.sessionId,
          (session) => ({
            ...session,

            messages:
              session.messages.filter(
                (message) =>
                  message.id !==
                  action.payload
                    .messageId
              ),
          })
        ),
      };

    case "SET_INPUT":
      return {
        ...state,

        input: action.payload,
      };

    case "CLEAR_INPUT":
      return {
        ...state,

        input: "",
      };

    case "SET_AGENT":
      return {
        ...state,

        currentAgent:
          action.payload,
      };

    case "SET_THINKING":
      return {
        ...state,

        isThinking:
          action.payload,
      };

    case "CLEAR_ALL":
      return {
        sessions: [],

        activeSessionId: "",

        currentAgent: null,

        isThinking: false,

        input: "",

        paymentRequired: false,
      };

    default:
      return state;
  }
}