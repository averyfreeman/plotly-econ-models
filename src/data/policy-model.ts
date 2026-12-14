// Port of the supplied simulation in jupyter/Notebook.ipynb.
// Flows use billions of dollars per year. Stocks use billions of dollars.
export const policyLimits = {
  irs_high_end_audit_capture: 250,
  repeal_stepped_up_basis: 85,
  curb_grat_dynasty_trusts: 60,
  wealth_or_unrealized_gains_tax: 240,
  selective_post_2001_tax_revert: 550,
  blanket_post_2001_tax_revert: 700,
  repeal_input_tariffs_pct: 1,
  repeal_noncompeting_tariffs_pct: 1,
  high_skill_immigration_boost: 1,
  federal_basic_rd_grants: 100,
  concentration_trigger_n: 5,
  public_option_utilities_pct: 1,
  fednow_retail_mandate_pct: 1,
  federal_starter_home_capex: 250,
  federal_zoning_preemption: 1,
  open_market_buyback_ban: 1,
  undistributed_profits_tax_rate: 0.35,
  k12_and_free_college_outlay: 225,
  luxury_ed_and_top2_tax_offset: 260,
};

export type PolicyInput = keyof typeof policyLimits;
export type PolicyOverrides = Partial<Record<PolicyInput, number>>;

export const START_YEAR = 2026;
export const DEFAULT_GROWTH_PCT = 1.8;
export const HOUSEHOLDS_MILLIONS = 78;
export const BROAD_INCOME_LOSS_BILLIONS = 150;
export const HOUSING_UNIT_COST_USD = 400_000;
const housingBudgetCostShare = 0.35;
const baselineInflation = 0.024;
const tariffPassThrough = [0, 2 / 3, 1 / 3] as const;
const concentrationSavings: Record<number, number> = { 3: 11.2, 4: 15.8, 5: 20.1 };

export const CARD_FEE_BENCHMARK_PCT = 2.36;
export const CARD_FEES_BENCHMARK_BILLIONS = 118.8;
export const WORKING_FAMILY_PAYMENT_SAVINGS_SHARE = 0.4;
const buybackPoolBillions = 900;
const dividendTaxRate = 0.22;

function buybackAllocation(retainedProfitsTaxRate: number) {
  const retainedShare = Math.max(0, 0.45 * (1 - retainedProfitsTaxRate / 0.35));
  const dividendShare = 0.35 + (0.45 - retainedShare) * 0.5;
  const investmentShare = 0.20 + (0.45 - retainedShare) * 0.5;
  return { retainedShare, dividendShare, investmentShare };
}

export function buybackComparison(restrictionPct: number, retainedProfitsTaxPct: number) {
  const summarize = (share: number, taxRate: number) => {
    const { retainedShare, dividendShare, investmentShare } = buybackAllocation(taxRate);
    const redirectedBillions = buybackPoolBillions * share;
    const dividendsBillions = redirectedBillions * dividendShare;
    return {
      dividendsBillions,
      investmentBillions: redirectedBillions * investmentShare,
      retainedBillions: redirectedBillions * retainedShare,
      dividendReceiptsBillions: dividendsBillions * dividendTaxRate,
    };
  };
  return {
    baseline: summarize(0, 0),
    restriction: summarize(restrictionPct / 100, 0),
    combined: summarize(restrictionPct / 100, retainedProfitsTaxPct / 100),
  };
}

export function educationProjection(programPct: number, tuitionSavingsSharePct: number, independentReceiptsBillions: number) {
  const programShare = programPct / 100;
  const schoolOutlaysBillions = 140 * programShare;
  const tuitionOutlaysBillions = 85 * programShare;
  const receiptsBillions = independentReceiptsBillions * programShare;
  const directBudgetCostBillions = schoolOutlaysBillions + tuitionOutlaysBillions - receiptsBillions;
  return Array.from({ length: 10 }, (_, index) => {
    const phaseIn = Math.min(1, (index + 1) / 3);
    const workingFamilyTuitionSavingsBillions = tuitionOutlaysBillions * (tuitionSavingsSharePct / 100) * phaseIn;
    return {
      year: START_YEAR + index + 1,
      schoolOutlaysBillions, tuitionOutlaysBillions, receiptsBillions, directBudgetCostBillions,
      workingFamilyTuitionSavingsBillions,
      workingFamilyTuitionSavingsPerHousehold: workingFamilyTuitionSavingsBillions * 1000 / HOUSEHOLDS_MILLIONS,
    };
  });
}

