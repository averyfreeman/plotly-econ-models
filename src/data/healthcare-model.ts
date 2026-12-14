/**
 * Deterministic, baseline-compared scenario models for the 10 Healthcare Market Utility idea modules.
 *
 * Modeling standards (see AGENTS.md & CONTEXT.md):
 * - All dollar figures are in 2024 dollars unless explicitly noted.
 * - Population household translations use the lower 60% of U.S. households by income (78M households)
 *   as an explicit income proxy where net-worth-ranked healthcare data is unavailable.
 * - Single-episode / single-drug / single-contract examples are kept strictly distinct from
 *   population-wide working-family household averages.
 */

export const HEALTHCARE_PRICE_YEAR = 2024;
export const US_NHE_2024_TRILLIONS = 5.3;
export const WORKING_FAMILY_HOUSEHOLDS_MILLIONS = 78;

export interface HealthcareModuleMeta {
  id: string;
  slug: string;
  href: string;
  shortTitle: string;
  title: string;
  question: string;
  docFile: string;
  scopeNote: string;
}

export const healthcareModules: readonly HealthcareModuleMeta[] = [
  {
    id: "01",
    slug: "idea-01",
    href: "/healthcare/idea-01",
    shortTitle: "Idea 01 · All-Payer Network Abolition",
    title: "All-Payer National Payment Framework & Abolishing Provider Networks",
    question: "How can an all-payer commercial reference-price schedule end narrow networks without bankrupting rural hospitals or eliminating private insurers?",
    docFile: "docs/healthcare-idea_01.md",
    scopeNote: "Commercial hospital spend & lower-60% income-proxy household impact (2024 dollars)",
  },
  {
    id: "02",
    slug: "idea-02",
    href: "/healthcare/idea-02",
    shortTitle: "Idea 02 · Regulated Utility Insurance",
    title: "Insurance as a Regulated Financial Utility",
    question: "How can risk-adjusted per-member benchmarks and supplemental markets reward insurers for population health rather than access friction?",
    docFile: "docs/healthcare-idea_02.md",
    scopeNote: "Per-enrollee risk-tier benchmark allocation (2024 dollars)",
  },
  {
    id: "03",
    slug: "idea-03",
    href: "/healthcare/idea-03",
    shortTitle: "Idea 03 · Canonical Bundled Prices",
    title: "Canonical Bundled Prices Replacing Confidential Chargemasters",
    question: "How can published all-in episode bundles give patients upfront price certainty for predictable care and eliminate surprise bills?",
    docFile: "docs/healthcare-idea_03.md",
    scopeNote: "Single-episode patient examples (distinct from population household averages, 2024 dollars)",
  },
  {
    id: "04",
    slug: "idea-04",
    href: "/healthcare/idea-04",
    shortTitle: "Idea 04 · Simplified Payment Coding",
    title: "Separating Clinical Coding from Revenue Optimization",
    question: "How much provider billing overhead disappears when dozens of billable line items collapse into standardized payment groups?",
    docFile: "docs/healthcare-idea_04.md",
    scopeNote: "Encounter billing costs & national provider BIR savings (2024 dollars)",
  },
  {
    id: "05",
    slug: "idea-05",
    href: "/healthcare/idea-05",
    shortTitle: "Idea 05 · Tiered Prior Authorization",
    title: "Tiered National Prior Authorization & Deemed-Approval Rule",
    question: "How can a 4-tier national standard with automatic deemed approval cut prior-authorization burden while guarding against low-value care?",
    docFile: "docs/healthcare-idea_05.md",
    scopeNote: "Order volume tiers, clinician hours & turnaround SLA trade-offs",
  },
  {
    id: "06",
    slug: "idea-06",
    href: "/healthcare/idea-06",
    shortTitle: "Idea 06 · Transparent PBM Fees",
    title: "Transparent PBM Fees & Performance Arbitrage",
    question: "How can auditable PBM admin fees, 100% rebate pass-through, and shared-savings bonuses replace spread pricing and steering?",
    docFile: "docs/healthcare-idea_06.md",
    scopeNote: "Per-member commercial drug spend & FTC concentration baseline (2024 dollars)",
  },
  {
    id: "07",
    slug: "idea-07",
    href: "/healthcare/idea-07",
    shortTitle: "Idea 07 · Pharma Innovation Annuities",
    title: "Pharmaceutical Innovation Annuities",
    question: "How can multi-year federal innovation contracts replace monopoly unit pricing with universal access without shrinking R&D?",
    docFile: "docs/healthcare-idea_07.md",
    scopeNote: "Single breakthrough therapy 12-year model showing access & federal fiscal trade-offs (2024 dollars)",
  },
  {
    id: "08",
    slug: "idea-08",
    href: "/healthcare/idea-08",
    shortTitle: "Idea 08 · Off-Patent Discovery Prizes",
    title: "Federal Therapeutic Discovery Prizes for Off-Patent Drug Repurposing",
    question: "How can outcome-linked federal prizes finance clinical trials on expired-patent generics that save billions?",
    docFile: "docs/healthcare-idea_08.md",
    scopeNote: "Illustrative $3B Generic Drug Discovery Fund portfolio model (2024 dollars)",
  },
  {
    id: "09",
    slug: "idea-09",
    href: "/healthcare/idea-09",
    shortTitle: "Idea 09 · Productive Capital Markets",
    title: "Productive Healthcare Capital Markets",
    question: "What transparent investment instruments can redirect Wall Street and private equity from billing complexity into care capacity and outcomes?",
    docFile: "docs/healthcare-idea_09.md",
    scopeNote: "Illustrative $100M population-health outcome contract & 5 capital instruments (2024 dollars)",
  },
  {
    id: "10",
    slug: "idea-10",
    href: "/healthcare/idea-10",
    shortTitle: "Idea 10 · Declining Transition Dividend",
    title: "Declining Transition Dividend (\"Buying Out the Complexity\")",
    question: "How can a time-limited, declining transition dividend share simplification savings across households, workers, government, and incumbents?",
    docFile: "docs/healthcare-idea_10.md",
    scopeNote: "10-year national savings pool & lower-60% income-proxy household share (2024 dollars)",
  },
] as const;

