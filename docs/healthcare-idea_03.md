# Idea 03 — Canonical Bundled Prices Replacing Confidential Chargemasters

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_02.md`](./healthcare-idea_02.md) · Next: [`healthcare-idea_04.md`](./healthcare-idea_04.md)*

## Policy Question

How can canonical, all-in bundled prices replace opaque hospital chargemasters and fragmented post-visit bills for predictable medical procedures—giving patients airline-ticket-style upfront price certainty—while recognizing that emergency care is not shoppable?

## Current Baseline & Sourced Evidence

- **Partial transparency baseline:** CMS requires hospitals to publish cash prices and payer-specific negotiated rates, and **beginning in 2026** requires standardized actual allowed-amount data in machine-readable files (CMS Hospital Price Transparency, 2026).
- **Why transparency alone falls short:** Publishing thousands of line-item negotiated rates atop an incomprehensible multi-bill architecture (separate facility, surgeon, anesthesia, imaging, and pathology bills) still prevents a patient from knowing their total upfront cost.
- **Wide baseline price variation:** Commercial prices for identical predictable procedures routinely vary by 2×–4× within the same metro area due to bilateral bargaining power (CBO commercial pricing review).

## Proposed Mechanism & Profit Substitution

- **Canonical bundled episode price:** Every reasonably predictable, shoppable medical service carries a single published all-in bundle decomposing:
  - Facility fee (`$X`)
  - Surgeon / proceduralist fee (`$Y`)
  - Anesthesia (`$Z`)
  - Expected imaging & pathology (`$A`)
  - **Maximum routine patient liability (`$B`)**
- **Surprise bills impossible by construction:** Because ancillary clinicians (anesthesiologists, radiologists, pathologists) are paid inside the single episode bundle under the all-payer schedule, out-of-network balance billing cannot occur.
- **Explicit boundary for emergency care:** True emergency trauma/acute care is excluded from "shoppable" framing and governed instead by the standardized all-payer schedule (Idea 01) with capped patient cost-sharing.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Single-patient example vs. population estimate (kept distinct per `AGENTS.md`):** An individual patient undergoing a predictable procedure (e.g., knee replacement) sees total episode cost and maximum routine liability upfront, eliminating multi-thousand-dollar surprise ancillary bills. Population-wide working-family savings depend on the share of commercial spending in shoppable episodes (~30%–40% of non-emergency care) and how much price dispersion compresses toward median bundled rates.
- **Economic output & provider trade-offs:** High-efficiency ambulatory surgery centers and coordinated hospital teams gain volume by publishing competitive, predictable bundles. Providers relying on fragmented ancillary markups or surprise balance bills lose margin.
- **Public finances:** Standardizing episode bundles reduces Medicare/Medicaid administrative reconciliation and lowers commercial spending (modestly reducing the employer-coverage tax exclusion).

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Single-procedure **Knee Replacement** example (2024 dollars): illustrative fragmented commercial baseline ($38,500 total across 5 separate bills + unpredictable out-of-network ancillary risk) vs. canonical bundle ($26,000–$32,000 depending on regional tier, with explicit $1,500–$2,500 max routine patient liability).
- **Open data gaps:** Exact share of commercial claims eligible for standardized episode bundling, complication carve-out thresholds, and consumer price-shopping responsiveness when deductibles are capped.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-03`
- **Chart Type:** Stacked Plotly bar chart (`ResponsiveChart`) comparing **Fragmented Baseline Billing** vs. **Canonical All-In Bundle** across component slices (Facility, Surgeon, Anesthesia, Imaging/Pathology, Surprise/Ancillary Variance) for selectable shoppable procedures (Knee Replacement, Colonoscopy, Uncomplicated Delivery).
- **Interactive Controls:** Procedure selector (`Knee Replacement`, `Colonoscopy`, `Uncomplicated Delivery`) and slider for **Price-Dispersion Compression** (`0%`–`35%` toward regional median bundle).
- **Baseline Comparison:** Explicit fragmented chargemaster/commercial baseline bar beside the canonical bundle bar, clearly labeled as a **single-episode patient example** (not a population household average).
