import type {
  AgentType,
} from "../types";

import { DefaultAgent } from "../agents/DefaultAgent";
import { WalletAgent } from "../agents/WalletAgent";
import { TokenAgent } from "../agents/TokenAgent";
import { ContractAgent } from "../agents/ContractAgent";
import { MarketAgent } from "../agents/MarketAgent";
import { PortfolioAgent } from "../agents/PortfolioAgent";
import { TradingAgent } from "../agents/TradingAgent";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export interface AgentResult {
  text?: string;

  context?: unknown;
}

export interface Agent {
  execute(
    prompt: string
  ): Promise<AgentResult>;
}

type AgentConstructor =
  new () => Agent;

/* -------------------------------------------------------------------------- */
/*                                Agent Map                                   */
/* -------------------------------------------------------------------------- */

const AGENTS: Record<
  AgentType,
  AgentConstructor
> = {
  default: DefaultAgent,

  wallet: WalletAgent,

  token: TokenAgent,

  contract: ContractAgent,

  market: MarketAgent,

  portfolio: PortfolioAgent,

  trading: TradingAgent,
};

/* -------------------------------------------------------------------------- */
/*                               Type Guard                                   */
/* -------------------------------------------------------------------------- */

function isAgentType(
  value: unknown
): value is AgentType {
  return (
    typeof value === "string" &&
    value in AGENTS
  );
}

/* -------------------------------------------------------------------------- */
/*                               Agent Router                                 */
/* -------------------------------------------------------------------------- */

export async function runAgent(
  agent: AgentType | string | null | undefined,
  prompt: string
): Promise<AgentResult> {
  const SelectedAgent =
    isAgentType(agent)
      ? AGENTS[agent]
      : DefaultAgent;

  console.log(
    "================================"
  );

  console.log(
    "[AgentRouter]"
  );

  console.log(
    "Agent :",
    isAgentType(agent)
      ? agent
      : "default"
  );

  try {
    const instance =
      new SelectedAgent();

    const result =
      await instance.execute(
        prompt
      );

    console.log(
      "Context :",
      result.context
    );

    console.log(
      "================================"
    );

    return {
      text:
        result.text ??
        "",

      context:
        result.context ??
        null,
    };
  } catch (error) {
    console.error(
      "================================"
    );

    console.error(
      "[AgentRouter Error]"
    );

    console.error(error);

    console.error(
      "================================"
    );

    return {
      text:
        error instanceof Error
          ? error.message
          : "Failed to execute AI agent.",

      context: null,
    };
  }
}

/* -------------------------------------------------------------------------- */
/*                                   Export                                   */
/* -------------------------------------------------------------------------- */

export default runAgent;