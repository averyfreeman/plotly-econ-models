"use client";

import { Box, Card, Heading, SimpleGrid, Slider, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useChartPalette } from "./responsive-chart";
import { ScenarioSwitch } from "./scenario-switch";
import { ProjectionChart, WorkingFamilyCharts, type ChartPath } from "./working-family-charts";
import { tariffComparison, type TaxProjectionRow } from "../data/policy-model";

const signed = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2, signDisplay: "exceptZero" });
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0, signDisplay: "exceptZero" });

const chartMetrics = [
  { field: "realOutputChangePct", title: "Real economic output relative to the baseline", unit: "Percent difference" },
  { field: "debtToGdpPct", title: "Public debt relative to economic output", unit: "Percent of economic output" },
  { field: "inflationPct", title: "Annual inflation rate", unit: "Percent per year" },
  { field: "priceLevelChangePct", title: "Price level relative to the baseline", unit: "Percent difference" },
  { field: "tenYearTreasuryPct", title: "10-year Treasury yield", unit: "Percent per year" },
] as const;

const columns = [
  ["Working-family purchasing power per household", "2026 dollars", (row: TaxProjectionRow) => dollars.format(row.householdPurchasingPowerReal)],
  ["Cash freed up on example mortgage", "2026 dollars", (row: TaxProjectionRow) => dollars.format(row.mortgagePaymentSavingsReal)],
  ["Customs revenue lost", "Billions of dollars", (row: TaxProjectionRow) => signed.format(row.tariffRevenueLoss)],
  ["Federal revenue from tax restoration", "Billions of dollars", (row: TaxProjectionRow) => signed.format(row.additionalTaxRevenue)],
  ["Federal deficit", "Billions of dollars", (row: TaxProjectionRow) => signed.format(row.totalDeficitBillions)],
  ["Federal interest outlays", "Billions of dollars", (row: TaxProjectionRow) => signed.format(row.netInterest)],
  ["Deficit change vs. comparison", "Billions of dollars", (row: TaxProjectionRow, reference: TaxProjectionRow) => signed.format(row.totalDeficitBillions - reference.totalDeficitBillions)],
  ["Annual inflation", "Percent", (row: TaxProjectionRow) => signed.format(row.inflationPct)],
  ["Price level vs. baseline", "Percent difference", (row: TaxProjectionRow) => signed.format(row.priceLevelChangePct)],
  ["Real output vs. baseline at start of year", "Percent difference", (row: TaxProjectionRow) => signed.format(row.realOutputChangePct)],
  ["Illustrative basket savings per household", "2026 dollars", (row: TaxProjectionRow) => dollars.format(row.basketSavingsReal)],
] as const;

function RepealSlider({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <Slider.Root min={0} max={100} step={1} colorPalette="teal" value={[value]}
      onValueChange={({ value }) => onChange(value[0])} getAriaValueText={({ value }) => `${value}% of modeled repeal`}>
      <Slider.Label fontWeight="semibold">{label}</Slider.Label>
      <Slider.ValueText>{value}%</Slider.ValueText>
      <Slider.Control>
        <Slider.Track><Slider.Range /></Slider.Track>
        <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
  );
}

function deficitDifference(rows: TaxProjectionRow[], reference: TaxProjectionRow[]) {
  return rows.slice(1).reduce((total, row, index) => total + row.totalDeficitBillions - reference[index + 1].totalDeficitBillions, 0);
}

