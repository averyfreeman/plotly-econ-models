import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buybackComparison, educationProjection, simulatePolicy, taxComparison } from "../src/data/policy-model.ts";

const fixture = JSON.parse(readFileSync(new URL("../src/data/scenarios.json", import.meta.url)));

test("buyback scenarios conserve redirected cash and show gross dividend receipts", () => {
  const { restriction, combined } = buybackComparison(100, 35);
  assert.equal(restriction.retainedBillions, 405);
  assert.equal(combined.retainedBillions, 0);
  assert.ok(Math.abs(combined.investmentBillions - 382.5) < 1e-9);
  assert.ok(Math.abs(restriction.dividendReceiptsBillions - 69.3) < 1e-9);
  assert.ok(Math.abs(combined.dividendReceiptsBillions - 113.85) < 1e-9);
  assert.ok(Math.abs(combined.dividendsBillions + combined.investmentBillions + combined.retainedBillions - 900) < 1e-9);
  assert.deepEqual(buybackComparison(100, 0).combined, restriction);
  assert.deepEqual(buybackComparison(0, 35).combined, buybackComparison(0, 35).baseline);
});

test("education isolates tuition savings and uses only the selected non-buyback receipts", () => {
  const unfunded = educationProjection(100, 50, 0);
  const funded = educationProjection(100, 50, 225);
  assert.equal(unfunded.length, 10);
  assert.equal(unfunded[0].year, 2027);
  assert.equal(unfunded.at(-1).year, 2036);
  assert.equal(funded.at(-1).schoolOutlaysBillions, 140);
  assert.equal(funded.at(-1).tuitionOutlaysBillions, 85);
  assert.equal(funded.at(-1).workingFamilyTuitionSavingsBillions, 42.5);
  assert.equal(funded.at(-1).workingFamilyTuitionSavingsPerHousehold, unfunded.at(-1).workingFamilyTuitionSavingsPerHousehold);
  assert.equal(unfunded.at(-1).directBudgetCostBillions, 225);
  assert.equal(funded.at(-1).directBudgetCostBillions, 0);
  assert.equal(educationProjection(100, 0, 0).at(-1).workingFamilyTuitionSavingsBillions, 0);
  assert.ok(educationProjection(0, 50, 225).every(row => row.directBudgetCostBillions === 0));
});

test("retail payments separate merchant savings from the share that reaches working families", async () => {
  const { retailPaymentsProjection } = await import("../src/data/policy-model.ts");
  const rows = retailPaymentsProjection(20, 0.35, 50);
  const full = rows.at(-1);
  assert.equal(rows[0].year, 2027);
  assert.equal(full.year, 2036);
  assert.ok(Math.abs(rows[0].merchantSavingsBillions * 3 - full.merchantSavingsBillions) < 1e-9);
  assert.ok(Math.abs(full.merchantSavingsBillions - 20.23627118644068) < 1e-9);
  assert.equal(full.shopperSavingsBillions, full.merchantSavingsBillions * 0.5);
  assert.equal(full.workingFamilySavingsBillions, full.shopperSavingsBillions * 0.4);
  assert.ok(Math.abs(full.workingFamilySavingsPerHousehold - 51.887874837) < 1e-6);
  assert.equal(retailPaymentsProjection(0, 0.35, 50).at(-1).merchantSavingsBillions, 0);
  assert.equal(retailPaymentsProjection(20, 0.35, 0).at(-1).workingFamilySavingsBillions, 0);
  assert.equal(retailPaymentsProjection(20, 2.36, 50).at(-1).merchantSavingsBillions, 0);
});

test("meatpacking threshold comparisons match isolated notebook results", async () => {
  const { meatpackingScenarios } = await import("../src/data/policy-model.ts");
  assert.deepEqual(meatpackingScenarios.map(({ threshold, savingsBillions, sectors }) =>
    [threshold, savingsBillions, sectors]), [
    [0, 0, []], [3, 11.2, ["Beef"]], [4, 15.8, ["Beef", "Pork"]], [5, 20.1, ["Beef", "Pork", "Poultry"]],
  ]);
  for (const { threshold, savingsBillions, savingsPerHousehold } of meatpackingScenarios) {
    const row = simulatePolicy({ concentration_trigger_n: threshold }).at(-1);
    assert.equal(savingsBillions, row.bottom60ReliefBillionsPerYear);
    assert.equal(savingsPerHousehold, row.perHouseholdReliefUsdPerYear);
  }
});

test("live model reproduces every annual output in the notebook snapshot", () => {
  for (const { overrides, series, id } of fixture.scenarios) {
    const actual = simulatePolicy(overrides);
    assert.equal(actual.length, series.length);
    series.forEach((expected, index) => {
      for (const [metric, value] of Object.entries(expected)) {
        assert.ok(Math.abs(actual[index][metric] - value) < 1e-9, `${id}, ${expected.year}, ${metric}`);
      }
    });
  }
});

