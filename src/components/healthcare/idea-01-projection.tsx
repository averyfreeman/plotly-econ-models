"use client";

import { Box, Card, Heading, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import { ScenarioSwitch } from "@/src/components/scenario-switch";
import {
  HEALTHCARE_PRICE_YEAR,
  WORKING_FAMILY_HOUSEHOLDS_MILLIONS,
  allPayerNetworkModel,
} from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea01Projection() {
  const [ordinaryCapPct, setOrdinaryCapPct] = useState(155);
  const [ruralPrimaryBoost, setRuralPrimaryBoost] = useState(true);
  const result = allPayerNetworkModel(ordinaryCapPct, ruralPrimaryBoost);
  const palette = useChartPalette();
  const chartTitle = "Commercial reimbursement vs. all-payer schedule (% of Medicare)";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Working-family savings (income proxy)</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              {dollars.format(result.workingFamilySavingsPerHousehold)} / yr
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative annual pass-through per household (lower 60% by income, {WORKING_FAMILY_HOUSEHOLDS_MILLIONS}M households, {HEALTHCARE_PRICE_YEAR} dollars).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Net commercial hospital spend delta</Text>
            <Heading as="p" size="2xl" mt="1">-${result.commercialHospitalSavingsBillions.toFixed(1)}B / yr</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Weighted hospital ratio moves from {result.weightedBaselinePct.toFixed(0)}% to {result.weightedRegulatedPct.toFixed(0)}% of Medicare.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Dominant urban system trade-off</Text>
            <Heading as="p" size="2xl" mt="1" color="orange.fg">
              {result.dominantSystemRevenueDeltaPct.toFixed(1)}%
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative commercial rate compression for high-leverage hospital monopolies currently averaging 265% of Medicare.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea01-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea01-controls" size="xl">Adjust all-payer rate corridor</Heading>
        <PolicySlider
          label="Ordinary & urban hospital all-payer commercial cap (% of Medicare)"
          value={ordinaryCapPct}
          min={140}
          max={180}
          step={5}
          format={v => `${v}% of Medicare`}
          onChange={setOrdinaryCapPct}
        />
        <ScenarioSwitch
          checked={ruralPrimaryBoost}
          onChange={setRuralPrimaryBoost}
          label="Apply rural critical-access (205%) & primary-care (150%) stability boost"
        />
      </Stack>

      <Stack as="section" aria-labelledby="idea01-chart" gap="4" minW="0">
        <Heading as="h2" id="idea01-chart" size="xl">Baseline commercial prices vs. all-payer schedule</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Baseline commercial (illustrative)",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.baselinePctMedicare),
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Baseline: %{y}% of Medicare<extra></extra>",
                },
                {
                  type: "bar",
                  name: "All-payer regulated rate",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.regulatedPctMedicare),
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>All-payer: %{y}% of Medicare<extra></extra>",
                },
              ]}
              layout={{
                barmode: "group",
                yaxis: { title: { text: "% of Medicare reference rate" }, ticksuffix: "%", rangemode: "tozero", automargin: true },
                xaxis: { type: "category", automargin: true },
                shapes: [{
                  type: "line",
                  xref: "paper",
                  x0: 0,
                  x1: 1,
                  y0: 100,
                  y1: 100,
                  line: { color: palette.orange, width: 1.5, dash: "dash" },
                }],
                legend: { orientation: "h", y: -0.25 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="All-payer rate comparison table">
          <Table.Root size="sm" striped minW="540px">
            <Table.Caption captionSide="top">Illustrative commercial-to-Medicare ratios by provider tier ({HEALTHCARE_PRICE_YEAR} dollars; dashed line = 100% Medicare)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Provider tier</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Baseline (% Medicare)</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">All-payer (% Medicare)</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Change (pp)</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {result.tiers.map(row => (
                <Table.Row key={row.tier}>
                  <Table.Cell as="th" scope="row">{row.tier}</Table.Cell>
                  <Table.Cell textAlign="end">{row.baselinePctMedicare}%</Table.Cell>
                  <Table.Cell textAlign="end">{row.regulatedPctMedicare}%</Table.Cell>
                  <Table.Cell textAlign="end" color={row.deltaPctPoints < 0 ? "orange.fg" : "teal.fg"}>
                    {row.deltaPctPoints > 0 ? `+${row.deltaPctPoints}` : row.deltaPctPoints} pp
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
