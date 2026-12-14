# Idea 04 — Separating Clinical Coding from Revenue Optimization

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_03.md`](./healthcare-idea_03.md) · Next: [`healthcare-idea_05.md`](./healthcare-idea_05.md)*

## Policy Question

How much billing overhead and clinician burnout can be eliminated by separating rich clinical classification (ICD/SNOMED) from payment—collapsing dozens of granular billable CPT line items per encounter into several hundred standardized payment groups with defined complication add-ons?

## Current Baseline & Sourced Evidence

- **Encounter-level billing costs:** Detailed empirical research on billing and insurance-related (BIR) activities found provider billing costs ranging from **~$20 for a primary-care visit** to **more than $200 for an inpatient surgical encounter** (cited in source discussion).
- **System-wide administrative burden:** Administrative expenses consume **15%–25% of U.S. national health expenditures** (~$800B–$1.3T of the $5.3T 2024 total; JAMA review & CMS 2024).
- **Zero-sum coding arms race:** Because tiny CPT/ICD coding distinctions alter reimbursement, providers hire large revenue-cycle and coding teams to maximize capture while payers hire parallel audit teams to downcode or deny claims.

## Proposed Mechanism & Profit Substitution

- **Preserve clinical coding, simplify payment:** Clinicians continue recording accurate clinical diagnoses and outcomes for medicine, epidemiology, and safety—but reimbursement is mapped to **several hundred standardized payment groups** rather than tens of thousands of manipulable fee-for-service codes.
- **Single-line standardized adjudication (illustrative):** Instead of submitting **47 separate billable line items**, a hospital submits:
  `Uncomplicated laparoscopic cholecystectomy — Regional Group 3 — $11,840`
  with transparent, pre-defined add-on tiers for documented clinical complications.
- **Automatic adjudication:** Standardized payment groups enable near-instant electronic claim settlement, drastically shrinking both provider billing departments and payer claims-warfare headcount.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Working-family purchasing power (lower 60% income proxy, 2024 dollars):** Lower provider billing overhead reduces the non-clinical cost embedded in every commercial visit and hospital stay; passed through over time, it lowers premiums and cost-sharing without reducing clinical care volume.
- **Economic output & labor trade-offs:** Frees clinicians from hours of documentation-for-billing, raising effective clinical capacity. **Explicit cost/loss:** Hundreds of thousands of revenue-cycle, medical-coding, and claims-adjudication jobs face structural contraction, requiring funded retraining and transition support (linked directly to Idea 10).
- **Public finances:** Reduces Medicare/Medicaid improper-payment audit friction and lowers commercial premium tax-exclusion drag, while requiring one-time EHR and claims-clearinghouse migration investment.

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Baseline provider BIR cost of **$20** (primary care), **$65** (outpatient specialist/procedure), and **$215** (inpatient surgical encounter); illustrative simplification reduction of **40%–70%** in encounter billing cost when moving from ~47 granular line items to standardized payment groups.
- **Open data gaps:** Exact transition cost for hospital EHR/billing software re-platforming, optimal number of payment groups to prevent risk-selection against complex patients, and wage/redeployment paths for displaced billing staff.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-04`
- **Chart Type:** Grouped Plotly bar chart (`ResponsiveChart`) comparing **Baseline Provider Billing Cost per Encounter** vs. **Simplified Payment-Group Billing Cost** across 3 encounter types (Primary Care Visit, Outpatient Procedure, Inpatient Surgery), plus a companion readout of line-item reduction (e.g., 47 lines → 1 payment group + complication tier) and illustrative annual system-wide billing-cost savings.
- **Interactive Controls:** Slider for **Billing-Overhead Reduction Share** (`25%`–`75%`, default `55%`) and encounter-mix scenario selector.
- **Baseline Comparison:** Empirical baseline encounter billing costs (`$20`, `$65`, `$215` in 2024 dollars) plotted side-by-side with the simplified scenario.
