# Idea 10 — Declining Transition Dividend ("Buying Out the Complexity")

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_09.md`](./healthcare-idea_09.md)*

## Policy Question

Because hundreds of billions of dollars in enterprise value, debt, software, and employment are tied to today's complex healthcare billing and intermediary arrangements, how can a **declining transition dividend** share simplification savings across households, government, displaced workers, and incumbents so reform is politically and financially achievable?

## Current Baseline & Sourced Evidence

- **Scale of entrenched administrative economy:** With U.S. health spending at **$5.3 trillion** (CMS, 2024) and administrative spending estimated at **15%–25%** (JAMA review), hundreds of billions of dollars in corporate valuation, credit obligations, revenue-cycle software, PBM equity, and billing-department payroll depend on the status quo.
- **Political-economy failure mode:** Proposals that announce *"we are eliminating your business model next January"* trigger an extraordinarily well-financed veto coalition and risk abrupt employment and credit shocks.

## Proposed Mechanism & Profit Substitution

- **Explicitly budget a multi-year, declining transition dividend** funded directly out of verified simplification savings (illustrative pool: **$250 billion/year** in steady-state administrative and pricing simplification savings, phased in over time):

| Allocation Category | Year 1–3 Illustrative Share | Trajectory (Years 4–10) |
| :--- | :---: | :--- |
| **Consumers & Employers** | **40%** | Rises steadily as incumbent transition payments taper toward 0% |
| **Government (Fiscal Relief)** | **20%** | Rises modestly as transition payments sunset |
| **Provider Compensation Transition** | **15%** | Declines linearly to 0% over the transition window |
| **Insurer & PBM Transition Payments** | **15%** | Declines linearly to 0% over the transition window |
| **Healthcare Innovation Fund** | **10%** | Sustained to seed discovery prizes & clinical-data infrastructure |

- **Workforce & credit stabilization:** Part of the transition pool funds **guaranteed retraining and wage-bridge support** for revenue-cycle, coding, PBM, and insurer administrative workers, while giving lenders and shareholders a predictable glide path to reprice assets without sudden debt impairment.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Working-family purchasing power (lower 60% income proxy, 2024 dollars):** In Year 1, households and employers capture 40% of the simplification dividend rather than 100%—an **explicit short-term trade-off** that delays full household savings in exchange for making reform passable and avoiding market disruption. By Year 10, as incumbent transition payments taper to zero, households/employers capture up to **65%–70%** of annual simplification savings.
- **Economic output & labor trade-offs:** Smooths structural reallocation of administrative workers into clinical support, IT, and other growing sectors while preventing abrupt hospital or insurer credit defaults. **Explicit cost/criticism:** Critics will view transitional payments to insurers, PBMs, and high-margin hospital systems as rewarding incumbents for past rents; strict sunset dates and performance conditions are mandatory.
- **Public finances:** Government retains 20%+ of annual simplification savings for deficit reduction and public-program relief while dedicating 10% to the Innovation Fund (helping finance Ideas 07–08 without double-counting).

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** **$250 billion/year** steady-state simplification savings pool (2024 dollars; illustrative sub-share of JAMA's 15%–25% administrative spending range), 10-year linear taper of Provider (15% → 0%) and Insurer/PBM (15% → 0%) transition shares reallocating 75% of tapered dollars to Consumers/Employers and 25% to Government; working-family per-household translation uses the lower 60% income proxy (78M households) with explicit non-overlapping caveat relative to Ideas 01–09.
- **Open data gaps:** Credible CBO scoring of net realizable simplification savings by year, statutory lock-in mechanisms preventing Congress from extending incumbent transition payouts past sunset, and exact worker-retraining cost per displaced administrative employee.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-10`
- **Chart Type:** 10-year stacked Plotly area/bar chart (`ResponsiveChart`) showing annual allocation of the **Simplification Savings Pool** across all 5 categories (Consumers & Employers, Government, Provider Transition, Insurer/PBM Transition, Innovation Fund) from Year 1 to Year 10, paired with an annual household purchasing-power readout (lower 60% income proxy, 2024 dollars).
- **Interactive Controls:** Slider for **Annual Simplification Savings Pool** (`$100B`–`$400B`, default `$250B`) and selector for **Incumbent Transition Sunset Horizon** (`5 years`, `8 years`, `10 years`).
- **Baseline Comparison:** `$0` simplification dividend baseline (status-quo administrative spending continues unabated with 0% reallocation to households or fiscal relief).
