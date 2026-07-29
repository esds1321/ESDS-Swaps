/* -------------------------------------------------------------------------- */
/*                                Chat Types                                  */
/* -------------------------------------------------------------------------- */

export type MessageRole =
  | "user"
  | "assistant"
  | "system";

/* -------------------------------------------------------------------------- */
/*                                AI Agents                                   */
/* -------------------------------------------------------------------------- */

export type AgentType =
  | "default"
  | "wallet"
  | "token"
  | "contract"
  | "market"
  | "portfolio"
  | "trading";

/* -------------------------------------------------------------------------- */
/*                              Chat Attachment                               */
/* -------------------------------------------------------------------------- */

export interface ChatAttachment {
  id: string;

  name: string;

  type: string;

  size: number;

  url?: string;
}

/* -------------------------------------------------------------------------- */
/*                               Chat Message                                 */
/* -------------------------------------------------------------------------- */

export interface ChatMessage {
  id: string;

  role: MessageRole;

  content: string;

  createdAt: Date;

  attachments?: ChatAttachment[];

  streaming?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                               Chat Session                                 */
/* -------------------------------------------------------------------------- */

export interface ChatSession {
  id: string;

  title: string;

  messages: ChatMessage[];

  createdAt: Date;

  updatedAt: Date;

  pinned?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                Agent Info                                  */
/* -------------------------------------------------------------------------- */

export interface AgentInfo {
  id: AgentType;

  name: string;

  icon: string;

  placeholder: string;

  prompt: string;

  description: string;
}

/* -------------------------------------------------------------------------- */
/*                                AI Intent                                   */
/* -------------------------------------------------------------------------- */

export type AIIntent =
  | "price"
  | "quote"
  | "swap"
  | "wallet"
  | "token"
  | "portfolio"
  | "market"
  | "contract"
  | "chains"
  | "bridge"
  | "pool"
  | "route"
  | "approve"
  | "unknown";

/* -------------------------------------------------------------------------- */
/*                               AI Entities                                  */
/* -------------------------------------------------------------------------- */

export interface IntentEntities {
  symbol?: string;

  address?: string;

  chain?: string;

  fromToken?: string;

  toToken?: string;

  amount?: string;
}

/* -------------------------------------------------------------------------- */
/*                              Intent Result                                 */
/* -------------------------------------------------------------------------- */

export interface IntentResult {
  intent: AIIntent;

  confidence?: number;

  symbol?: string;

  address?: string;

  chain?: string;

  fromToken?: string;

  toToken?: string;

  amount?: string;

  entities?: IntentEntities;
}