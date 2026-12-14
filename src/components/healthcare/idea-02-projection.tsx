"use client";

import { Box, Card, Heading, NativeSelect, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import { HEALTHCARE_PRICE_YEAR, regulatedUtilityInsuranceModel } from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea02Projection() {
  const [efficiencyGainPct, setEfficiencyGainPct] = useState(5);
  const [insurerRetentionPct, setInsurerRetentionPct] = useState(35);
  const result = regulatedUtilityInsuranceModel(efficiencyGainPct, insurerRetentionPct);
  const palette = useChartPalette();
  const standard = result.tiers[0];
  const chartTitle = "Annual risk-adjusted benchmark allocation by patient tier";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Standard adult benchmark</Text>
            <Heading as="p" size="2xl" mt="1">{dollars.format(standard.annualBenchmark)} / yr</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative risk-adjusted core payment ({HEALTHCARE_PRICE_YEAR} dollars; 0% gain = baseline).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Returned to pool / households (1.0×)</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">{dollars.format(standard.returnedToPool)} / yr</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Net premium relief returned when care coordination lowers cost {efficiencyGainPct}% below benchmark.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Insurer regulated margin (1.0×)</Text>
            <Heading as="p" size="2xl" mt="1">{dollars.format(standard.insurerMargin)} / yr</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              {insurerRetentionPct}% shared-savings margin subject to clinical access and quality floors.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea02-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea02-controls" size="xl">Adjust care-management efficiency &amp; insurer retention</Heading>
        <PolicySlider
          label="Validated care-management efficiency gain below benchmark"
          value={efficiencyGainPct}
          min={0}
          max={12}
          step={1}
          onChange={setEfficiencyGainPct}
        />
        <Box>
          <label htmlFor="insurer-retention">Insurer shared-savings retention share</label>
          <NativeSelect.Root maxW="18rem" mt="2">
            <NativeSelect.Field
              id="insurer-retention"
              value={insurerRetentionPct}
              onChange={e => setInsurerRetentionPct(Number(e.currentTarget.value))}
            >
              <option value={20}>20% retained by insurer</option>
              <option value={35}>35% retained by insurer (default)</option>
              <option value={50}>50% retained by insurer</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
      </Stack>

      <Stack as="section" aria-labelledby="idea02-chart" gap="4" minW="0">
        <Heading as="h2" id="idea02-chart" size="xl">Risk-adjusted payment breakdown across enrollee tiers</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Expected care cost",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.expectedCareCost),
                  marker: { color: palette.blue },
                  hovertemplate: "%{x}<br>Care cost: $%{y:,.0f}/yr<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Savings returned to pool / households",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.returnedToPool),
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Returned to pool: $%{y:,.0f}/yr<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Insurer regulated shared-savings margin",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.insurerMargin),
                  marker: { color: palette.orange },
                  hovertemplate: "%{x}<br>Insurer margin: $%{y:,.0f}/yr<extra></extra>",
                },
              ]}
              layout={{
                barmode: "stack",
                yaxis: { title: { text: `Dollars per enrollee per year (${HEALTHCARE_PRICE_YEAR}$)` }, tickprefix: "$", automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.25 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Risk-adjusted tier allocation table">
          <Table.Root size="sm" striped minW="580px">
            <Table.Caption captionSide="top">Per-enrollee risk-adjusted benchmark conservation ({HEALTHCARE_PRICE_YEAR} dollars)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Patient risk tier</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Annual benchmark</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Expected care cost</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Returned to pool</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Insurer margin</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {result.tiers.map(row => (
                <Table.Row key={row.tier}>
                  <Table.Cell as="th" scope="row">{row.tier}</Table.Cell>
                  <Table.Cell textAlign="end">{dollars.format(row.annualBenchmark)}</Table.Cell>
                  <Table.Cell textAlign="end">{dollars.format(row.expectedCareCost)}</Table.Cell>
                  <Table.Cell textAlign="end" color="teal.fg">{dollars.format(row.returnedToPool)}</Table.Cell>
                  <Table.Cell textAlign="end">{dollars.format(row.insurerMargin)}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