// ---------------------------------------------------------------------------
// Idea 01 — All-Payer National Payment Framework & Abolishing Provider Networks
// ---------------------------------------------------------------------------

export interface ProviderTierRate {
  tier: string;
  baselinePctMedicare: number;
  regulatedPctMedicare: number;
  deltaPctPoints: number;
}

export interface AllPayerResult {
  ordinaryCapPct: number;
  ruralPrimaryBoost: boolean;
  tiers: ProviderTierRate[];
  weightedBaselinePct: number;
  weightedRegulatedPct: number;
  commercialHospitalSavingsBillions: number;
  dominantSystemRevenueDeltaPct: number;
  workingFamilySavingsPerHousehold: number;
}

export function allPayerNetworkModel(ordinaryCapPct: number, ruralPrimaryBoost: boolean): AllPayerResult {
  const cap = Math.max(140, Math.min(180, ordinaryCapPct));
  const ruralRate = ruralPrimaryBoost ? 205 : 185;
  const primaryCareRate = ruralPrimaryBoost ? 150 : 135;

  const tiers: ProviderTierRate[] = [
    { tier: "Dominant urban hospital system", baselinePctMedicare: 265, regulatedPctMedicare: cap, deltaPctPoints: cap - 265 },
    { tier: "Ordinary community hospital", baselinePctMedicare: 215, regulatedPctMedicare: cap, deltaPctPoints: cap - 215 },
    { tier: "Rural critical-access facility", baselinePctMedicare: 195, regulatedPctMedicare: ruralRate, deltaPctPoints: ruralRate - 195 },
    { tier: "Primary-care practice", baselinePctMedicare: 125, regulatedPctMedicare: primaryCareRate, deltaPctPoints: primaryCareRate - 125 },
  ];

  // Illustrative commercial hospital spend weights: 40% dominant urban, 50% ordinary, 10% rural
  const weightedBaselinePct = 0.4 * 265 + 0.5 * 215 + 0.1 * 195; // 233%
  const weightedRegulatedPct = 0.4 * cap + 0.5 * cap + 0.1 * ruralRate;
  // Illustrative commercial hospital spend base: $550B (2024 dollars); primary-care boost offsets $12B if on
  const grossHospitalSavings = Math.max(0, 550 * ((weightedBaselinePct - weightedRegulatedPct) / weightedBaselinePct));
  const primaryCareOffset = ruralPrimaryBoost ? 12 : 4;
  const netSavingsBillions = Math.max(0, grossHospitalSavings - primaryCareOffset);
  // Illustrative 38% pass-through share reaching the lower 60% of households by income (78M)
  const workingFamilySavingsPerHousehold = (netSavingsBillions * 0.38 * 1000) / WORKING_FAMILY_HOUSEHOLDS_MILLIONS;
  const dominantSystemRevenueDeltaPct = ((cap - 265) / 265) * 100;

  return {
    ordinaryCapPct: cap,
    ruralPrimaryBoost,
    tiers,
    weightedBaselinePct,
    weightedRegulatedPct,
    commercialHospitalSavingsBillions: netSavingsBillions,
    dominantSystemRevenueDeltaPct,
    workingFamilySavingsPerHousehold,
  };
}

