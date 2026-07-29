import { BaseAgent } from "./BaseAgent";

import type {
  AgentResult,
} from "../services/agentRouter";

export class ContractAgent
  implements BaseAgent
{
  async execute(
    prompt: string
  ): Promise<AgentResult> {
    return {
      context: {
        type: "contract",

        prompt,

        supported: false,

        message:
          "Smart Contract Analysis is not implemented yet.",

        capabilities: [
          "Contract verification",
          "ABI inspection",
          "Security analysis",
          "Bytecode inspection",
          "Ownership analysis",
          "Proxy detection",
        ],
      },
    };
  }
}