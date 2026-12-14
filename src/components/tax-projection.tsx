"use client";

import { Box, Card, Heading, Link, NativeSelect, SimpleGrid, Slider, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useChartPalette } from "./responsive-chart";
import { ScenarioSwitch } from "./scenario-switch";
import { ProjectionChart, WorkingFamilyCharts, type ChartPath } from "./working-family-charts";
import { DEFAULT_GROWTH_PCT, taxComparison, type TaxProjectionRow } from "../data/policy-model";

const formatDecimal = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const formatDollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const formatRate = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const budgetColumns = [
  ["additionalTaxRevenue", "Additional federal revenue", "Billions of dollars per year"],
  ["totalDeficitBillions", "Total federal deficit", "Billions of dollars per year"],
  ["debtToGdpPct", "Public debt as a share of gross domestic product", "Percent"],
  ["realGrowthPct", "Real economic growth", "Percent per year"],
  ["netInterest", "Federal interest outlays", "Billions of dollars per year"],
  ["interestSavings", "Federal interest savings compared with baseline", "Billions of dollars per year"],
  ["bottom60ReliefBillionsPerYear", "Change in after-tax income, all households in the group", "Billions of dollars per year"],
  ["perHouseholdReliefUsdPerYear", "Average change in after-tax income per household", "Dollars per year"],
  ["householdPurchasingPowerReal", "Working-family purchasing power per household", "2026 dollars per year"],
] as const;
const financingColumns = [
  ["oneYearTreasuryPct", "1-year Treasury yield", "Percent per year"],
  ["tenYearTreasuryPct", "10-year Treasury yield", "Percent per year"],
  ["effectiveRatePct", "Average rate on outstanding federal debt", "Percent per year"],
  ["debtBalanceSavings", "Interest savings from carrying less debt", "Billions of dollars per year"],
  ["borrowingRateSavings", "Interest savings from lower borrowing rates", "Billions of dollars per year"],
  ["mortgageRatePct", "New 30-year fixed mortgage rate", "Percent per year"],
  ["mortgagePaymentSavingsReal", "Annual cash freed up on example mortgage", "2026 dollars per year"],
] as const;
const loanColumns = [
  ["autoRatePct", "Five-year auto loan", "Percent per year"],
  ["personalRatePct", "Short-term personal loan", "Percent per year"],
  ["businessRatePct", "Variable-rate business loan", "Percent per year"],
] as const;
type TableColumn = readonly [Exclude<keyof TaxProjectionRow, "year">, string, string];