// ---------------------------------------------------------------------------
// Idea 02 — Insurance as a Regulated Financial Utility
// ---------------------------------------------------------------------------

export interface RiskTierAllocation {
  tier: string;
  riskMultiplier: number;
  annualBenchmark: number;
  expectedCareCost: number;
  returnedToPool: number;
  insurerMargin: number;
}

export interface RegulatedUtilityResult {
  efficiencyGainPct: number;
  insurerRetentionPct: number;
  tiers: RiskTierAllocation[];
}

export function regulatedUtilityInsuranceModel(
  efficiencyGainPct: number,
  insurerRetentionPct: number,
): RegulatedUtilityResult {
  const gain = Math.max(0, Math.min(12, efficiencyGainPct)) / 100;
  const retention = Math.max(10, Math.min(60, insurerRetentionPct)) / 100;
  const baseAnnual = 8700;

  const definitions = [
    { tier: "Standard adult (1.0×)", riskMultiplier: 1.0 },
    { tier: "Chronic condition (2.6×)", riskMultiplier: 2.6 },
    { tier: "Complex / catastrophic (8.5×)", riskMultiplier: 8.5 },
  ];

  const tiers: RiskTierAllocation[] = definitions.map(({ tier, riskMultiplier }) => {
    const annualBenchmark = Math.round(baseAnnual * riskMultiplier);
    const totalSavings = annualBenchmark * gain;
    const insurerMargin = totalSavings * retention;
    const returnedToPool = totalSavings - insurerMargin;
    const expectedCareCost = annualBenchmark - totalSavings;
    return {
      tier,
      riskMultiplier,
      annualBenchmark,
      expectedCareCost,
      returnedToPool,
      insurerMargin,
    };
  });

  return {
    efficiencyGainPct: Math.max(0, Math.min(12, efficiencyGainPct)),
    insurerRetentionPct: Math.max(10, Math.min(60, insurerRetentionPct)),
    tiers,
  };
}

// ---------------------------------------------------------------------------
// Idea 03 — Canonical Bundled Prices Replacing Confidential Chargemasters
// ---------------------------------------------------------------------------

export type ShoppableProcedureId = "knee-replacement" | "colonoscopy" | "uncomplicated-delivery";

export interface ProcedureBundleSpec {
  id: ShoppableProcedureId;
  label: string;
  baselineFacility: number;
  baselineSurgeon: number;
  baselineAnesthesia: number;
  baselineImagingPathology: number;
  baselineSurpriseRisk: number;
  maxRoutinePatientLiability: number;
}

