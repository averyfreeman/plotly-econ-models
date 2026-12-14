# Idea 05 — Tiered National Prior Authorization & Deemed-Approval Rule

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_04.md`](./healthcare-idea_04.md) · Next: [`healthcare-idea_06.md`](./healthcare-idea_06.md)*

## Policy Question

How can a national 4-tier prior authorization standard—exempting routine evidence-based care, automating structured criteria checks in seconds, reserving human review for genuinely high-cost or experimental treatments, and enforcing a **"no response within SLA = approved"** rule—eliminate prior-authorization bureaucracy without opening a blank check for low-value $750,000 therapies?

## Current Baseline & Sourced Evidence

- **Regulatory trajectory:** CMS has mandated standardized electronic prior authorization (e-PA) APIs, with major API requirements taking effect in **2027** (CMS Interoperability & Prior Authorization Final Rule).
- **Core baseline problem:** Digitizing today's fragmented insurer-by-insurer prior authorization rules only speeds up unnecessary bureaucracy. Routine, evidence-based treatments still trigger repetitive manual faxes/portals, delaying patient care and consuming physician and nurse staff hours across the **$5.3 trillion** U.S. system (CMS, 2024).

## Proposed Mechanism & Profit Substitution

Establish a **single national 4-tier authorization standard** across all participating payers:

| Tier | Scope | Mechanism | Target Volume Share (Illustrative) |
| :--- | :--- | :--- | :--- |
| **Tier A — No Authorization** | Routine evidence-based medicine | Exempt from prior authorization entirely | **85%–90%** |
| **Tier B — Instant Algorithmic** | Structured clinical-criteria services | Automated EHR API check; response in seconds | **7%–11%** |
| **Tier C — Human Review** | Genuinely expensive, unusual, or experimental care (e.g., $750k gene/specialty therapies) | Clinical reviewer bound by strict turnaround SLA | **2%–3.5%** |
| **Tier D — Specialist Review** | Rare clinical disputes | Independent board-certified specialist determination | **<0.5%** |

- **Deemed-Approval Rule:** *No payer response within the statutory SLA window automatically approves the service*, flipping the cost of delay from patients and physicians onto slow payers.
- **Insurer profit substitution:** Payers focus medical-management budgets on high-leverage Tier C/D clinical appropriateness rather than broad-spectrum administrative friction.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Working-family purchasing power & patient outcomes:** Faster access to routine care reduces delayed-treatment complications, missed workdays, and abandonment of prescribed therapies. Administrative cost savings in clinics and health plans help restrain commercial premiums over time.
- **Economic output & trade-offs:** Frees substantial clinical staff time (physicians, nurses, practice managers). **Explicit cost/risk:** Overly broad Tier A exemptions without periodic evidence audits could permit higher utilization of low-value imaging or procedures, raising total claims spend if clinical guidelines are not kept current.
- **Public finances:** Standardizing criteria across Medicare Advantage, Medicaid, and commercial plans reduces duplicate CMS/state compliance oversight, while requiring ongoing public-private clinical-guideline maintenance.

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Baseline prior-authorization volume share (`100%` subject to fragmented payer rules, avg. multi-day turnaround) vs. 4-tier volume distribution (`85%–90%` Tier A exempt, `7%–11%` Tier B instant, `2%–3.5%` Tier C human, `0.5%` Tier D specialist); illustrative clinician staff-time cost per manual PA and low-value utilization guardrails.
- **Open data gaps:** Empirical elasticity of low-value care utilization when Tier A exemptions expand, exact SLA windows by clinical urgency, and small-practice EHR API adoption costs ahead of 2027.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-05`
- **Chart Type:** Horizontal stacked bar / breakdown Plotly chart (`ResponsiveChart`) comparing **Share of Services by Authorization Tier** and **Average Clinician Admin Hours per 1,000 Orders** under Baseline vs. the 4-Tier National Standard, with a trade-off indicator for low-value utilization leakage vs. administrative savings.
- **Interactive Controls:** Slider for **Tier A Exemption Share** (`75%`–`92%`, default `88%`) and selector for **Tier C Human-Review SLA** (`24h`, `48h`, `72h` deemed-approval clock).
- **Baseline Comparison:** Fragmented manual/portal baseline (high manual review share, multi-day average delay, zero deemed-approval protection).