export function TariffProjection() {
  const [inputs, setInputs] = useState(100);
  const [goods, setGoods] = useState(100);
  const [includeTax, setIncludeTax] = useState(false);
  const { baseline, tariffs, tax, combined } = tariffComparison(inputs / 100, goods / 100);
  const palette = useChartPalette();
  const paths: ChartPath[] = [
    { name: "Baseline", rows: baseline, color: palette.gray, dash: "dot" },
    { name: "Tariff reform", rows: tariffs, color: palette.teal, dash: "solid" },
  ];
  if (includeTax) {
    paths.push(
      { name: "Tax restoration", rows: tax, color: palette.blue, dash: "dash" },
      { name: "Both policies", rows: combined, color: palette.orange, dash: "dashdot" },
    );
  }

  const selected = includeTax ? combined : tariffs;
  const comparison = includeTax ? tax : baseline;
  const selectedName = includeTax ? "Both policies" : "Tariff reform";
  const comparisonName = includeTax ? "tax restoration alone" : "the baseline";
  const cumulativeDelta = deficitDifference(selected, comparison);
  const packageDelta = deficitDifference(selected, baseline);

  return (
    <>
      <Stack gap="4" as="section" aria-labelledby="tariff-outcomes">
        <Heading as="h2" size="xl" id="tariff-outcomes">What changes when we remove broad tariffs?</Heading>
        <Box as="ul" display="flex" flexWrap="wrap" gapX="5" gapY="2" listStyle="none" aria-label="Chart legend">
          {paths.map(({ name, color, dash }) => (
            <Box key={name} as="li" display="flex" alignItems="center" gap="2" fontSize="sm">
              <Box aria-hidden="true" w="6" borderTopWidth="3px" borderTopColor={color}
                borderTopStyle={dash === "dot" ? "dotted" : dash === "solid" ? "solid" : "dashed"} />
              {name}
            </Box>
          ))}
        </Box>
        <WorkingFamilyCharts paths={paths} scenarioNote={includeTax
          ? "The tariff-only and combined lines overlap. Selective restoration holds this group’s direct taxes flat, while its borrowing-cost effect appears in the mortgage chart."
          : undefined} />
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" minW="0">
          {chartMetrics.map(({ field, title, unit }) =>
            <ProjectionChart key={field} title={title} axis={unit} paths={paths} field={field} hover="%{y:.2f}%" />)}
        </SimpleGrid>
        <Text color="fg.muted" fontSize="sm">We phase in lower prices over 2027 and 2028. From 2029 on, prices grow at the baseline rate from a lower starting point. The price-level chart tracks that gap. The real output chart measures the change in inflation-adjusted production at the start of each year.</Text>
      </Stack>

      <Card.Root as="section" aria-labelledby="tariff-controls">
        <Card.Body>
          <Stack gap="5">
            <Heading as="h2" id="tariff-controls" size="xl">Choose which tariffs to remove</Heading>
            <RepealSlider label="Share of modeled repeal on manufacturing inputs" value={inputs} onChange={setInputs} />
            <RepealSlider label="Share of modeled repeal on goods with few domestic substitutes" value={goods} onChange={setGoods} />
            <Text fontSize="sm" color="fg.muted">The percentages refer to the share of each repeal modeled here. They do not set statutory tariff rates.</Text>
            <ScenarioSwitch checked={includeTax} onChange={setIncludeTax} label="Add selective tax restoration" />
            <Text fontSize="sm" color="fg.muted">The switch adds the full selective proposal from Chapter 1 and compares both policies with tax restoration alone. The model recalculates household purchasing power, borrowing costs, output, and public finances together.</Text>
          </Stack>
        </Card.Body>
      </Card.Root>

      <Stack gap="3" as="section" aria-labelledby="tariff-table">
        <Heading as="h2" size="xl" id="tariff-table">Ten-year projection table</Heading>
        <Text role="status">
          {selectedName} change cumulative deficits by {signed.format(cumulativeDelta)} billion dollars compared with {comparisonName} over 2027 through 2036.
          {includeTax && ` Compared with the baseline, the combined package changes cumulative deficits by ${signed.format(packageDelta)} billion dollars.`}
        </Text>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Scrollable tariff projections">
          <Table.Root size="sm" striped minW="1200px">
            <Table.Caption captionSide="top">{selectedName}, 2027 through 2036. A positive deficit change means more borrowing.</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Year</Table.ColumnHeader>
                {columns.map(([label, unit]) => (
                  <Table.ColumnHeader key={label} scope="col" textAlign="end">
                    {label}<Text as="span" display="block" fontWeight="normal">{unit}</Text>
                  </Table.ColumnHeader>
                ))}
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {selected.slice(1).map((row, index) => (
                <Table.Row key={row.year}>
                  <Table.Cell as="th" scope="row" fontWeight="semibold">{row.year}</Table.Cell>
                  {columns.map(([label, , format]) => <Table.Cell key={label} textAlign="end">{format(row, comparison[index + 1])}</Table.Cell>)}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
        <Text color="fg.muted" fontSize="sm">Basket savings describe the modeled costs of goods with few domestic substitutes. The economy-wide price index covers some of the same savings, so we count the direct basket effect once in the household total.</Text>
      </Stack>
    </>
  );
}