export const shoppableProcedures: readonly ProcedureBundleSpec[] = [
  {
    id: "knee-replacement",
    label: "Knee replacement",
    baselineFacility: 24200,
    baselineSurgeon: 6100,
    baselineAnesthesia: 2900,
    baselineImagingPathology: 1800,
    baselineSurpriseRisk: 3500,
    maxRoutinePatientLiability: 1800,
  },
  {
    id: "colonoscopy",
    label: "Outpatient colonoscopy",
    baselineFacility: 2100,
    baselineSurgeon: 850,
    baselineAnesthesia: 650,
    baselineImagingPathology: 420,
    baselineSurpriseRisk: 780,
    maxRoutinePatientLiability: 350,
  },
  {
    id: "uncomplicated-delivery",
    label: "Uncomplicated delivery",
    baselineFacility: 12400,
    baselineSurgeon: 3600,
    baselineAnesthesia: 1800,
    baselineImagingPathology: 900,
    baselineSurpriseRisk: 2100,
    maxRoutinePatientLiability: 1500,
  },
] as const;

export interface BundleComparisonResult {
  procedure: ProcedureBundleSpec;
  compressionPct: number;
  baselineTotal: number;
  bundleFacility: number;
  bundleSurgeon: number;
  bundleAnesthesia: number;
  bundleImagingPathology: number;
  bundleTotal: number;
  episodeSavings: number;
  surpriseEliminated: number;
}

export function canonicalBundleModel(
  procedureId: ShoppableProcedureId,
  compressionPct: number,
): BundleComparisonResult {
  const procedure = shoppableProcedures.find(p => p.id === procedureId) ?? shoppableProcedures[0];
  const comp = Math.max(0, Math.min(35, compressionPct)) / 100;
  const factor = 1 - comp;

  const baselineTotal =
    procedure.baselineFacility +
    procedure.baselineSurgeon +
    procedure.baselineAnesthesia +
    procedure.baselineImagingPathology +
    procedure.baselineSurpriseRisk;

  const bundleFacility = Math.round(procedure.baselineFacility * factor);
  const bundleSurgeon = Math.round(procedure.baselineSurgeon * factor);
  const bundleAnesthesia = Math.round(procedure.baselineAnesthesia * factor);
  const bundleImagingPathology = Math.round(procedure.baselineImagingPathology * factor);
  const bundleTotal = bundleFacility + bundleSurgeon + bundleAnesthesia + bundleImagingPathology;

  return {
    procedure,
    compressionPct: Math.max(0, Math.min(35, compressionPct)),
    baselineTotal,
    bundleFacility,
    bundleSurgeon,
    bundleAnesthesia,
    bundleImagingPathology,
    bundleTotal,
    episodeSavings: baselineTotal - bundleTotal,
    surpriseEliminated: procedure.baselineSurpriseRisk,
  };
}

// ---------------------------------------------------------------------------
// Idea 04 — Separating Clinical Coding from Revenue Optimization
// ---------------------------------------------------------------------------

export interface EncounterCodingRow {
  encounter: string;
  baselineBillingCost: number;
  simplifiedBillingCost: number;
  savingsPerEncounter: number;
  annualVolumeMillions: number;
  annualSavingsBillions: number;
}

export interface SimplifiedCodingResult {
  reductionPct: number;
  rows: EncounterCodingRow[];
  totalAnnualSavingsBillions: number;
  workingFamilySavingsPerHousehold: number;
  estimatedAdminRolesInTransitionThousands: number;
}