export function retailPaymentsProjection(cardSpendingShiftPct: number, retailFeePct: number, passThroughPct: number) {
  // Infer the covered card volume from the notebook's two fee assumptions.
  const cardVolumeBillions = CARD_FEES_BENCHMARK_BILLIONS / (CARD_FEE_BENCHMARK_PCT / 100);
  return Array.from({ length: 10 }, (_, index) => {
    const year = START_YEAR + index + 1;
    const phaseIn = Math.min(1, (index + 1) / 3);
    const shiftedVolumeBillions = cardVolumeBillions * (cardSpendingShiftPct / 100) * phaseIn;
    const merchantSavingsBillions = shiftedVolumeBillions * (CARD_FEE_BENCHMARK_PCT - retailFeePct) / 100;
    const shopperSavingsBillions = merchantSavingsBillions * (passThroughPct / 100);
    const workingFamilySavingsBillions = shopperSavingsBillions * WORKING_FAMILY_PAYMENT_SAVINGS_SHARE;
    return {
      year, shiftedVolumeBillions, merchantSavingsBillions, shopperSavingsBillions, workingFamilySavingsBillions,
      workingFamilySavingsPerHousehold: workingFamilySavingsBillions * 1000 / HOUSEHOLDS_MILLIONS,
    };
  });
}

export const meatpackingScenarios = [
  { threshold: 0, label: "No public entrant", sectors: [] },
  { threshold: 3, label: "Top three firms", sectors: ["Beef"] },
  { threshold: 4, label: "Top four firms", sectors: ["Beef", "Pork"] },
  { threshold: 5, label: "Top five firms", sectors: ["Beef", "Pork", "Poultry"] },
].map(scenario => {
  const savingsBillions = concentrationSavings[scenario.threshold] ?? 0;
  return { ...scenario, savingsBillions, savingsPerHousehold: savingsBillions * 1000 / HOUSEHOLDS_MILLIONS };
});

interface SimulationOptions {
  longYieldChangePct?: readonly number[];
  tariffTransition?: boolean;
}

type DebtCohort = { principal: number; maturesAfter: number; rateChangePct: number };

// Approximate the September 2026 Treasury maturity distribution for the
// notebook's opening debt. Spread the published maturity buckets evenly.
const openingMaturityShares = [
  0.334, ...Array<number>(3).fill((0.61 - 0.334) / 3),
  ...Array<number>(6).fill((0.817 - 0.61) / 6), 1 - 0.817,
];
const shortIssuanceShare = 0.25;
const longIssuanceYears = 7;

function rollDebt(cohorts: DebtCohort[], year: number, deficit: number, longYieldChangePct: number) {
  const retained = cohorts.filter(({ maturesAfter }) => maturesAfter > year);
  const maturing = cohorts.filter(({ maturesAfter }) => maturesAfter === year)
    .reduce((total, { principal }) => total + principal, 0);
  const issue = maturing + deficit;
  if (issue <= 0) {
    const outstanding = retained.reduce((total, { principal }) => total + principal, 0);
    const remainingShare = outstanding ? Math.max(0, 1 + issue / outstanding) : 0;
    return retained.map((cohort) => ({ ...cohort, principal: cohort.principal * remainingShare }));
  }
  return [
    ...retained,
    { principal: issue * shortIssuanceShare, maturesAfter: year + 1, rateChangePct: 0 },
    { principal: issue * (1 - shortIssuanceShare), maturesAfter: year + longIssuanceYears, rateChangePct: longYieldChangePct },
  ];
}

