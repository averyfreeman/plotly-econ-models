# Idea 01 — All-Payer National Payment Framework & Abolishing Provider Networks

*Part of [`healthcare-refined.md`](./healthcare-refined.md) · Next: [`healthcare-idea_02.md`](./healthcare-idea_02.md)*

## Policy Question

How can an all-payer national payment framework abolish insurer-specific provider networks and bilateral hospital price negotiations—ending "renegotiating the same appendectomy 900 times"—while preserving hospital viability (including rural and specialty care) and profitable private health insurers?

## Current Baseline & Sourced Evidence

- **National spending baseline:** U.S. national health expenditures reached **$5.3 trillion in 2024** (18% of GDP; CMS National Health Expenditure Accounts, 2024).
- **Commercial price dispersion:** CBO's review of commercial hospital prices found wide variation driven significantly by local provider market power, with commercial hospital payments averaging **more than 2× Medicare rates** (CBO commercial hospital pricing review).
- **Administrative overhead:** Total U.S. healthcare administrative spending is estimated at **15%–25% of national health expenditures** (JAMA administrative-cost review), a substantial portion of which funds bilateral network contracting, credentialing, and out-of-network dispute resolution.

## Proposed Mechanism & Profit Substitution

- **Universal participating access:** Providers opt into a national commercial payment framework; once enrolled, they are accessible to patients covered by *any* participating insurer, eliminating narrow networks for core coverage.
- **Structured reference-price formula:**
  `Commercial Price = Medicare Reference Price × Geographic Adjustment × Specialty Adjustment × Quality Adjustment`
- **Allowable commercial ranges (illustrative):**
  - Ordinary hospital: **140%–170%** of Medicare
  - Rural critical-access facility: **180%–220%** of Medicare
  - Nationally scarce specialty center: separate designated schedule
  - Primary-care physician: deliberately elevated relative multiplier
  - Top clinical outcomes: explicit quality premium
- **Insurer profit substitution:** Insurers stop competing on who negotiated the least-bad network and instead earn returns on actuarial risk management, benefit administration, catastrophic-risk pooling, fraud detection, disease management, claims adjudication, and care coordination.

## Household Affordability, Output & Public-Finance Trade-Offs

- **Working-family purchasing power (lower 60% income proxy, 2024 dollars):** Compressing commercial hospital prices from >200% of Medicare toward 140%–170%—combined with eliminating out-of-network surprise exposure—lowers commercial plan premiums and household out-of-pocket spending. *Count each effect once:* any premium reduction modeled here cannot be re-counted in Idea 02 or Idea 10.
- **Economic output & provider trade-offs:** Efficient hospitals, primary-care practices, and rural critical-access facilities gain stability and lower contracting overhead. However, dominant regional hospital systems currently extracting 250%–350%+ of Medicare from commercial payers face **real revenue compression** and must cut non-clinical overhead or renegotiate capital commitments.
- **Public finances:** Lower commercial employer premiums reduce the federal tax exclusion for employer-sponsored insurance (raising federal income and payroll tax receipts relative to baseline), while federal rulemaking and rate-setting administration require modest new CMS/all-payer oversight funding.

## Illustrative Assumptions & Open Data Gaps

- **Illustrative assumptions:** Baseline commercial hospital average of **220% of Medicare** vs. configurable all-payer corridor (**140%–170%** ordinary, **180%–220%** rural); illustrative commercial hospital spend pool and pass-through share to working-family households (78M lower-60% income proxy).
- **Open data gaps:** Facility-level commercial-to-Medicare ratios by Hospital Referral Region (HRR), exact hospital operating-margin floors needed to avoid rural closures, and pass-through elasticity from lower commercial claims to employee wages/premiums.

## Interactive Visualization Spec

- **Route:** `/healthcare/idea-01`
- **Chart Type:** Grouped horizontal/vertical Plotly bar chart (`ResponsiveChart`) comparing **Baseline Commercial Rates** (by provider tier: Dominant Urban System, Ordinary Hospital, Rural Critical-Access, Primary Care) against the **All-Payer Regulated Range** (% of Medicare), paired with a summary table of illustrative annual household commercial-spend impact (2024 dollars, lower 60% income proxy).
- **Interactive Controls:** Slider for the **Ordinary Hospital All-Payer Cap** (`140%`–`180%` of Medicare, default `155%`) and a toggle for **Rural & Primary-Care Boost** (On/Off).
- **Baseline Comparison:** Explicit dashed reference line at `100%` (Medicare) and `220%` (illustrative commercial hospital baseline).