export function simplifiedCodingModel(reductionPct: number): SimplifiedCodingResult {
  const red = Math.max(25, Math.min(75, reductionPct)) / 100;
  const baseRows = [
    { encounter: "Primary-care visit", baselineBillingCost: 20, annualVolumeMillions: 520 },
    { encounter: "Outpatient procedure / specialist", baselineBillingCost: 65, annualVolumeMillions: 260 },
    { encounter: "Inpatient surgical encounter", baselineBillingCost: 215, annualVolumeMillions: 34 },
  ];

  const rows: EncounterCodingRow[] = baseRows.map(row => {
    const simplifiedBillingCost = Number((row.baselineBillingCost * (1 - red)).toFixed(2));
    const savingsPerEncounter = Number((row.baselineBillingCost - simplifiedBillingCost).toFixed(2));
    const annualSavingsBillions = (savingsPerEncounter * row.annualVolumeMillions) / 1000;
    return {
      encounter: row.encounter,
      baselineBillingCost: row.baselineBillingCost,
      simplifiedBillingCost,
      savingsPerEncounter,
      annualVolumeMillions: row.annualVolumeMillions,
      annualSavingsBillions,
    };
  });

  const totalAnnualSavingsBillions = rows.reduce((sum, r) => sum + r.annualSavingsBillions, 0);
  // Illustrative 40% household pass-through across 78M lower-60% households
  const workingFamilySavingsPerHousehold = (totalAnnualSavingsBillions * 0.4 * 1000) / WORKING_FAMILY_HOUSEHOLDS_MILLIONS;
  // Illustrative transition labor footprint (~$95k fully loaded cost per administrative role)
  const estimatedAdminRolesInTransitionThousands = (totalAnnualSavingsBillions * 1_000_000) / 95 / 1000;

  return {
    reductionPct: Math.max(25, Math.min(75, reductionPct)),
    rows,
    totalAnnualSavingsBillions,
    workingFamilySavingsPerHousehold,
    estimatedAdminRolesInTransitionThousands,
  };
}

// ---------------------------------------------------------------------------
// Idea 05 — Tiered National Prior Authorization & Deemed-Approval Rule
// ---------------------------------------------------------------------------

export interface PriorAuthTier {
  tier: string;
  baselineSharePct: number;
  reformedSharePct: number;
  avgTurnaroundHours: number;
}

export interface TieredPriorAuthResult {
  tierAExemptPct: number;
  slaHours: 24 | 48 | 72;
  tiers: PriorAuthTier[];
  baselineAdminHoursPer1000: number;
  reformedAdminHoursPer1000: number;
  clinicianHoursSavedPct: number;
  lowValueLeakageIndexPct: number;
}

export function tieredPriorAuthModel(tierAExemptPct: number, slaHours: 24 | 48 | 72): TieredPriorAuthResult {
  const tierA = Math.max(75, Math.min(92, tierAExemptPct));
  const tierD = 0.5;
  const remaining = 100 - tierA - tierD;
  const tierC = Number(Math.max(1.5, Math.min(5, remaining * 0.25)).toFixed(1));
  const tierB = Number((100 - tierA - tierC - tierD).toFixed(1));

  const tiers: PriorAuthTier[] = [
    { tier: "Tier A · No authorization", baselineSharePct: 45, reformedSharePct: tierA, avgTurnaroundHours: 0 },
    { tier: "Tier B · Instant algorithmic", baselineSharePct: 10, reformedSharePct: tierB, avgTurnaroundHours: 0.05 },
    { tier: "Tier C · Human review (SLA cap)", baselineSharePct: 42, reformedSharePct: tierC, avgTurnaroundHours: slaHours * 0.65 },
    { tier: "Tier D · Specialist dispute", baselineSharePct: 3, reformedSharePct: tierD, avgTurnaroundHours: slaHours * 1.5 },
  ];

  // Illustrative staff-time weights per order: Tier A = 0h, Tier B = 0.05h, Tier C = 0.75h, Tier D = 2.0h
  const baselineAdminHoursPer1000 = 10 * (10 * 0.05 + 42 * 0.75 + 3 * 2.0); // 380 hours per 1,000 orders
  const reformedAdminHoursPer1000 = 10 * (tierB * 0.05 + tierC * 0.75 + tierD * 2.0);
  const clinicianHoursSavedPct = ((baselineAdminHoursPer1000 - reformedAdminHoursPer1000) / baselineAdminHoursPer1000) * 100;
  // Explicit trade-off: wider Tier A exemption slightly raises illustrative low-value utilization leakage
  const lowValueLeakageIndexPct = Number((0.4 + Math.max(0, tierA - 75) * 0.12).toFixed(2));

  return {
    tierAExemptPct: tierA,
    slaHours,
    tiers,
    baselineAdminHoursPer1000,
    reformedAdminHoursPer1000,
    clinicianHoursSavedPct,
    lowValueLeakageIndexPct,
  };
}

// ---------------------------------------------------------------------------
// Idea 06 — Transparent PBM Fees & Performance Arbitrage
// ---------------------------------------------------------------------------