export function simulatePolicy(
  overrides: PolicyOverrides = {},
  baselineGrowthPct = DEFAULT_GROWTH_PCT,
  { longYieldChangePct, tariffTransition = false }: SimulationOptions = {},
) {
  const input = (key: PolicyInput) => overrides[key] ?? 0;
  let gdp = 31_000;
  let realOutputIndex = 1;
  let debt = 31_062;
  let cohorts: DebtCohort[] = longYieldChangePct ? openingMaturityShares.map((share, index) => ({
    principal: debt * share,
    maturesAfter: index === 10 ? 30 : index,
    rateChangePct: 0,
  })) : [];

  return Array.from({ length: 11 }, (_, offset) => {
    const structuralRamp = Math.min(1, offset / 3);
    const revenueRamp = Math.min(1, (offset + 1) / 2);
    const research = input("federal_basic_rd_grants");
    const education = input("k12_and_free_college_outlay");
    const housing = input("federal_starter_home_capex");
    const zoning = input("federal_zoning_preemption");
    const buyback = input("open_market_buyback_ban");
    const inputTariffs = input("repeal_input_tariffs_pct");
    const consumerTariffs = input("repeal_noncompeting_tariffs_pct");
    const broadTax = input("blanket_post_2001_tax_revert");

    const additionalTaxRevenue = revenueRamp * (
      input("irs_high_end_audit_capture") + input("repeal_stepped_up_basis") +
      input("curb_grat_dynasty_trusts") + input("wealth_or_unrealized_gains_tax") +
      input("selective_post_2001_tax_revert") + broadTax + input("luxury_ed_and_top2_tax_offset")
    );
    const tariffsReformed = !tariffTransition || offset >= 1;
    const tariffSupplyAdjustment = !tariffTransition || offset === 1;
    const tariffPriceAdjustment = tariffPassThrough[offset] ?? 0;
    const tariffLoss = tariffsReformed ? 140 * inputTariffs + 90 * consumerTariffs : 0;
    const tariffHouseholdRelief = 90 * consumerTariffs;
    const basketSavingsShare = offset >= 2 ? 1 : tariffPriceAdjustment;
    const tariffPurchasingPowerBillions = tariffTransition ? tariffHouseholdRelief * basketSavingsShare : 0;
    const { dividendShare, investmentShare } = buybackAllocation(input("undistributed_profits_tax_rate"));
    const buybackDividendTax = buyback * buybackPoolBillions * dividendShare * dividendTaxRate;

    const sharedSavings = (concentrationSavings[input("concentration_trigger_n")] ?? 0) +
      101.2 * input("fednow_retail_mandate_pct") * structuralRamp +
      35 * input("public_option_utilities_pct") * structuralRamp;
    const householdIncome = sharedSavings + (tariffTransition ? 0 : tariffHouseholdRelief) +
      180 * (housing / 250) * zoning * structuralRamp + 100 * (education / 225) * structuralRamp -
      BROAD_INCOME_LOSS_BILLIONS * (broadTax / policyLimits.blanket_post_2001_tax_revert);

    const immediateTariffShock = -0.0025 * inputTariffs - 0.002 * consumerTariffs;
    // Distribute the price-level shift across years without changing its endpoint.
    const tariffInflationShock = tariffTransition
      ? (1 + baselineInflation) * ((1 + immediateTariffShock / (1 + baselineInflation)) ** tariffPriceAdjustment - 1)
      : immediateTariffShock;
    const inflationShock = tariffInflationShock -
      0.006 * (housing / 250) * zoning * structuralRamp +
      0.004 * (housing / 250) * (1 - zoning) * structuralRamp - 0.003 * (sharedSavings / 156.3);
    const inflation = Math.max(0.012, baselineInflation + inflationShock);
    const referenceInterestRate = Math.max(0.022, 0.041 + 0.85 * (tariffTransition ? inflationShock - tariffInflationShock : inflationShock));
    // A tariff price reduction can support spending as households adjust.
    // Keep its basket-cost proxy separate from nominal after-tax income.
    const demandImpulse = tariffTransition ? tariffHouseholdRelief * tariffPriceAdjustment : 0;
    const demandBoost = ((householdIncome + demandImpulse) * (0.95 - 0.15) / gdp) * 0.45;
    const supplyBoost = (tariffSupplyAdjustment ? 0.0045 * inputTariffs : 0) +
      0.0035 * input("high_skill_immigration_boost") * structuralRamp +
      0.002 * (research / 100) * structuralRamp +
      0.0025 * buyback * (investmentShare / 0.425) * structuralRamp +
      0.0025 * (education / 225) * structuralRamp -
      0.0015 * (input("wealth_or_unrealized_gains_tax") / 240);
    const realGrowth = baselineGrowthPct / 100 + demandBoost + supplyBoost;

    const programOutlays = research + education + housingBudgetCostShare * housing;
    const primaryDeficit = gdp * 0.029 + programOutlays + tariffLoss - additionalTaxRevenue - buybackDividendTax;
    // The legacy effective-rate path anchors the comparison. Only coupons on
    // debt rolled or issued in an earlier year carry a market-rate adjustment.
    const couponAdjustment = cohorts.reduce((total, cohort) =>
      total + cohort.principal * cohort.rateChangePct / 100, 0);
    const netInterest = debt * referenceInterestRate + couponAdjustment;
    const deficit = primaryDeficit + netInterest;
    const row = {
      year: START_YEAR + offset,
      additionalTaxRevenue,
      tariffRevenueLoss: tariffLoss,
      tariffPurchasingPowerBillions,
      debtToGdpPct: (debt / gdp) * 100,
      realGrowthPct: realGrowth * 100,
      effectiveRatePct: (referenceInterestRate + (debt ? couponAdjustment / debt : 0)) * 100,
      inflationPct: inflation * 100,
      bottom60ReliefBillionsPerYear: householdIncome,
      perHouseholdReliefUsdPerYear: householdIncome * 1000 / HOUSEHOLDS_MILLIONS,
      totalDeficitBillions: deficit,
      primaryDeficit,
      netInterest,
      gdp,
      realOutputIndex,
      debt,
    };
    gdp *= 1 + realGrowth + inflation;
    realOutputIndex *= 1 + realGrowth;
    if (longYieldChangePct) {
      cohorts = rollDebt(cohorts, offset, deficit, longYieldChangePct[offset]);
    }
    debt += deficit;
    return row;
  });
}

