# Idea 06 — Transparent PBM Fees & Performance Arbitrage

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_05.md`](./healthcare-idea_05.md) · Next: [`healthcare-idea_07.md`](./healthcare-idea_07.md)*

## Policy Question

Rather than abolishing Pharmacy Benefit Managers (PBMs) outright, how can explicit auditable administration fees, 100% manufacturer rebate pass-through, and performance-based drug-savings incentives eliminate spread pricing and steering while preserving socially productive pharmacy logistics?

## Current Baseline & Sourced Evidence

- **Extreme market concentration:** Federal Trade Commission (FTC) staff reported that the **three largest PBMs process nearly 80%** of U.S. prescriptions, and the **six largest account for more than 90%** (FTC PBM interim staff report).
- **Affiliated-pharmacy markups:** The FTC's follow-up specialty-generic investigation documented **billions of dollars in revenues above estimated acquisition costs** at PBM-affiliated pharmacies (FTC specialty-generic report).
- **Perverse rebate incentive:** When PBMs retain a percentage of manufacturer rebates or profit from list-to-net spread, they can earn more when drug list prices rise and rebates widen—even when patients paying coinsurance off list price pay more at the counter.

## Proposed Mechanism & Profit Substitution

- **Explicit, auditable utility fee:** PBMs charge a transparent administrative/logistics fee—illustrative examples: **$4.50 per prescription** or **$17 per member per month (PMPM)**—with open-book pharmacy acquisition costs and auditable accounting.
- **Hard structural bans:**
  - **100% of manufacturer rebates** belong to the payer and patient (applied at point of sale or directly to plan costs).
  - **Zero spread pricing** (plan pays actual pharmacy acquisition cost + dispensing fee + visible PBM admin fee).
  - **Zero ownership-based steering** unless an affiliated pharmacy wins on published price and service criteria.
- **Socially productive arbitrage bonus:** Pay PBMs a **base administration fee + 20% of demonstrated net drug-cost savings**—for example, if a PBM shifts utilization from a **$700** drug to a therapeutically equivalent **$12** generic, it earns a transparent performance share on the $688 saved.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Working-family purchasing power (lower 60% income proxy, 2024 dollars):** Eliminating list-price rebate inflation and point-of-sale spread pricing directly lowers out-of-pocket coinsurance and deductible costs for households filling chronic and specialty prescriptions, while reducing plan pharmacy spend.
- **Economic output & PBM trade-offs:** Independent community pharmacies gain fair, transparent reimbursement. **Explicit loss/cost:** Vertically integrated PBM conglomerates lose their highest-margin *opaque* spread and rebate-retention streams, even though logistics, formulary management, specialty distribution, and genuine savings arbitrage remain profitable.
- **Public finances:** Medicare Part D and Medicaid managed-care drug spending become directly auditable, reducing federal and state overpayments on specialty generics.

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Single-prescription example ($700 brand/high-list vs. $12 therapeutically equivalent generic) alongside an illustrative commercial plan pharmacy-spend model comparing **Opaque Spread/Rebate Retention** against **Flat Fee ($4.50/Rx or $17 PMPM) + 20% Demonstrated-Savings Share** (2024 dollars).
- **Open data gaps:** Exact net-to-gross rebate retention across self-insured employer plans, pharmacy dispensing-fee floors needed to keep rural independent pharmacies solvent, and audit enforcement costs.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-06`
- **Chart Type:** Grouped / stacked Plotly bar chart (`ResponsiveChart`) comparing **Total Drug Spend Breakdown** (Actual Acquisition Cost, Patient Out-of-Pocket, PBM Spread/Retained Rebate vs. Transparent Admin Fee + Performance Bonus, Net Plan Savings) across Baseline Opaque PBM vs. Transparent Fee + Arbitrage model, plus a side-by-side FTC market-concentration context callout.
- **Interactive Controls:** Slider for **Equivalent-Drug Substitution Rate** (`10%`–`60%`, default `35%`) and selector for **PBM Performance Savings Share** (`10%`, `20%`, `30%`).
- **Baseline Comparison:** Opaque baseline (high list price, retained spread/rebate share, zero transparent substitution bonus).