export interface PbmModelResult {
  substitutionRatePct: number;
  pbmBonusSharePct: number;
  baselineAnnualMemberDrugSpend: number;
  baselineOpaquePbmMargin: number;
  reformedAcquisitionCost: number;
  reformedFlatAdminFee: number;
  reformedPbmPerformanceBonus: number;
  reformedNetSavingsPerMember: number;
  totalReformedPbmRevenue: number;
}

export function pbmTransparencyModel(
  substitutionRatePct: number,
  pbmBonusSharePct: number,
): PbmModelResult {
  const sub = Math.max(10, Math.min(60, substitutionRatePct)) / 100;
  const bonusShare = Math.max(10, Math.min(30, pbmBonusSharePct)) / 100;

  // Illustrative annual commercial member pharmacy spend: $1,400 (2024 dollars)
  const baselineAnnualMemberDrugSpend = 1400;
  const baselineOpaquePbmMargin = 220; // spread pricing + retained rebates + affiliated markup
  const baselineAcquisition = baselineAnnualMemberDrugSpend - baselineOpaquePbmMargin; // $1,180

  // Shift from $700 brand-equivalent spend share ($500 addressable pool) toward $12 equivalents (~98% unit drop)
  const grossSubstitutionSavings = 500 * sub * 0.9;
  const reformedAcquisitionCost = baselineAcquisition - grossSubstitutionSavings;
  const reformedFlatAdminFee = 17 * 12; // $17 PMPM explicit auditable fee ($204/yr)
  const reformedPbmPerformanceBonus = grossSubstitutionSavings * bonusShare;
  const totalReformedPbmRevenue = reformedFlatAdminFee + reformedPbmPerformanceBonus;
  const reformedTotalSpend = reformedAcquisitionCost + totalReformedPbmRevenue;
  const reformedNetSavingsPerMember = baselineAnnualMemberDrugSpend - reformedTotalSpend;

  return {
    substitutionRatePct: Math.max(10, Math.min(60, substitutionRatePct)),
    pbmBonusSharePct: Math.max(10, Math.min(30, pbmBonusSharePct)),
    baselineAnnualMemberDrugSpend,
    baselineOpaquePbmMargin,
    reformedAcquisitionCost,
    reformedFlatAdminFee,
    reformedPbmPerformanceBonus,
    reformedNetSavingsPerMember,
    totalReformedPbmRevenue,
  };
}

// ---------------------------------------------------------------------------
// Idea 07 — Pharmaceutical Innovation Annuities
// ---------------------------------------------------------------------------

export interface PharmaAnnuityResult {
  eligiblePatientsThousands: number;
  contractBillions: number;
  monopolyPatientsTreatedThousands: number;
  annuityPatientsTreatedThousands: number;
  monopoly12YrTotalBillions: number;
  annuity12YrFederalOutlayBillions: number;
  annuity12YrMarginalSupplyBillions: number;
  annuity12YrCombinedOutlayBillions: number;
  annualPerPatientMonopolyCost: number;
  annualPerPatientAnnuityMarginalCost: number;
}

export function pharmaAnnuityModel(
  eligiblePatientsThousands: number,
  contractBillions: number,
): PharmaAnnuityResult {
  const eligible = Math.max(20, Math.min(250, eligiblePatientsThousands));
  const contract = Math.max(12, Math.min(36, contractBillions));

  const annualPerPatientMonopolyCost = 180_000;
  const annualPerPatientAnnuityMarginalCost = 1_500;
  // Illustrative 35% treated under $180k monopoly pricing vs 90% under universal access
  const monopolyPatientsTreatedThousands = eligible * 0.35;
  const annuityPatientsTreatedThousands = eligible * 0.9;

  // 12-year cumulative outlays in $ billions (assuming average 2.5 years of therapy per treated patient)
  const avgTreatmentYears = 2.5;
  const monopoly12YrTotalBillions =
    (monopolyPatientsTreatedThousands * 1000 * annualPerPatientMonopolyCost * avgTreatmentYears) / 1e9;
  const annuity12YrMarginalSupplyBillions =
    (annuityPatientsTreatedThousands * 1000 * annualPerPatientAnnuityMarginalCost * avgTreatmentYears) / 1e9;
  const annuity12YrCombinedOutlayBillions = contract + annuity12YrMarginalSupplyBillions;

  return {
    eligiblePatientsThousands: eligible,
    contractBillions: contract,
    monopolyPatientsTreatedThousands,
    annuityPatientsTreatedThousands,
    monopoly12YrTotalBillions,
    annuity12YrFederalOutlayBillions: contract,
    annuity12YrMarginalSupplyBillions,
    annuity12YrCombinedOutlayBillions,
    annualPerPatientMonopolyCost,
    annualPerPatientAnnuityMarginalCost,
  };
}

