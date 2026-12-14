import rawSnapshot from "./scenarios.json";
import type { ScenarioSnapshot } from "./scenario-types";

export const snapshot = rawSnapshot as unknown as ScenarioSnapshot;
export const scenarios = snapshot.scenarios;
export const baselineScenario = scenarios.find(
  (scenario) => scenario.id === "baseline",
);

if (!baselineScenario) {
  throw new Error("Scenario snapshot must include the all-off baseline.");
}
