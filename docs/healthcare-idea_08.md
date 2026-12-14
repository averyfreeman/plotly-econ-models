# Idea 08 — Federal Therapeutic Discovery Prizes for Off-Patent Drug Repurposing

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Prev: [`healthcare-idea_07.md`](./healthcare-idea_07.md) · Next: [`healthcare-idea_09.md`](./healthcare-idea_09.md)*

## Policy Question

How can outcome-linked federal **Therapeutic Discovery Prizes** solve the missing-market problem for off-patent ("expired patent") drugs—where proving that a $7 generic prevents a $20,000 condition could save society billions, yet no private firm can recoup a $300 million clinical trial?

## Current Baseline & Sourced Evidence

- **Structural missing-market failure:** Under existing U.S. patent law, once a drug's patent expires, generic competition drives unit prices toward manufacturing cost. Because any generic manufacturer can sell the drug off-label once a new indication is proven, no single company can capture enough exclusivity to finance a **$300 million** Phase III clinical validation program (illustrative trial cost in source discussion; consistent with CBO pharmaceutical R&D incentive findings).
- **High-cost baseline alternative:** Without clinical validation of low-cost repurposed generics, health systems default to expensive patented therapies or ongoing acute care (illustrative **$20,000** treatment vs. **$7** generic).

## Proposed Mechanism & Profit Substitution

- **Federal Therapeutic Discovery Prize:** If rigorous, independent clinical trials prove that an off-patent compound delivers a clinically meaningful new indication or comparative-effectiveness breakthrough, the federal government pays a one-time prize equal to a defined **fraction of validated social savings**:
  - Modest breakthrough: **$100 million**
  - Major chronic-disease impact: **$500 million**
  - Transformative population breakthrough: **$2 billion**
- **Immediate generic release:** Upon prize award, the new indication and trial data enter the public domain immediately for full generic competition.
- **New private-capital asset class:** Enables dedicated private vehicles—e.g., **Generic Drug Discovery Fund I** raising **$3 billion** to run hundreds of repurposing trials across universities, biotechs, and pharma labs—turning unfinanceable public-good research into a portfolio-investable asset class.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Single-patient example vs. population savings (kept distinct per `AGENTS.md`):** An individual patient avoids a $20,000 treatment course in favor of a $7 generic. At the population level, validated repurposing discoveries lower Medicare, Medicaid, and commercial plan claims—yielding net savings for both working-family households (lower 60% income proxy) and taxpayers *only when* prize payouts stay well below validated multi-year health savings.
- **Economic output & investor trade-offs:** Expands productive clinical-trial employment and university-biotech partnerships. **Explicit loss/cost:** Private funds absorb full R&D loss on failed trials (trial failure rates remain high), and manufacturers of displaced $20,000 patented therapies lose market share.
- **Public finances:** Prizes are paid **only upon verified clinical success** (zero federal payout on failed trials), creating asymmetric fiscal protection—provided prize valuation avoids rewarding weak or marginal evidence.

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Generic repurposing portfolio example (2024 dollars): **$3B** fund running **100** trials at **$30M–$300M** scale (or 10 large Phase III trials at **$300M** each), success rate (`10%`–`35%`), prize set at **15%–30%** of validated 5-year social savings ($100M / $500M / $2B tiers).
- **Open data gaps:** Independent trial adjudication governance (FDA/NIH/PCORI roles), prevention of gaming via low-value surrogate endpoints, and prize-splitting rules when multiple teams race on the same molecule.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-08`
- **Chart Type:** Grouped Plotly bar / waterfall chart (`ResponsiveChart`) comparing **Fund Capital Deployed ($3B)**, **Federal Prize Payouts**, **Investor Net Return**, and **Net 5-Year System & Household Savings** across adjustable trial success rates and prize-share percentages.
- **Interactive Controls:** Slider for **Portfolio Trial Success Rate** (`10%`–`40%`, default `20%`) and slider for **Federal Prize Share of Validated Savings** (`10%`–`35%`, default `20%`).
- **Baseline Comparison:** `0%` private repurposing baseline (where $300M off-patent trials are unfinanced and payers continue paying the $20,000 treatment cost).
