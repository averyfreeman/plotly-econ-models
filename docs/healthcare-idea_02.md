# Idea 02 — Insurance as a Regulated Financial Utility

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_01.md`](./healthcare-idea_01.md) · Next: [`healthcare-idea_03.md`](./healthcare-idea_03.md)*

## Policy Question

If core provider networks and price schedules are standardized, how can private health insurers remain profitable as regulated financial utilities—rewarded for keeping populations healthy and purchasing care intelligently rather than complicating access to suppress utilization?

## Current Baseline & Sourced Evidence

- **Baseline spending & friction:** Within the **$5.3 trillion** U.S. health system (CMS, 2024), private insurers operate across fragmented commercial, ACA, and Medicare Advantage pools where administrative complexity consumes **15%–25%** of total spending (JAMA review).
- **Misaligned incentive in baseline:** Under fragmented benefit design, insurers can protect margins by erecting administrative barriers (narrow networks, utilization delays, complex cost-sharing) that deter both wasteful and medically necessary care.

## Proposed Mechanism & Profit Substitution

- **Risk-adjusted per-member benchmark:** Insurers receive a standardized risk-adjusted annual payment per enrollee (illustrative baseline: **$8,700/year** for an average-risk adult, scaling steeply for high-need conditions such as cancer, hemophilia, or end-stage renal disease).
- **Guarded shared-savings margin:** Insurers retain a defined share of savings achieved below the risk-adjusted benchmark, **subject to strict clinical access and quality floors** so savings cannot be manufactured by denying necessary care.
- **Preserved private supplemental market:** Above the standardized universal core benefit, private insurers freely compete on profitable supplemental coverage—private hospital rooms, concierge primary care, international coverage, elective services, premium facilities, medical travel, enhanced rehabilitation, and luxury long-term care.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Working-family purchasing power (lower 60% income proxy, 2024 dollars):** Standardized core coverage eliminates surprise coverage gaps and stabilizes annual household out-of-pocket exposure. Households choosing only the regulated core plan avoid paying for opaque administrative overhead, while higher-income households can purchase optional supplemental riders separately.
- **Economic output & insurer trade-offs:** Insurers shift headcount from network contracting and claims-denial teams toward actuarial modeling, preventive care coordination, and supplemental product innovation. Total insurer revenue from core administrative friction shrinks, even as regulated return on equity stabilizes.
- **Public finances:** Risk-adjustment accuracy is critical—if risk-score coding is gamed ("upcoding"), public/pool outlays rise above baseline without real health gains. Strong risk-adjustment audits and benchmark calibration are required to protect fiscal balance.

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Core risk-adjusted benchmark of **$8,700/yr** (healthy adult baseline), illustrative risk multipliers (e.g., `1.0×` healthy, `2.6×` chronic diabetes/cardiac, `8.5×` complex oncology/renal), insurer shared-savings retention rate (`20%`–`50%`), and administrative-cost floor.
- **Open data gaps:** Empirical risk-adjustment model calibration across all-payer commercial + public pools, anti-upcoding audit costs, and willingness-to-pay elasticity in the supplemental market.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-02`
- **Chart Type:** Stacked Plotly bar chart (`ResponsiveChart`) comparing **Risk-Adjusted Payment Allocation** (Expected Care Cost, Care-Management Savings Returned to Pool/Households, Insurer Regulated Margin) across 3 patient risk tiers (Standard Adult, Chronic Condition, Complex/Catastrophic), plus a companion comparison table.
- **Interactive Controls:** Slider for **Care-Management Efficiency Gain** (`0%`–`12%` below benchmark, default `5%`) and selector for **Insurer Shared-Savings Retention** (`20%`, `35%`, `50%`).
- **Baseline Comparison:** `0%` efficiency gain baseline (where 100% of risk-adjusted benchmark goes to baseline care + friction).