// ---------------------------------------------------------------------------
// Idea 08 — Federal Therapeutic Discovery Prizes for Off-Patent Repurposing
// ---------------------------------------------------------------------------

export interface OffPatentPrizeResult {
  successRatePct: number;
  prizeSharePct: number;
  fundCapitalBillions: number;
  trialsRun: number;
  expectedSuccesses: number;
  validated5YrSocialSavingsBillions: number;
  federalPrizePayoutBillions: number;
  investorNetReturnBillions: number;
  netPublicAndHouseholdSavingsBillions: number;
}

export function offPatentPrizeModel(
  successRatePct: number,
  prizeSharePct: number,
): OffPatentPrizeResult {
  const rate = Math.max(10, Math.min(40, successRatePct)) / 100;
  const share = Math.max(10, Math.min(35, prizeSharePct)) / 100;

  const fundCapitalBillions = 3.0;
  const trialsRun = 10; // $300M per major Phase III repurposing trial
  const expectedSuccesses = trialsRun * rate;
  // Illustrative $10B validated 5-year social savings per successful breakthrough ($7 generic vs $20k therapy)
  const validated5YrSocialSavingsBillions = expectedSuccesses * 10.0;
  const federalPrizePayoutBillions = validated5YrSocialSavingsBillions * share;
  const investorNetReturnBillions = federalPrizePayoutBillions - fundCapitalBillions;
  const netPublicAndHouseholdSavingsBillions = validated5YrSocialSavingsBillions - federalPrizePayoutBillions;

  return {
    successRatePct: Math.max(10, Math.min(40, successRatePct)),
    prizeSharePct: Math.max(10, Math.min(35, prizeSharePct)),
    fundCapitalBillions,
    trialsRun,
    expectedSuccesses,
    validated5YrSocialSavingsBillions,
    federalPrizePayoutBillions,
    investorNetReturnBillions,
    netPublicAndHouseholdSavingsBillions,
  };
}

// ---------------------------------------------------------------------------
// Idea 09 — Productive Healthcare Capital Markets
// ---------------------------------------------------------------------------

export interface OutcomeContractResult {
  upfrontCapitalMillions: number;
  validatedSavingsMillions: number;
  investorUpsideSharePct: number;
  investorTotalPayoutMillions: number;
  investorNetProfitMillions: number;
  payerNetSavingsMillions: number;
}

export function outcomeContractModel(
  validatedSavingsMillions: number,
  investorUpsideSharePct: number,
): OutcomeContractResult {
  const upfrontCapitalMillions = 100;
  const savings = Math.max(40, Math.min(320, validatedSavingsMillions));
  const upsideShare = Math.max(15, Math.min(60, investorUpsideSharePct)) / 100;

  let investorTotalPayoutMillions: number;
  if (savings < upfrontCapitalMillions) {
    // Investors absorb full shortfall when validated savings miss principal
    investorTotalPayoutMillions = savings;
  } else {
    investorTotalPayoutMillions = upfrontCapitalMillions + (savings - upfrontCapitalMillions) * upsideShare;
  }

  const investorNetProfitMillions = investorTotalPayoutMillions - upfrontCapitalMillions;
  const payerNetSavingsMillions = savings - investorTotalPayoutMillions;

  return {
    upfrontCapitalMillions,
    validatedSavingsMillions: savings,
    investorUpsideSharePct: Math.max(15, Math.min(60, investorUpsideSharePct)),
    investorTotalPayoutMillions,
    investorNetProfitMillions,
    payerNetSavingsMillions,
  };
}

