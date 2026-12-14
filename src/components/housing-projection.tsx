"use client";

import { Box, Card, Heading, SimpleGrid, Slider, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import type { Data } from "plotly.js";
import { HOUSING_UNIT_COST_USD, HOUSEHOLDS_MILLIONS, housingComparison, policyLimits, type HousingProjectionRow } from "../data/policy-model";
import { ResponsiveChart, useChartPalette } from "./responsive-chart";
import { ProjectionChart, type ChartPath } from "./working-family-charts";

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const billions = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const columns = [
  ["shelterSavingsPerHouseholdReal", "Shelter savings per household", "2026 dollars", money],
  ["annualCapitalBillions", "Federal capital committed", "Billions of dollars", billions],
  ["fundedDwellings", "Dwellings the capital could fund", "Dwellings", whole],
  ["modeledHousingCostBillions", "Capital counted toward the deficit", "Billions of dollars", billions],
  ["potentiallyRecoverableBillions", "Capital treated as potentially recoverable", "Billions of dollars", billions],
  ["inflationPct", "Annual inflation", "Percent", percent],
  ["realOutputChangePct", "Real output versus baseline", "Percent difference", percent],
  ["totalDeficitBillions", "Modeled annual federal deficit", "Billions of dollars", billions],
  ["debt", "Modeled public debt", "Billions of dollars", billions],
  ["debtToGdpPct", "Modeled public debt relative to output", "Percent of economic output", percent],
] as const;

function FundingChart({ rows, costColor, recoverableColor }: {
  rows: HousingProjectionRow[];
  costColor: string;
  recoverableColor: string;
}) {
  const title = "Federal capital and dwellings it could fund";
  const data: Data[] = ([
    ["modeledHousingCostBillions", "Counted toward the deficit", costColor],
    ["potentiallyRecoverableBillions", "Treated as potentially recoverable", recoverableColor],
  ] as const).map(([field, name, color]) => ({
    type: "bar",
    name,
    x: rows.map(row => row.year),
    y: rows.map(row => row[field]),
    customdata: rows.map(row => [row.annualCapitalBillions, row.fundedDwellings]),
    marker: { color },
    hovertemplate: "%{fullData.name}: $%{y:,.2f} billion<br>Total capital: $%{customdata[0]:,.0f} billion<br>Dwellings this capital could fund: %{customdata[1]:,.0f}<extra></extra>",
  }));
  return (
    <Card.Root minW="0">
      <Card.Header pb="0"><Heading as="h3" size="md">{title}</Heading></Card.Header>
      <Card.Body px="2" pt="0">
        <ResponsiveChart label={title} data={data} layout={{
          barmode: "stack",
          xaxis: { dtick: 2, tickformat: "d", title: { text: "Projection year" }, automargin: true },
          yaxis: { title: { text: "Billions of dollars per year" }, automargin: true },
          legend: { orientation: "h", x: 0, y: -0.28 },
        }} />
      </Card.Body>
    </Card.Root>
  );
}

function HousingTable({ rows }: { rows: HousingProjectionRow[] }) {
  return (
    <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Scrollable housing projections">
      <Table.Root size="sm" striped minW="1260px">
        <Table.Caption captionSide="top">Housing investment with the selected zoning setting, 2027–2036</Table.Caption>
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
          {rows.map(row => (
            <Table.Row key={row.year}>
              <Table.Cell as="th" scope="row" fontWeight="semibold">{row.year}</Table.Cell>
              {columns.map(([key, , , format]) => (
                <Table.Cell key={key} textAlign="end" whiteSpace="nowrap">{format.format(row[key])}</Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}

export function HousingProjection() {
  const [capital, setCapital] = useState(200);
  const [zoning, setZoning] = useState(100);
  const { baseline, construction, combined } = housingComparison(capital, zoning / 100);
  const palette = useChartPalette();
  const paths: ChartPath<HousingProjectionRow>[] = [
    { name: "No new program", rows: baseline, color: palette.gray, dash: "dot" },
    { name: "Construction funding alone", rows: construction, color: palette.orange, dash: "dash" },
    { name: "Funding with selected zoning reform", rows: combined, color: palette.teal, dash: "solid" },
  ];
  const tableRows = combined.slice(1);
  const first = tableRows[0];

  return (
    <>
      <Stack as="section" aria-labelledby="housing-outcomes" gap="4" minW="0">
        <Heading as="h2" id="housing-outcomes" size="xl">What can we afford when we build more homes?</Heading>
        <Box as="ul" display="flex" flexWrap="wrap" gapX="5" gapY="2" listStyle="none" aria-label="Scenario chart legend">
          {paths.map(({ name, color, dash }) => (
            <Box as="li" key={name} display="flex" alignItems="center" gap="2" fontSize="sm">
              <Box aria-hidden="true" w="6" borderTopWidth="3px" borderTopColor={color}
                borderTopStyle={dash === "dot" ? "dotted" : dash === "dash" ? "dashed" : "solid"} />
              {name}
            </Box>
          ))}
        </Box>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" minW="0">
          <ProjectionChart title="Working-family purchasing power from lower housing costs"
            axis="2026 dollars per household per year" paths={paths} field="shelterSavingsPerHouseholdReal"
            hover="$%{y:,.0f} per household per year" dollarAxis projectionYearsOnly />
          <FundingChart rows={tableRows} costColor={palette.teal} recoverableColor={palette.blue} />
          <ProjectionChart title="Annual inflation rate" axis="Percent per year"
            paths={paths} field="inflationPct" hover="%{y:.2f}%" projectionYearsOnly />
          <ProjectionChart title="Modeled public debt relative to economic output" axis="Percent of economic output"
            paths={paths} field="debtToGdpPct" hover="%{y:.2f}%" projectionYearsOnly />
        </SimpleGrid>
        <Text color="fg.muted" fontSize="sm">
          The model estimates shelter savings for the lower 60% of U.S. households by income. We use income as a proxy because the notebook does not estimate this effect by net worth. We divide the group’s savings by an assumed {HOUSEHOLDS_MILLIONS} million households. Construction alone and the baseline share a zero savings line. The household measure counts shelter savings once and excludes changes in take-home pay, overall prices, and mortgage payments.
        </Text>
      </Stack>

      <Card.Root as="section" aria-labelledby="housing-controls">
        <Card.Body>
          <Stack gap="5">
            <Heading as="h2" id="housing-controls" size="xl">Set the investment and zoning assumptions</Heading>
            <Slider.Root min={0} max={policyLimits.federal_starter_home_capex} step={25}
              value={[capital]} onValueChange={({ value }) => setCapital(value[0])}
              getAriaValueText={({ value }) => `${value} billion dollars per year`} colorPalette="teal">
              <Slider.Label fontWeight="semibold">Annual federal housing investment</Slider.Label>
              <Slider.ValueText>{money.format(capital)} billion per year</Slider.ValueText>
              <Slider.Control><Slider.Track><Slider.Range /></Slider.Track><Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb></Slider.Control>
            </Slider.Root>
            <Slider.Root min={0} max={100} step={1} value={[zoning]} onValueChange={({ value }) => setZoning(value[0])}
              getAriaValueText={({ value }) => `${value}% of modeled zoning reform`} colorPalette="teal">
              <Slider.Label fontWeight="semibold">Strength of modeled zoning reform</Slider.Label>
              <Slider.ValueText>{zoning}%</Slider.ValueText>
              <Slider.Control><Slider.Track><Slider.Range /></Slider.Track><Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb></Slider.Control>
            </Slider.Root>
            <Text color="fg.muted" fontSize="sm">Zoning changes how strongly the model responds to construction funding. The percentage describes the strength of the assumption. Both construction scenarios use the same capital.</Text>
            <Box role="status" bg="bg.subtle" borderWidth="1px" borderRadius="lg" p="4">
              <Text fontWeight="semibold">{money.format(first.annualCapitalBillions)} billion per year could fund {whole.format(first.fundedDwellings)} dwellings</Text>
              <Text color="fg.muted" fontSize="sm">We use a fixed development cost of {money.format(HOUSING_UNIT_COST_USD)} per dwelling. This is what the budget could fund at that price. Actual starts and completions depend on project delivery.</Text>
            </Box>
          </Stack>
        </Card.Body>
      </Card.Root>

      <Stack as="section" aria-labelledby="housing-table" gap="3" minW="0">
        <Heading as="h2" id="housing-table" size="xl">Ten-year projection table</Heading>
        <HousingTable rows={tableRows} />
        <Text color="fg.muted" fontSize="sm">The model begins in 2026, when it first counts the capital cost. Charts and the table show 2027–2036. Shelter savings phase in over 2027–2029. Debt and real output are measured at the start of each year. Lower inflation can slow growth in the dollar value of output and move the debt ratio differently from the debt balance.</Text>
      </Stack>
    </>
  );
}
