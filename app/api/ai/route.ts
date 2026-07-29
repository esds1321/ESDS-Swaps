import { NextResponse } from "next/server";
import { runAgent } from "@/app/features/Component/ai/services/agentRouter";

import {
  remainingCredits,
  consumeCredit,
} from "@/app/features/Component/ai/server/aiContract";

import {
  verifyWalletSignature,
} from "@/app/features/Component/ai/server/verifySignature";

import {
  hasFreeQuota,
  consumeFreeQuota,
} from "@/app/features/Component/ai/server/freeQuota";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

interface AIRequest {

  prompt?: string;

  agent?: string | null;

  context?: unknown;

  wallet?: `0x${string}`;

  signature?: `0x${string}`;

  timestamp?: number;

}

interface AIResponse {

  success: boolean;

  message: string;

  context?: unknown;

}

/* -------------------------------------------------------------------------- */
/* Context Sanitizer                                                          */
/* -------------------------------------------------------------------------- */

function sanitizeContext(
  value: any,
  depth = 0
): any {

  if (depth > 4) {

    return "[Deep Object]";

  }

  if (
    value === null ||
    typeof value !== "object"
  ) {

    return value;

  }

  if (
    Array.isArray(value)
  ) {

    return value

      .slice(0, 10)

      .map(
        item =>
          sanitizeContext(
            item,
            depth + 1
          )
      );

  }

  const cleaned: Record<
    string,
    unknown
  > = {};

  for (const key in value) {

    if (
      !Object.prototype.hasOwnProperty.call(
        value,
        key
      )
    ) {

      continue;

    }

    const lower =
      key.toLowerCase();

    if (

      [
        "abi",
        "bytecode",
        "sourcecode",
        "source_code",
        "logs",
        "transactions",
        "raw_logs",
      ].includes(
        lower
      )

    ) {

      cleaned[key] =
        "[Omitted]";

      continue;

    }

    const current =
      value[key];

    if (

      typeof current ===
        "string" &&

      current.length >
        1000

    ) {

      cleaned[key] =
        current.slice(
          0,
          1000
        ) +
        "...";

      continue;

    }

    cleaned[key] =
      sanitizeContext(
        current,
        depth + 1
      );

  }

  return cleaned;

}

/* -------------------------------------------------------------------------- */
/* LLM                                                                        */
/* -------------------------------------------------------------------------- */

