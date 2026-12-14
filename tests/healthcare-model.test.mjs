import assert from "node:assert/strict";
import test from "node:test";
import {
  allPayerNetworkModel,
  canonicalBundleModel,
  healthcareModules,
  offPatentPrizeModel,
  outcomeContractModel,
  pbmTransparencyModel,
  pharmaAnnuityModel,
  regulatedUtilityInsuranceModel,
  simplifiedCodingModel,
  tieredPriorAuthModel,
  transitionDividendModel,
} from "../src/data/healthcare-model.ts";

test("healthcare module catalog lists all 10 idea modules in order", () => {
  assert.equal(healthcareModules.length, 10);
  healthcareModules.forEach((mod, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    assert.equal(mod.id, num);
    assert.equal(mod.href, `/healthcare/idea-${num}`);
    assert.equal(mod.docFile, `docs/healthcare-idea_${num}.md`);
  });
});

test("Idea 01 all-payer model lowers commercial hospital spend as cap tightens and exposes dominant-system loss", () => {
  const tighter = allPayerNetworkModel(145, true);
  const looser = allPayerNetworkModel(175, true);
  assert.ok(tighter.commercialHospitalSavingsBillions > looser.commercialHospitalSavingsBillions);
  assert.ok(tighter.workingFamilySavingsPerHousehold > looser.workingFamilySavingsPerHousehold);
  assert.ok(tighter.dominantSystemRevenueDeltaPct < 0);
  assert.ok(tighter.tiers.find(t => t.tier.includes("Rural"))?.regulatedPctMedicare > 195);
});

test("Idea 02 regulated utility insurance conserves 100% of risk-adjusted benchmark across all tiers", () => {
  const baseline = regulatedUtilityInsuranceModel(0, 35);
  for (const row of baseline.tiers) {
    assert.equal(row.expectedCareCost, row.annualBenchmark);
    assert.equal(row.returnedToPool, 0);
    assert.equal(row.insurerMargin, 0);
  }

  const improved = regulatedUtilityInsuranceModel(6, 35);
  for (const row of improved.tiers) {
    assert.ok(Math.abs(row.expectedCareCost + row.returnedToPool + row.insurerMargin - row.annualBenchmark) < 1e-9);
    assert.ok(row.returnedToPool > 0);
    assert.ok(row.insurerMargin > 0);
  }
});

test("Idea 03 canonical bundle eliminates surprise risk and compresses monotonically", () => {
  const zeroComp = canonicalBundleModel("knee-replacement", 0);
  const twentyComp = canonicalBundleModel("knee-replacement", 20);
  assert.equal(zeroComp.episodeSavings, zeroComp.surpriseEliminated);
  assert.ok(twentyComp.bundleTotal < zeroComp.bundleTotal);
  assert.ok(twentyComp.episodeSavings > zeroComp.episodeSavings);
});

test("Idea 04 simplified coding scales encounter savings monotonically and tracks transition roles", () => {
  const low = simplifiedCodingModel(30);
  const high = simplifiedCodingModel(65);
  assert.ok(high.totalAnnualSavingsBillions > low.totalAnnualSavingsBillions);
  assert.ok(high.estimatedAdminRolesInTransitionThousands > low.estimatedAdminRolesInTransitionThousands);
  assert.equal(low.rows[0].baselineBillingCost, 20);
  assert.equal(low.rows[2].baselineBillingCost, 215);
});

test("Idea 05 tiered prior authorization shares sum to 100% and surface low-value leakage trade-off", () => {
  for (const tierA of [75, 85, 92]) {
    const res = tieredPriorAuthModel(tierA, 48);
    const totalShare = res.tiers.reduce((sum, t) => sum + t.reformedSharePct, 0);
    assert.ok(Math.abs(totalShare - 100) < 1e-6);
    assert.ok(res.reformedAdminHoursPer1000 < res.baselineAdminHoursPer1000);
  }
  assert.ok(tieredPriorAuthModel(92, 48).lowValueLeakageIndexPct > tieredPriorAuthModel(75, 48).lowValueLeakageIndexPct);
});

test("Idea 06 PBM transparency increases net savings with higher equivalent substitution", () => {
  const lowSub = pbmTransparencyModel(15, 20);
  const highSub = pbmTransparencyModel(50, 20);
  assert.ok(highSub.reformedNetSavingsPerMember > lowSub.reformedNetSavingsPerMember);
  assert.ok(highSub.reformedPbmPerformanceBonus > lowSub.reformedPbmPerformanceBonus);
});

test("Idea 07 pharma innovation annuity expands patients treated and exposes direct federal outlay", () => {
  const res = pharmaAnnuityModel(80, 24);
  assert.ok(res.annuityPatientsTreatedThousands > res.monopolyPatientsTreatedThousands);
  assert.equal(res.annuity12YrFederalOutlayBillions, 24);
  assert.ok(res.annualPerPatientAnnuityMarginalCost < res.annualPerPatientMonopolyCost);
});

test("Idea 08 off-patent discovery prize protects public budget on failed trials and scales with success rate", () => {
  const lowSuccess = offPatentPrizeModel(10, 20);
  const highSuccess = offPatentPrizeModel(35, 20);
  assert.ok(lowSuccess.investorNetReturnBillions < 0); // investor absorbs downside when only 1 of 10 succeeds
  assert.ok(highSuccess.investorNetReturnBillions > 0);
  assert.ok(highSuccess.netPublicAndHouseholdSavingsBillions > lowSuccess.netPublicAndHouseholdSavingsBillions);
});

test("Idea 09 outcome contract conserves validated savings and imposes investor downside on shortfall", () => {
  const shortfall = outcomeContractModel(70, 27);
  assert.equal(shortfall.investorNetProfitMillions, -30);
  assert.equal(shortfall.payerNetSavingsMillions, 0);

  const success = outcomeContractModel(250, 26.67);
  assert.ok(Math.abs(success.investorTotalPayoutMillions + success.payerNetSavingsMillions - 250) < 1e-6);
  assert.ok(success.investorNetProfitMillions > 39 && success.investorNetProfitMillions < 41);
  assert.ok(success.payerNetSavingsMillions > 109 && success.payerNetSavingsMillions < 111);
});

test("Idea 10 declining transition dividend conserves 100% of savings every year and tapers incumbent share to 0", () => {
  for (const sunset of [5, 8, 10]) {
    const rows = transitionDividendModel(250, sunset);
    assert.equal(rows.length, 10);
    for (const row of rows) {
      assert.ok(Math.abs(row.totalBillions - 250) < 1e-9);
      assert.ok(row.consumersEmployersBillions >= 100 - 1e-9);
    }
    assert.ok(Math.abs(rows[0].providerTransitionBillions - 37.5) < 1e-9);
    assert.ok(Math.abs(rows[0].insurerPbmTransitionBillions - 37.5) < 1e-9);
    assert.equal(rows[sunset - 1].providerTransitionBillions, 0);
    assert.equal(rows[sunset - 1].insurerPbmTransitionBillions, 0);
    assert.ok(rows[9].consumersEmployersBillions > rows[0].consumersEmployersBillions);
  }
});
