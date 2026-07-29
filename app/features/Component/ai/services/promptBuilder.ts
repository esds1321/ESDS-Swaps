import type {
  AIIntent,
} from "../types";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface BuildPromptOptions {
  prompt: string;
  context?: unknown;
  agent?: string | null;
  intent?: AIIntent | null;
}

/* -------------------------------------------------------------------------- */
/* System Prompt                                                              */
/* -------------------------------------------------------------------------- */

const SYSTEM_PROMPT = `
You are ESDS AI.

You are a Web3 assistant.

Rules:

- Use ONLY the provided context.
- Never invent blockchain data.
- Never estimate balances or prices.
- Answer in the user's language.
- Keep answers short and direct.
- Use Markdown.
- Do not repeat raw JSON.
- Summarize first, then explain only if necessary.

Wallet report format:

- Wallet Address
- Portfolio Value
- Wallet Score
- Risk Level
- Networks
- Assets
- Protocols
- Top Holdings
- Key Insights
- Activity
- Recommendations

If a field is unavailable, say "Unavailable".
`.trim();

/* -------------------------------------------------------------------------- */
/* Build Prompt                                                               */
/* -------------------------------------------------------------------------- */

export function buildPrompt({
  prompt,
  context,
  agent,
  intent,
}: BuildPromptOptions): string {

  const sections: string[] = [
    SYSTEM_PROMPT,
  ];

  if (agent) {
    sections.push(
      `Agent: ${agent}`
    );
  }

  if (intent) {
    sections.push(
      `Intent: ${intent}`
    );
  }

  if (context) {
    sections.push(
      [
        "Context",
        "```json",
        JSON.stringify(
          context,
          null,
          2
        ),
        "```",
      ].join("\n")
    );
  }

  sections.push(
    `User: ${prompt}`
  );

  sections.push(`
Respond using this structure.

# Wallet Analysis

## Wallet
- Address
- Portfolio Value
- Wallet Score
- Risk Level

## Portfolio
- Networks
- Assets
- Protocols
- Top Holdings

## Insights

## Activity

## Recommendations

Keep the response under 300 words.
Do not explain every field unless asked.
Do not repeat the context.
`.trim());

  return sections.join("\n\n");
}