export type ProjectionRow = ReturnType<typeof simulatePolicy>[number];

// 2026 opening market snapshot (Nov. 30), then the Budget Lab's November 2026
// outlook. The one-year path adds the opening 0.32-point tenor spread to its
// three-month path. These references are common to all comparison paths.
const openingShortTenorSpreadPct = 0.32;
const referenceOneYear = [4.64, 4.45, 4.25, 3.91, 3.69, 3.62, 3.59, 3.56, 3.56, 3.56, 3.56];
const referenceTenYear = [4.93, 4.93, 4.66, 4.49, 4.46, 4.46, 4.46, 4.46, 4.46, 4.46, 4.46];
export const EXAMPLE_MORTGAGE_PRINCIPAL = 300_000;
const mortgageSpreadPct = 2;

interface TaxFinancingOptions {
  debtSensitivityBps?: number;
  confidenceBps?: number;
}

function mortgagePayment(ratePct: number) {
  const monthlyRate = ratePct / 1200;
  return EXAMPLE_MORTGAGE_PRINCIPAL * monthlyRate / (1 - (1 + monthlyRate) ** -360);
}

function addFinancingMetrics(rows: ProjectionRow[], baseline: ProjectionRow[], yieldChangesPct: readonly number[]) {
  let baselinePriceIndex = 1;
  let relativePriceLevel = 1;
  return rows.map((row, index) => {
    const reference = baseline[index];
    const oneYearTreasuryPct = referenceOneYear[index];
    const tenYearTreasuryPct = referenceTenYear[index] + yieldChangesPct[index];
    const mortgageRatePct = tenYearTreasuryPct + mortgageSpreadPct;
    const debtBalanceSavings = (reference.debt - row.debt) * reference.effectiveRatePct / 100;
    const interestSavings = reference.netInterest - row.netInterest;
    const mortgagePaymentSavingsReal = 12 *
      (mortgagePayment(referenceTenYear[index] + mortgageSpreadPct) - mortgagePayment(mortgageRatePct)) / baselinePriceIndex;
    const basketSavingsReal = (row.tariffPurchasingPowerBillions - reference.tariffPurchasingPowerBillions) * 1000 / HOUSEHOLDS_MILLIONS;
    const householdPurchasingPowerReal =
      (row.perHouseholdReliefUsdPerYear - reference.perHouseholdReliefUsdPerYear) / baselinePriceIndex + basketSavingsReal;
    baselinePriceIndex *= 1 + reference.inflationPct / 100;
    relativePriceLevel *= (1 + row.inflationPct / 100) / (1 + reference.inflationPct / 100);
    return {
      ...row,
      oneYearTreasuryPct,
      tenYearTreasuryPct,
      mortgageRatePct,
      // Illustrative new-loan quotes. Spreads stay fixed to isolate benchmarks.
      autoRatePct: oneYearTreasuryPct + (tenYearTreasuryPct - oneYearTreasuryPct) * 4 / 9 + 3,
      personalRatePct: oneYearTreasuryPct + 8,
      businessRatePct: oneYearTreasuryPct - openingShortTenorSpreadPct + 3,
      interestSavings,
      debtBalanceSavings,
      borrowingRateSavings: Math.abs(interestSavings - debtBalanceSavings) < 1e-9 ? 0 : interestSavings - debtBalanceSavings,
      mortgagePaymentSavingsReal,
      basketSavingsReal,
      householdPurchasingPowerReal,
      priceLevelChangePct: (relativePriceLevel - 1) * 100,
      realOutputChangePct: (row.realOutputIndex / reference.realOutputIndex - 1) * 100,
    };
  });
}