test("matched restoration share preserves selective protection and scales broad impacts", () => {
  for (const share of [0, 0.5, 1]) {
    const { baseline, selective, broad } = taxComparison(share, 1.8);
    assert.equal(selective[0].debtToGdpPct, baseline[0].debtToGdpPct);
    assert.equal(selective[0].additionalTaxRevenue, 275 * share);
    assert.equal(broad[0].additionalTaxRevenue, 350 * share);
    assert.equal(selective[1].additionalTaxRevenue, 550 * share);
    assert.equal(broad[1].additionalTaxRevenue, 700 * share);
    assert.equal(selective[10].bottom60ReliefBillionsPerYear, 0);
    assert.equal(broad[10].bottom60ReliefBillionsPerYear, share === 0 ? 0 : -150 * share);
    assert.equal(broad[10].perHouseholdReliefUsdPerYear, share === 0 ? 0 : -150 * share * 1000 / 78);
    assert.ok(broad[10].effectiveRatePct <= baseline[10].effectiveRatePct);
    assert.deepEqual(selective.slice(1).map(({year}) => year), [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036]);
  }
  const higherGrowth = taxComparison(1, 3);
  assert.equal(higherGrowth.baseline[0].realGrowthPct, 3);
  assert.equal(higherGrowth.selective[0].realGrowthPct, 3);
  assert.ok(higherGrowth.broad[0].realGrowthPct < 3);
});

test("the glossary defines every model input, including policies that only affect outputs in pairs", async () => {
  const { policyGlossary } = await import("../src/data/policy-glossary.ts");
  const { policyLimits } = await import("../src/data/policy-model.ts");
  assert.deepEqual(Object.keys(policyGlossary).sort(), Object.keys(policyLimits).sort());
  const final = (inputs) => simulatePolicy(inputs).at(-1);
  assert.equal(final({ federal_zoning_preemption: 1 }).bottom60ReliefBillionsPerYear, 0);
  assert.equal(final({ federal_zoning_preemption: 1, federal_starter_home_capex: 250 }).bottom60ReliefBillionsPerYear, 180);
  assert.equal(final({ undistributed_profits_tax_rate: 0.35 }).realGrowthPct, final({}).realGrowthPct);
  assert.ok(Math.abs(final({ undistributed_profits_tax_rate: 0.35, open_market_buyback_ban: 1 }).realGrowthPct - 2.05) < 1e-9);
});

test("market rates respond at announcement and Treasury interest responds after refinancing", () => {
  const { baseline, selective } = taxComparison(1, 1.8);
  assert.equal(selective[0].debt, baseline[0].debt);
  assert.equal(selective[0].netInterest, baseline[0].netInterest);
  assert.ok(selective[0].tenYearTreasuryPct < baseline[0].tenYearTreasuryPct);
  assert.ok(selective[1].effectiveRatePct < baseline[1].effectiveRatePct);
  assert.ok(selective[10].mortgagePaymentSavingsReal > 0);
  for (const [index, row] of selective.entries()) {
    assert.equal(row.oneYearTreasuryPct, baseline[index].oneYearTreasuryPct);
    assert.ok(Math.abs(row.interestSavings - row.debtBalanceSavings - row.borrowingRateSavings) < 1e-9);
    assert.ok(Math.abs(row.interestSavings - (baseline[index].netInterest - row.netInterest)) < 1e-9);
    assert.ok(Math.abs(row.primaryDeficit + row.netInterest - row.totalDeficitBillions) < 1e-9);
    if (index) assert.ok(Math.abs(row.debt - selective[index - 1].debt - selective[index - 1].totalDeficitBillions) < 1e-9);
  }
});

test("no reform keeps all changes at zero and financing sensitivities work independently", () => {
  const { baseline, broad, selective } = taxComparison(0, 1.8, {confidenceBps: -20});
  assert.deepEqual(selective, baseline);
  assert.deepEqual(broad, baseline);
  const noMarketResponse = taxComparison(1, 1.8, {debtSensitivityBps: 0});
  const lowerPremium = taxComparison(1, 1.8, {debtSensitivityBps: 0, confidenceBps: -20});
  const higherPremium = taxComparison(1, 1.8, {debtSensitivityBps: 0, confidenceBps: 20});
  assert.equal(noMarketResponse.selective[10].borrowingRateSavings, 0);
  assert.ok(noMarketResponse.selective[10].debtBalanceSavings > 0);
  assert.ok(lowerPremium.selective[10].debt < noMarketResponse.selective[10].debt);
  assert.ok(higherPremium.selective[10].mortgagePaymentSavingsReal < 0);
  assert.deepEqual(lowerPremium.baseline, higherPremium.baseline);
});

