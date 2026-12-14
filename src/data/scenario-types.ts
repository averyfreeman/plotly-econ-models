export interface AnnualResult {
  year: number;
  debtToGdpPct: number;
  realGrowthPct: number;
  effectiveRatePct: number;
  bottom60ReliefBillionsPerYear: number;
  perHouseholdReliefUsdPerYear: number;
  totalDeficitBillions: number;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  overrides: Record<string, number>;
  series: AnnualResult[];
}

export interface ScenarioSnapshot {
  title: string;
  currency: string;
  units: Record<string, string>;
  provenance: {
    sourceArtifact: string;
    sourceCells: number[];
    modelPeriod: [number, number];
    snapshotDate: string;
    status: string;
  };
  assumptions: string[];
  scenarios: Scenario[];
}
