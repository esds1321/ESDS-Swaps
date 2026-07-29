export interface Agent {
  execute(prompt: string): Promise<string>;
}