import { AgentResult } from "../services/agentRouter";

export interface BaseAgent {
  execute(
    prompt: string
  ): Promise<AgentResult>;
}