function ProjectionTable({ rows, columns, caption }: {
  rows: TaxProjectionRow[];
  columns: readonly TableColumn[];
  caption: string;
}) {
  return (
    <Box overflowX="auto" tabIndex={0} role="region" aria-label={caption} borderWidth="1px" borderRadius="lg">
      <Table.Root size="sm" striped minW={columns.length > 4 ? "960px" : "520px"}>
        <Table.Caption captionSide="top">{caption}</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader scope="col">Year</Table.ColumnHeader>
            {columns.map(([key, label, unit]) => (
              <Table.ColumnHeader key={key} scope="col" textAlign="end">
                {label}<Text as="span" display="block" fontWeight="normal">{unit}</Text>
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.slice(1).map((row) => (
            <Table.Row key={row.year}>
              <Table.Cell as="th" scope="row" fontWeight="semibold">{row.year}</Table.Cell>
              {columns.map(([key, , unit]) => (
                <Table.Cell key={key} textAlign="end" whiteSpace="nowrap">
                  {unit.startsWith("2026 dollars") || key === "perHouseholdReliefUsdPerYear"
                    ? formatDollars.format(row[key])
                    : unit.startsWith("Percent") ? formatRate.format(row[key]) : formatDecimal.format(row[key])}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}

function PercentSlider({ label, value, max, step, onChange }: { label: string; value: number; max: number; step: number; onChange: (value: number) => void }) {
  return (
    <Slider.Root min={0} max={max} step={step} value={[value]} onValueChange={({ value }) => onChange(value[0])}
      getAriaValueText={({ value }) => `${value}%`} colorPalette="teal">
      <Slider.Label fontWeight="semibold">{label}</Slider.Label>
      <Slider.ValueText>{Number(value.toFixed(1))}%</Slider.ValueText>
      <Slider.Control>
        <Slider.Track><Slider.Range /></Slider.Track>
        <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
  );
}

export function TaxProjection() {
  const [restoration, setRestoration] = useState(100);
  const [growth, setGrowth] = useState(DEFAULT_GROWTH_PCT);
  const [showBroad, setShowBroad] = useState(false);
  const [debtSensitivity, setDebtSensitivity] = useState(2);
  const [confidence, setConfidence] = useState(0);
  const { baseline, selective, broad } = taxComparison(restoration / 100, growth, {
    debtSensitivityBps: debtSensitivity, confidenceBps: confidence,
  });
  const palette = useChartPalette();

  // Both protected paths have identical household outcomes. Use one line for both.
  const paths: ChartPath[] = [
    { name: "Baseline with no restoration", rows: baseline, color: palette.gray, dash: "dot" },
    { name: "Selective restoration", rows: selective, color: palette.teal, dash: "solid" },
  ];
  const householdPaths = [{ ...paths[1], name: "Baseline and selective restoration" }];
  if (showBroad) {
    const broadPath: ChartPath = { name: "Broad restoration", rows: broad, color: palette.orange, dash: "dash" };
    paths.push(broadPath);
    householdPaths.push(broadPath);
  }
  const selected = showBroad ? broad : selective;
  const scenarioName = showBroad ? "Broad restoration" : "Selective restoration";
  const cumulativeInterestSavings = selected.slice(1).reduce((total, row) => total + row.interestSavings, 0);

  return (
    <>
      <Stack as="section" aria-labelledby="projection-heading" gap="4">
        <Heading as="h2" id="projection-heading" size="xl">What changes over ten years?</Heading>
        <Text color="fg.muted">The model starts in 2026. Each line uses the same assumed growth rate. Public debt includes federal debt held by investors and other holders outside the federal government.</Text>
        <Box as="ul" display="flex" flexWrap="wrap" gapX="5" gapY="2" m="0" p="0" listStyle="none" aria-label="Chart legend">
          {paths.map(({ name, color, dash }) => (
            <Box as="li" key={name} display="flex" alignItems="center" gap="2" fontSize="sm">
              <Box aria-hidden="true" w="6" borderTopWidth="3px" borderTopColor={color} borderTopStyle={dash === "dot" ? "dotted" : dash === "dash" ? "dashed" : "solid"} />
              {name}
            </Box>
          ))}
        </Box>
        <WorkingFamilyCharts paths={paths} householdPaths={householdPaths}
          scenarioNote="Selective restoration holds direct taxes flat for this group, so it shares the baseline’s zero line." />
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" minW="0">
          <ProjectionChart title="Public debt as a share of gross domestic product" axis="Percent of economic output"
            paths={paths} field="debtToGdpPct" hover="%{y:.1f}%" />
          <ProjectionChart title="10-year Treasury market yield" axis="Percent per year"
            paths={paths} field="tenYearTreasuryPct" hover="%{y:.2f}%" />
          <ProjectionChart title="Federal interest outlays" axis="Billions of dollars per year"
            paths={paths} field="netInterest" hover="$%{y:,.1f} billion per year" />
        </SimpleGrid>
        <Text color="fg.muted" fontSize="sm">Markets price changes in expected future borrowing when the news arrives. The 10-year yield can move in 2026, before the debt levels diverge. The interest bill responds as Treasury issues and refinances debt.</Text>
      </Stack>

      <Card.Root as="section" aria-labelledby="controls-heading">
        <Card.Body>
          <Stack gap="5">
            <Heading as="h2" id="controls-heading" size="xl">Adjust the proposal</Heading>
            <PercentSlider label="Share of modeled tax restoration" value={restoration} max={100} step={1} onChange={setRestoration} />
            <Text fontSize="sm" color="fg.muted">At this setting, selective restoration adds ${formatDecimal.format(selective[1].additionalTaxRevenue)} billion per year once it takes full effect. Broad restoration adds ${formatDecimal.format(broad[1].additionalTaxRevenue)} billion.</Text>
            <PercentSlider label="Assumed annual real economic growth" value={growth} max={4} step={0.1} onChange={setGrowth} />
            <Box as="details">
              <Box as="summary" cursor="pointer" fontWeight="semibold">Treasury market assumptions</Box>
              <Stack gap="3" mt="3">
                <Box>
                  <label htmlFor="debt-sensitivity">10-year yield response to expected debt</label>
                  <NativeSelect.Root maxW="18rem" my="2">
                    <NativeSelect.Field id="debt-sensitivity" value={debtSensitivity}
                      onChange={(event) => setDebtSensitivity(Number(event.currentTarget.value))}>
                      <option value={0}>0 basis points</option>
                      <option value={2}>2 basis points (central)</option>
                      <option value={4}>4 basis points (stronger)</option>
                    </NativeSelect.Field>
                    <NativeSelect.Indicator />
                  </NativeSelect.Root>
                  <Text color="fg.muted" fontSize="sm">For each percentage point that projected debt falls as a share of economic output, the 10-year yield falls by the selected number of basis points. One basis point equals 0.01 percentage points.</Text>
                </Box>
                <Slider.Root min={-25} max={25} step={5} value={[confidence]}
                  onValueChange={({ value }) => setConfidence(value[0])}
                  getAriaValueText={({ value }) => `${value} basis points`} colorPalette="teal">
                  <Slider.Label fontWeight="semibold">Additional investor confidence effect at full restoration</Slider.Label>
                  <Slider.ValueText>{confidence} basis points</Slider.ValueText>
                  <Slider.Control><Slider.Track><Slider.Range /></Slider.Track><Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb></Slider.Control>
                </Slider.Root>
                <Text color="fg.muted" fontSize="sm">Use negative values if investors demand a smaller premium to hold long-term Treasuries and positive values if they demand a larger one. This adjustment starts at zero and scales with the share of tax restoration. It captures only demand changes beyond the effect of projected debt.</Text>
              </Stack>
            </Box>
            <ScenarioSwitch checked={showBroad} onChange={setShowBroad}
              label="Compare broad restoration, including taxes on the lower 60% by income" />
            <Text fontSize="sm" color="fg.muted">Selective restoration holds taxes flat for this group. The broad comparison models what happens if we also restore their pre-cut tax treatment. Both paths use the same share of their own modeled revenue maximum.</Text>
          </Stack>
        </Card.Body>
      </Card.Root>

      <Stack as="section" aria-labelledby="table-heading" gap="3" minW="0">
        <Heading as="h2" id="table-heading" size="xl">Ten-year projection table</Heading>
        <Text role="status" color="fg.muted">Showing {scenarioName.toLowerCase()} at {restoration}% restoration and {Number(growth.toFixed(1))}% assumed growth.</Text>
        <Text color="fg.muted">Across 2027–2036, this scenario {cumulativeInterestSavings >= 0 ? "saves" : "adds"} {formatDecimal.format(Math.abs(cumulativeInterestSavings))} billion dollars in federal interest compared with the baseline.</Text>
        <ProjectionTable rows={selected} columns={budgetColumns} caption={`${scenarioName}, budget and household income, 2027–2036`} />
        <ProjectionTable rows={selected} columns={financingColumns} caption={`${scenarioName}, borrowing costs and mortgage example, 2027–2036`} />
        <Text color="fg.muted" fontSize="sm">We estimate the mortgage rate as the 10-year Treasury yield plus 2 percentage points. The calculation holds the purchase price and loan size fixed and excludes fees, taxes, and insurance. Existing fixed payments stay the same unless the borrower refinances.</Text>
        <Box as="details">
          <Box as="summary" cursor="pointer" fontWeight="semibold">Illustrative auto, personal, and business loan rates</Box>
          <Text color="fg.muted" fontSize="sm" my="3">We estimate a five-year Treasury benchmark between the 1-year and 10-year yields for auto loans. The personal example uses the 1-year Treasury yield and the variable business example uses the three-month Treasury rate. We add a fixed illustrative spread of 3 percentage points for auto and business loans or 8 for personal loans. Actual rates depend on the borrower and lender.</Text>
          <ProjectionTable rows={selected} columns={loanColumns} caption={`${scenarioName}, example new-loan rates, 2027–2036`} />
        </Box>
        <Box as="details">
          <Box as="summary" cursor="pointer" fontWeight="semibold">Rate, refinancing, and data assumptions</Box>
          <Stack gap="3" mt="3" fontSize="sm" color="fg.muted">
            <Text>The market-yield path starts with the November 30, 2026 Treasury curve. For 2027 onward we use the Budget Lab’s November 2026 10-year outlook. The 1-year reference adds the initial 0.32-percentage-point gap to that outlook’s three-month rate. We use the same short-rate path for every scenario. The 10-year scenario responds to the projected debt gap five years ahead, before interest savings. From 2032 onward it uses the final 2036 debt gap. <Link href="https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202611&type=daily_treasury_yield_curve" textDecoration="underline">Treasury rates</Link> · <Link href="https://charts.budgetlab.yale.edu/blsmm-november-2026-baseline/economic-outlook/" textDecoration="underline">Budget Lab outlook</Link> · <Link href="https://www.cbo.gov/system/files/2026-02/61257-KeyMethods.pdf" textDecoration="underline">Congressional Budget Office methods</Link></Text>
            <Text>The budget model starts from the notebook’s 4.1% average interest cost. We approximate when existing Treasury debt comes due using September 2026 maturity data. At each year end, we finance the deficit and replace maturing debt. We assume 25% of issuance is short-term and 75% locks in a rate for seven years. We use the 10-year yield change as a proxy for the change in that seven-year rate. Only the long-term share picks up the scenario’s 10-year yield change. We count those changes in interest outlays from the following year. <Link href="https://www.gao.gov/assets/900/891683.pdf" textDecoration="underline">Government Accountability Office maturity profile</Link></Text>
            <Text>Foreign investors bought about $490 billion of Treasury notes and bonds on net in 2024, $428 billion in 2025, and $360 billion in the 12 months through September 2026. Overall cross-border flows tracked by Treasury still showed a net inflow. We use these figures as market context. The optional confidence input changes yields directly. <Link href="https://home.treasury.gov/system/files/136/TIC-press-notice-Nov-2026.pdf" textDecoration="underline">Treasury cross-border flow data</Link></Text>
          </Stack>
        </Box>
      </Stack>
    </>
  );
}