export type TaxProjectionRow = ReturnType<typeof addFinancingMetrics>[number];

function projectWithFinancing(
  baseline: ProjectionRow[],
  overrides: PolicyOverrides,
  growthPct: number,
  debtSensitivityBps: number,
  confidenceBps: number,
  tariffTransition = false,
) {
  const beforeFinancing = simulatePolicy(overrides, growthPct, { tariffTransition });
  // Price the five-year-ahead debt gap before financing feedback. Hold the
  // final 2036 gap fixed when the look-ahead extends beyond the model.
  const longYieldChangePct = baseline.map((_, index) => {
    const horizon = Math.min(index + 5, baseline.length - 1);
    const debtGap = beforeFinancing[horizon].debtToGdpPct - baseline[horizon].debtToGdpPct;
    return (debtSensitivityBps * debtGap + confidenceBps) / 100;
  });
  const rows = simulatePolicy(overrides, growthPct, { longYieldChangePct, tariffTransition });
  return addFinancingMetrics(rows, baseline, longYieldChangePct);
}

export function taxComparison(share: number, growthPct: number, options: TaxFinancingOptions = {}) {
  const { debtSensitivityBps = 2, confidenceBps = 0 } = options;
  const baseline = simulatePolicy({}, growthPct);
  const project = (key: "selective_post_2001_tax_revert" | "blanket_post_2001_tax_revert") =>
    projectWithFinancing(baseline, { [key]: policyLimits[key] * share }, growthPct, debtSensitivityBps, confidenceBps * share);
  return {
    baseline: addFinancingMetrics(baseline, baseline, baseline.map(() => 0)),
    selective: project("selective_post_2001_tax_revert"),
    broad: project("blanket_post_2001_tax_revert"),
  };
}

export function tariffComparison(inputShare: number, consumerShare: number, taxShare = 1) {
  const baseline = simulatePolicy();
  const tariffInputs = {
    repeal_input_tariffs_pct: inputShare,
    repeal_noncompeting_tariffs_pct: consumerShare,
  };
  const taxInputs = {
    selective_post_2001_tax_revert: taxShare * policyLimits.selective_post_2001_tax_revert,
  };
  // Use Chapter 1's central debt sensitivity and zero separate confidence shock.
  const project = (overrides: PolicyOverrides) =>
    projectWithFinancing(baseline, overrides, DEFAULT_GROWTH_PCT, 2, 0, true);
  return {
    baseline: addFinancingMetrics(baseline, baseline, baseline.map(() => 0)),
    tariffs: project(tariffInputs),
    tax: project(taxInputs),
    combined: project({ ...tariffInputs, ...taxInputs }),
  };
}

export function housingComparison(annualCapitalBillions: number, zoningShare: number) {
  const reference = simulatePolicy();
  const summarize = (rows: ProjectionRow[], capital: number) => {
    const modeledHousingCostBillions = capital * housingBudgetCostShare;
    const potentiallyRecoverableBillions = capital - modeledHousingCostBillions;
    const fundedDwellings = Math.floor(capital * 1_000_000_000 / HOUSING_UNIT_COST_USD);

    // Each path isolates housing, so the notebook's household relief is entirely shelter savings.
    return rows.map((row, index) => ({
      ...row,
      annualCapitalBillions: capital,
      modeledHousingCostBillions,
      potentiallyRecoverableBillions,
      fundedDwellings,
      shelterSavingsPerHouseholdReal: row.perHouseholdReliefUsdPerYear,
      realOutputChangePct: (row.realOutputIndex / reference[index].realOutputIndex - 1) * 100,
    }));
  };
  const investment = { federal_starter_home_capex: annualCapitalBillions };

  return {
    baseline: summarize(reference, 0),
    construction: summarize(simulatePolicy(investment), annualCapitalBillions),
    combined: summarize(simulatePolicy({ ...investment, federal_zoning_preemption: zoningShare }), annualCapitalBillions),
  };
}

export type HousingProjectionRow = ReturnType<typeof housingComparison>["combined"][number];
