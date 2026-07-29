# AI Coding Agent Instructions

## Project Overview
- This is a Next.js 16 app using the App Router.
- The app is a crypto swap interface built with `wagmi`, `viem`, `@rainbow-me/rainbowkit`, `@tanstack/react-query`, `zustand`, and Tailwind-based UI components.
- Interactive UI and blockchain state are handled in client components and hooks under `app/features/Component`.

## Key Commands
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

## Important Paths and Patterns
- `app/page.tsx`: landing page composition of marketing sections.
- `app/swap/page.tsx`, `app/test-chain/page.tsx`: app routes.
- `app/providers/Web3Provider.tsx`: global wrappers for Wagmi, RainbowKit, and React Query.
- `app/features/Component`: main UI and logic for swap flows, landing pages, and layout.
- `app/features/Component/hooks`: reusable client hooks for wallet, token, quote, swap, network, and validation logic.
- `app/features/Component/services`: network/service integration code (tokens, quotes, swaps, gas/price data, allowance checks).
- `app/configs/chains.ts` and `app/configs/tokens.ts`: chain and token configuration used by the swap UI.
- `app/store`: Zustand stores for app state.
- `app/types`: TypeScript models for chain, token, quote, and other domain data.
- `lib/`: reusable shared utilities and wallet/Wagmi setup.

## Conventions
- Most UI and stateful files are client components; see the `"use client"` directive at the top of many files.
- Use the `@/` path alias for imports.
- Keep TypeScript `strict`-safe patterns and preserve existing component boundaries.
- `app/features/Component/Swaps` contains the swap flow UI, including token selection, route preview, settings, and transaction actions.
- Styling uses Tailwind CSS plus shadcn-style primitives under `app/features/Component/Swaps/ui`.

## Helpful Guidance for Agents
- Prioritize making changes inside the established `features`/`hooks`/`services` structure rather than introducing new global patterns.
- Do not convert client-side logic into server components without careful review of `use client` requirements.
- When updating functionality, check nearby hooks and service helpers first; much of the swap logic is abstracted there.
- Use `npm run lint` to validate formatting and TypeScript after edits.

## Notes
- There is no existing custom GitHub Copilot instructions file in this repository.
- The `README.md` is a generic Next.js starter README and should not be treated as authoritative for repo-specific business logic.
