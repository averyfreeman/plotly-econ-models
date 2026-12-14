# Economic Policy Scenario Lab (`plotly-econ-models`)

An independent Next.js 16 + Chakra UI v3 + Plotly.js web application for exploring how U.S. economic and healthcare policies affect working-family purchasing power, economic output, stakeholder incentives, and public finances against explicit baselines.

## What's Inside

### Economic Policy Chapters (1–7)
Interactive scenario models grounded in [`src/data/policy-model.ts`](./src/data/policy-model.ts), [`src/data/scenarios.json`](./src/data/scenarios.json), and [`CONTEXT.md`](./CONTEXT.md):
- **Chapter 1** (`/policies/initial-taxation-recapturing`) — Tax restoration & Treasury financing
- **Chapter 2** (`/policies/tariff-reform`) — Tariff reform & domestic price-level effects
- **Chapter 3** (`/policies/housing-supply`) — Federal housing capital & zoning scenarios (see [`HOUSING_RESOURCES.md`](./HOUSING_RESOURCES.md))
- **Chapter 4** (`/policies/retail-payments`) — Lower-fee retail payment competition
- **Chapter 5** (`/policies/meatpacking-competition`) — Public entry in concentrated meatpacking markets
- **Chapter 6** (`/policies/stock-buybacks`) — Stock buyback restrictions & redirected corporate cash
- **Chapter 7** (`/policies/public-education`) — Public K-12 & tuition-relief investments
- **Policy Glossary** (`/glossary`) & **Model Demo** (`/demo`)

### Healthcare Market Utility Section (`/healthcare`, Ideas 01–10)
Ten interactive policy modules in [`src/data/healthcare-model.ts`](./src/data/healthcare-model.ts) and [`app/healthcare/`](./app/healthcare/) examining how to replace U.S. healthcare complexity with regulated returns, efficiency sharing, innovation contracts, and a declining transition dividend.

- **Synthesis:** [`docs/healthcare-refined.md`](./docs/healthcare-refined.md) *(refined from [`docs/healthcare-raw.md`](./docs/healthcare-raw.md))*
- **Idea Modules:**
  1. [Idea 01 — All-Payer National Payment Framework & Abolishing Provider Networks](./docs/healthcare-idea_01.md) (`/healthcare/idea-01`)
  2. [Idea 02 — Insurance as a Regulated Financial Utility](./docs/healthcare-idea_02.md) (`/healthcare/idea-02`)
  3. [Idea 03 — Canonical Bundled Prices Replacing Confidential Chargemasters](./docs/healthcare-idea_03.md) (`/healthcare/idea-03`)
  4. [Idea 04 — Separating Clinical Coding from Revenue Optimization](./docs/healthcare-idea_04.md) (`/healthcare/idea-04`)
  5. [Idea 05 — Tiered National Prior Authorization & Deemed-Approval Rule](./docs/healthcare-idea_05.md) (`/healthcare/idea-05`)
  6. [Idea 06 — Transparent PBM Fees & Performance Arbitrage](./docs/healthcare-idea_06.md) (`/healthcare/idea-06`)
  7. [Idea 07 — Pharmaceutical Innovation Annuities](./docs/healthcare-idea_07.md) (`/healthcare/idea-07`)
  8. [Idea 08 — Federal Therapeutic Discovery Prizes for Off-Patent Drug Repurposing](./docs/healthcare-idea_08.md) (`/healthcare/idea-08`)
  9. [Idea 09 — Productive Healthcare Capital Markets](./docs/healthcare-idea_09.md) (`/healthcare/idea-09`)
  10. [Idea 10 — Declining Transition Dividend ("Buying Out the Complexity")](./docs/healthcare-idea_10.md) (`/healthcare/idea-10`)

## Modeling Standards

See [`AGENTS.md`](./AGENTS.md) and [`CONTEXT.md`](./CONTEXT.md). Every model:
- Compares policies against an explicit baseline with consistent units and price years (`2024` or `2026` dollars).
- Identifies the modeled household group (using the lower 60% of U.S. households by income—78M households—as an explicit income proxy when net-worth-ranked data is unavailable).
- Distinguishes cited evidence from illustrative scenario assumptions and shows losses, transition costs, and fiscal outlays alongside gains.
- Keeps single-patient, single-episode, and single-borrower examples strictly separate from population-wide household averages and avoids double-counting.

## Start the App

```sh
corepack pnpm install
corepack pnpm dev
```

## Verify or Build

```sh
corepack pnpm test
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm build
corepack pnpm start
```

## Stack

- **Next.js 16** (App Router, React 19, TypeScript) using Webpack for Chakra Emotion hydration compatibility.
- **Chakra UI v3** (`@chakra-ui/react`, `@emotion/react`, `next-themes`) for layout and dark/light theming.
- **Plotly.js** via `react-plotly.js` loaded client-side through [`src/components/responsive-chart.tsx`](./src/components/responsive-chart.tsx).
- `pnpm-workspace.yaml` blocks the transitive `es5-ext` postinstall script.