export const productiveCapitalInstruments = [
  {
    instrument: "Healthcare Infrastructure Bonds",
    capitalUse: "Hospitals, ambulatory centers, and rural care facilities",
    returnSource: "Regulated facility cash flows & municipal/corporate debt yield",
    patientSafeguard: "Finances physical capacity without controlling clinical billing",
  },
  {
    instrument: "Drug-Development Royalty Securities",
    capitalUse: "Phase I–III clinical trials and off-patent repurposing funds",
    returnSource: "Contractual share of federal innovation annuities and discovery prizes",
    patientSafeguard: "Delinks investor return from high monopoly unit prices",
  },
  {
    instrument: "Population-Health Outcome Contracts",
    capitalUse: "Upfront prevention programs (e.g., diabetes prevention)",
    returnSource: "Principal + capped share of independently audited expenditure reductions",
    patientSafeguard: "Investors absorb downside risk if clinical savings do not materialize",
  },
  {
    instrument: "Care-Capacity REITs",
    capitalUse: "Medical real estate and diagnostic infrastructure",
    returnSource: "Long-term facility lease income",
    patientSafeguard: "Strict firewall separating real-estate ownership from medical decisions",
  },
  {
    instrument: "Catastrophic-Risk Securities (Cat-Bonds)",
    capitalUse: "Extreme tail-risk pooling (pandemics, ultra-rare gene-therapy clusters)",
    returnSource: "Risk-transfer coupon paid by insurers and public pools",
    patientSafeguard: "Stabilizes core premiums without surprise coverage exclusions",
  },
] as const;

// ---------------------------------------------------------------------------
// Idea 10 — Declining Transition Dividend ("Buying Out the Complexity")
// ---------------------------------------------------------------------------

export interface TransitionDividendYear {
  year: number;
  consumersEmployersBillions: number;
  governmentBillions: number;
  providerTransitionBillions: number;
  insurerPbmTransitionBillions: number;
  innovationFundBillions: number;
  totalBillions: number;
  workingFamilyPerHousehold: number;
}

export function transitionDividendModel(
  annualSavingsBillions: number,
  sunsetYears: 5 | 8 | 10,
): TransitionDividendYear[] {
  const pool = Math.max(100, Math.min(400, annualSavingsBillions));
  const years: TransitionDividendYear[] = [];

  for (let year = 1; year <= 10; year++) {
    // Years 1..sunsetYears taper incumbent shares linearly from 15% each down to 0% after sunset
    const remainingFactor = year > sunsetYears
      ? 0
      : (sunsetYears - year) / (sunsetYears - 1);

    const providerShare = 0.15 * remainingFactor;
    const insurerPbmShare = 0.15 * remainingFactor;
    const taperedShare = 0.30 - (providerShare + insurerPbmShare);
    const innovationShare = 0.10;
    const consumersShare = 0.40 + taperedShare * 0.75;
    const governmentShare = 0.20 + taperedShare * 0.25;

    const consumersEmployersBillions = pool * consumersShare;
    const governmentBillions = pool * governmentShare;
    const providerTransitionBillions = pool * providerShare;
    const insurerPbmTransitionBillions = pool * insurerPbmShare;
    const innovationFundBillions = pool * innovationShare;
    const totalBillions =
      consumersEmployersBillions +
      governmentBillions +
      providerTransitionBillions +
      insurerPbmTransitionBillions +
      innovationFundBillions;

    // Illustrative 45% of the consumers/employers slice reaching the lower 60% by income (78M households)
    const workingFamilyPerHousehold =
      (consumersEmployersBillions * 0.45 * 1000) / WORKING_FAMILY_HOUSEHOLDS_MILLIONS;

    years.push({
      year,
      consumersEmployersBillions,
      governmentBillions,
      providerTransitionBillions,
      insurerPbmTransitionBillions,
      innovationFundBillions,
      totalBillions,
      workingFamilyPerHousehold,
    });
  }

  return years;
}
