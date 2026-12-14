import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const fixture = JSON.parse(
  await readFile(new URL("../src/data/scenarios.json", import.meta.url), "utf8"),
);

test("scenario snapshot has a baseline and distinct reproducible 2026–2036 paths", () => {
  assert.ok(Array.isArray(fixture.scenarios));
  assert.ok(fixture.scenarios.length >= 2);

  const baseline = fixture.scenarios.find((scenario) => scenario.id === "baseline");
  assert.ok(baseline, "baseline scenario is present");
  assert.equal(baseline.series.length, 11);
  assert.equal(baseline.series[0].year, 2026);
  assert.equal(baseline.series.at(-1).year, 2036);
  assert.equal(baseline.series[0].debtToGdpPct, 100.2);

  for (const scenario of fixture.scenarios) {
    assert.equal(scenario.series.length, 11, `${scenario.id} has eleven annual rows`);
    assert.deepEqual(
      scenario.series.map((row) => row.year),
      Array.from({ length: 11 }, (_, index) => 2026 + index),
    );
    for (const row of scenario.series) {
      for (const key of [
        "debtToGdpPct",
        "realGrowthPct",
        "effectiveRatePct",
        "bottom60ReliefBillionsPerYear",
        "perHouseholdReliefUsdPerYear",
        "totalDeficitBillions",
      ]) {
        assert.ok(Number.isFinite(row[key]), `${scenario.id} ${row.year} ${key} is finite`);
      }
    }
  }

  assert.notDeepEqual(
    fixture.scenarios.find((scenario) => scenario.id === "full-package").series,
    baseline.series,
  );
});