async function callLLM(

  prompt: string,

  agent: string | null,

  context: unknown

): Promise<string> {

  const apiKey =
    process.env.LLM_API_KEY ??
    "";

  if (!apiKey) {

    throw new Error(
      "LLM_API_KEY is missing."
    );

  }

  let baseUrl =
    process.env.LLM_BASE_URL ??
    "https://api.groq.com/openai/v1";

  let model =
    process.env.LLM_MODEL ??
    "llama-3.3-70b-versatile";

  try {

    new URL(baseUrl);

  } catch {

    baseUrl =
      "https://api.groq.com/openai/v1";

  }

  if (

    model.includes(
      "llama3"
    ) ||

    model.includes(
      "3.1"
    )

  ) {

    model =
      "llama-3.3-70b-versatile";

  }

  const endpoint =
    `${baseUrl.replace(/\/$/, "")}/chat/completions`;

  let systemInstruction = `
You are ESDS AI.

Use ONLY the provided context.

Rules:

- Never invent information.
- Never assume missing data.
- Never explain your reasoning.
- Never start with "Based on the provided context".
- Never write introductions.
- Never write conclusions.
- Never repeat the wallet address.
- Never use filler text.
- Keep responses concise.
- Maximum 180 words.
- Prefer bullet points.
- If data does not exist, say "None".
- Use only information found in the context.
`;

  if (agent) {

    systemInstruction += `

Current Agent:
${agent}
`;

  }

  if (agent === "wallet") {

    systemInstruction += `

Wallet Response Format

Wallet
- Value
- Score
- Risk

Chains
- List every detected chain.

Top Holdings
- Symbol
- USD Value

Activity
- Level
- Investor Type

Insights
- Maximum 3 bullets.

Recommendations
- Maximum 3 bullets.

Never explain the analysis.
Never create paragraphs.
Return only the report.
`;

  }

  const cleanedContext =
    context
      ? sanitizeContext(
          context
        )
      : null;

  let formattedContext = "";

  if (cleanedContext) {

    formattedContext =
      JSON.stringify(
        cleanedContext,
        null,
        2
      );

    if (

      formattedContext.length >
      20000

    ) {

      formattedContext =
        formattedContext.slice(
          0,
          20000
        ) +
        "\n...[Truncated]";

    }

  }
    const finalPrompt = `
Context

${formattedContext}

User Request

${prompt}

Instructions

Return ONLY the final answer.

Do not explain how you analyzed.

Do not mention "provided context".

Do not repeat the wallet address.

Keep the answer under 180 words.

Use bullet points whenever possible.
`.trim();

  const response =
    await fetch(
      endpoint,
      {
        method: "POST",

        headers: {

          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${apiKey}`,

        },

        body: JSON.stringify({

          model,

          messages: [

            {

              role: "system",

              content:
                systemInstruction,

            },

            {

              role: "user",

              content:
                finalPrompt,

            },

          ],

          temperature: 0,

          max_tokens: 350,

          top_p: 1,

          frequency_penalty: 0,

          presence_penalty: 0,

        }),

      }
    );

  if (
    !response.ok
  ) {

    const errorText =
      await response.text();

    throw new Error(
      `LLM Error (${response.status}): ${errorText}`
    );

  }

  const data =
    await response.json();

  const text =
    data?.choices?.[0]
      ?.message?.content
      ?.trim();

  if (!text) {

    throw new Error(
      "LLM returned empty response."
    );

  }

  return text;

}

/* -------------------------------------------------------------------------- */
/* POST                                                                       */
/* -------------------------------------------------------------------------- */

export async function POST(
  request: Request
) {

  try {

    const body =
      (await request.json()) as AIRequest;

    const prompt =
      body.prompt?.trim() ??
      "";

    const agent =
      body.agent ?? null;

    const wallet =
      body.wallet;

    const signature =
      body.signature;

    const timestamp =
      body.timestamp;

    if (!prompt) {

      return NextResponse.json<AIResponse>(
        {

          success: false,

          message:
            "Prompt is required.",

        },
        {
          status: 400,
        }
      );

    }

    if (

      !wallet ||

      !signature ||

      !timestamp

    ) {

      return NextResponse.json<AIResponse>(
        {

          success: false,

          message:
            "Wallet authentication is required.",

        },
        {
          status: 401,
        }
      );

    }

    console.log(
      "======================================"
    );

    console.log(
      "ESDS AI REQUEST"
    );

    console.table({

      Wallet:
        wallet,

      Agent:
        agent,

    });

    console.log(
      "======================================"
    );

    const verified =
      await verifyWalletSignature({

        wallet,

        signature,

        timestamp,

      });

    if (!verified) {

      return NextResponse.json<AIResponse>(
        {

          success: false,

          message:
            "Invalid wallet signature.",

        },
        {
          status: 401,
        }
      );

    }

    let useFreeQuota =
      false;

    if (
      await hasFreeQuota(
        wallet
      )
    ) {

      useFreeQuota =
        true;

    } else {

      const credits =
        await remainingCredits(
          wallet
        );

      if (
        credits <= 0
      ) {

        return NextResponse.json(
          {

            success: false,

            message:
              "No AI credits remaining.",

          },
          {
            status: 403,
          }
        );

      }

    }

    const result =
      await runAgent(
        agent,
        prompt
      );

    const context =
      result.context ??
      null;

    let message =
      result.text?.trim() ??
      "";

    if (!message) {

      message =
        await callLLM(
          prompt,
          agent,
          context
        );

    }
    if (!message) {
  message = await callLLM(
    prompt,
    agent,
    context
  );
}
    /* ------------------------------------------------------------------ */
    /* Consume Credit                                                     */
    /* ------------------------------------------------------------------ */

    if (useFreeQuota) {

      const remaining =
        await consumeFreeQuota(
          wallet
        );

      console.log(
        "Free quota remaining :",
        remaining
      );

    } else {

      await consumeCredit(
        wallet,
        1
      );

    }

    /* ------------------------------------------------------------------ */
    /* Success Log                                                        */
    /* ------------------------------------------------------------------ */

    console.log(
      "======================================"
    );

    console.log(
      "ESDS AI RESPONSE"
    );

    console.table({

      Agent:
        agent,

      Wallet:
        wallet,

      Success:
        true,

      CreditsUsed:
        1,

      ResponseLength:
        message.length,

    });

    console.log(
      "======================================"
    );

    /* ------------------------------------------------------------------ */
    /* Response                                                           */
    /* ------------------------------------------------------------------ */

    return NextResponse.json<AIResponse>({

      success: true,

      message,

      context,

    });

  } catch (error) {

    console.error(
      "======================================"
    );

    console.error(
      "ESDS AI ERROR"
    );

    console.error(
      error
    );

    console.error(
      "======================================"
    );

    const message =

      error instanceof Error

        ? error.message

        : "Unknown AI error.";

    return NextResponse.json<AIResponse>(
      {

        success: false,

        message,

      },
      {

        status: 500,

      }
    );

  }

}