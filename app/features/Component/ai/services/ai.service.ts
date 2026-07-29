export interface AskAIOptions {
  agent?: string | null;
  context?: unknown;

  wallet: `0x${string}`;

  signature: `0x${string}`;

  timestamp: number;
}

interface AIResponse {
  success: boolean;
  message: string;
  error?: string;
}

export async function askAI(
  prompt: string,
  options: AskAIOptions
): Promise<string> {
  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    60000
  );

  try {
    const response = await fetch(
      "/api/ai",
      {
        method: "POST",

        signal: controller.signal,

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          prompt,

          agent:
            options.agent ?? null,

          context:
            options.context ?? null,

          wallet:
            options.wallet,

          signature:
            options.signature,

          timestamp:
            options.timestamp,
        }),
      }
    );

    const data =
      (await response.json()) as AIResponse;

    if (!response.ok) {
      throw new Error(
        data.error ??
          data.message ??
          "AI request failed."
      );
    }

    if (!data.success) {
      throw new Error(
        data.error ??
          data.message ??
          "AI request failed."
      );
    }

    return data.message;

  } catch (error) {

    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      throw new Error(
        "AI request timeout."
      );
    }

    if (error instanceof Error) {
      throw error;
    }

    throw new Error(
      "Unknown AI error."
    );

  } finally {

    clearTimeout(timeout);

  }
}

export default {
  askAI,
};