test("tariff chapter separates the price level from a temporary inflation change", async () => {
  const { tariffComparison } = await import("../src/data/policy-model.ts");
  const { baseline, tariffs, tax, combined } = tariffComparison(1, 1);
  assert.equal(tariffs[0].tariffRevenueLoss, 0);
  assert.equal(tariffs[1].tariffRevenueLoss, 230);
  assert.equal(tariffs[2].tariffRevenueLoss, 230);
  assert.ok(tariffs[1].inflationPct < tariffs[2].inflationPct);
  assert.ok(tariffs[2].inflationPct < baseline[2].inflationPct);
  assert.equal(tariffs[3].inflationPct, baseline[3].inflationPct);
  const fullPriceRatio = (1.024 - 0.0045) / 1.024;
  assert.ok(Math.abs(tariffs[1].priceLevelChangePct - (fullPriceRatio ** (2 / 3) - 1) * 100) < 1e-9);
  assert.ok(Math.abs(tariffs[10].priceLevelChangePct - (fullPriceRatio - 1) * 100) < 1e-9);
  assert.equal(tariffs[1].tariffPurchasingPowerBillions, 60);
  assert.equal(tariffs[2].tariffPurchasingPowerBillions, 90);
  assert.equal(tariffs[10].tariffPurchasingPowerBillions, 90);
  assert.equal(tariffs[10].bottom60ReliefBillionsPerYear, 0);
  assert.equal(tariffs[0].netInterest, baseline[0].netInterest);
  assert.equal(combined[1].additionalTaxRevenue, 550);
  assert.equal(combined[1].tariffRevenueLoss, 230);
  assert.equal(tax[10].totalDeficitBillions, taxComparison(1, 1.8).selective[10].totalDeficitBillions);
  assert.notEqual(combined[10].totalDeficitBillions, tax[10].totalDeficitBillions + tariffs[10].totalDeficitBillions - baseline[10].totalDeficitBillions);
});

test("tariff controls scale independently and zero repeal matches each reference path", async () => {
  const { tariffComparison } = await import("../src/data/policy-model.ts");
  const { baseline, tariffs, tax, combined } = tariffComparison(0, 0);
  assert.deepEqual(tariffs, baseline);
  assert.deepEqual(combined, tax);
  assert.equal(tariffComparison(0.5, 0).tariffs[1].tariffRevenueLoss, 70);
  assert.equal(tariffComparison(0, 0.5).tariffs[1].tariffRevenueLoss, 45);
  assert.equal(tariffComparison(0.5, 0).tariffs[1].tariffPurchasingPowerBillions, 0);
});

test("working-family purchasing power counts household cash and basket savings once", async () => {
  const { tariffComparison } = await import("../src/data/policy-model.ts");
  const tax = taxComparison(1, 1.8);
  assert.equal(tax.baseline[1].householdPurchasingPowerReal, 0);
  assert.equal(tax.selective[1].householdPurchasingPowerReal, 0);
  assert.ok(tax.selective[1].mortgagePaymentSavingsReal > 0);
  assert.ok(Math.abs(tax.broad[1].householdPurchasingPowerReal - (-150 * 1000 / 78 / 1.024)) < 1e-9);

  const { tariffs, combined } = tariffComparison(1, 1);
  assert.ok(Math.abs(tariffs[1].householdPurchasingPowerReal - 60 * 1000 / 78) < 1e-9);
  assert.ok(Math.abs(tariffs[10].householdPurchasingPowerReal - 90 * 1000 / 78) < 1e-9);
  assert.equal(combined[10].householdPurchasingPowerReal, tariffs[10].householdPurchasingPowerReal);
  assert.ok(tariffs[10].mortgagePaymentSavingsReal < 0);
  assert.ok(combined[10].mortgagePaymentSavingsReal > 0);
});

test("housing capital buys the same number of dwellings at the same cost in both build scenarios", async () => {
  const { housingComparison } = await import("../src/data/policy-model.ts");
  for (const [capital, expectedDwellings] of [[0, 0], [200, 500_000], [250, 625_000]]) {
    const { baseline, construction, combined } = housingComparison(capital, 1);
    assert.deepEqual(combined.slice(1).map(row => row.year), Array.from({ length: 10 }, (_, index) => 2027 + index));
    for (const rows of [construction, combined]) {
      for (const row of rows) {
        assert.equal(row.fundedDwellings, expectedDwellings);
        assert.equal(row.annualCapitalBillions, capital);
        assert.equal(row.modeledHousingCostBillions, 0.35 * capital);
        assert.equal(row.modeledHousingCostBillions + row.potentiallyRecoverableBillions, capital);
      }
    }
    assert.ok(baseline.every(row => row.fundedDwellings === 0));
  }
});

test("housing keeps zero-input paths aligned and isolates the phased shelter savings", async () => {
  const { housingComparison } = await import("../src/data/policy-model.ts");
  for (const zoning of [0, 0.5, 1]) {
    const { baseline, construction, combined } = housingComparison(0, zoning);
    assert.deepEqual(construction, baseline);
    assert.deepEqual(combined, baseline);
  }
  const withoutZoning = housingComparison(200, 0);
  assert.deepEqual(withoutZoning.construction, withoutZoning.combined);
  const { baseline, construction, combined } = housingComparison(200, 1);
  assert.deepEqual(combined.slice(0, 5).map(row => Math.round(row.shelterSavingsPerHouseholdReal)), [0, 615, 1231, 1846, 1846]);
  assert.ok(construction.every(row => row.shelterSavingsPerHouseholdReal === 0));
  assert.ok(construction[10].inflationPct > baseline[10].inflationPct);
  assert.ok(combined[10].inflationPct < baseline[10].inflationPct);
  assert.ok(combined[10].realOutputChangePct > 0);
});
