import { GoogleGenAI } from "@google/genai";

import { buildPrompt } from "./promptBuilder";

import { ToolSchemas } from "./delora/schemas";

import {
  executeDeloraTool,
} from "./delora/executor";

import type {
  RegistryKey,
} from "./delora/registry";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const MODEL =
  process.env.GEMINI_MODEL ??
  "gemini-2.5-flash-lite";

interface AskGeminiOptions {
  prompt: string;

  context?: unknown;

  agent?: string | null;
}

export async function askGemini({
  prompt,
  context,
  agent,
}: AskGeminiOptions): Promise<string> {
  const input = buildPrompt({
    prompt,
    context,
    agent,
  });

  try {
    console.log("================================");
    console.log("ESDS AI");
    console.log("MODEL :", MODEL);
    console.log("================================");

    /**
     * FIRST REQUEST
     */

    const first =
      await ai.models.generateContent({
        model: MODEL,

        contents: input,

        config: {
          tools: [
            {
              functionDeclarations:
                ToolSchemas as unknown as any,
            },
          ],
        },
      });

    const candidate =
      first.candidates?.[0];

    if (!candidate) {
      return (
        first.text ??
        "No response generated."
      );
    }

    const toolCalls =
      candidate.content?.parts?.filter(
        (part) => part.functionCall
      ) ?? [];

    /**
     * Tidak ada function dipanggil
     */

    if (toolCalls.length === 0) {
      return (
        first.text ??
        "No response generated."
      );
    }

    /**
     * Execute Delora Tools
     */

    const toolResponses =
      await Promise.all(
        toolCalls.map(
          async (part) => {
            const call =
              part.functionCall!;

            console.log(
              "[DELORA TOOL]",
              call.name
            );

            const result =
              await executeDeloraTool(
                call.name as RegistryKey,
                (call.args ??
                  {}) as Record<
                  string,
                  unknown
                >
              );

            return {
              functionResponse: {
                name: call.name,

                response: result,
              },
            };
          }
        )
      );

    /**
     * SECOND REQUEST
     */

    const second =
      await ai.models.generateContent({
        model: MODEL,

        contents: [
          input,
          JSON.stringify(
            toolResponses
          ),
        ],
      });

    return (
      second.text ??
      "No response generated."
    );
  } catch (error) {
    console.error(
      "============= GEMINI ERROR ============="
    );

    console.error(error);

    if (error instanceof Error) {
      throw error;
    }

    throw new Error(
      "Failed to generate AI response."
    );
  }
}