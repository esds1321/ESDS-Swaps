import { BaseAgent } from "./BaseAgent";

import type {
  AgentResult,
} from "../services/agentRouter";

import {
  getChains,
  getTools,
} from "../services/delora";

export class DefaultAgent
  implements BaseAgent
{
  async execute(
    prompt: string
  ): Promise<AgentResult> {
    try {
      const [chains, tools] =
        await Promise.all([
          getChains(),
          getTools(),
        ]);

      return {
        context: {
          agent: "default",

          prompt,

          chains,

          tools,
        },
      };
    } catch (error) {
      console.error(
        "[DefaultAgent]",
        error
      );

      return {
        context: {
          agent: "default",

          prompt,

          chains: [],

          tools: [],

          error:
            error instanceof Error
              ? error.message
              : "Unknown error",
        },
      };
    }
  }
}