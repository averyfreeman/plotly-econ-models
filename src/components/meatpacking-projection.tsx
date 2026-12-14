"use client";

import { Box, Card, Heading, NativeSelect, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { HOUSEHOLDS_MILLIONS, meatpackingScenarios } from "../data/policy-model";
import { ResponsiveChart, useChartPalette } from "./responsive-chart";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function MeatpackingProjection() {
  const [threshold, setThreshold] = useState(4);
  const selected = meatpackingScenarios.find(row => row.threshold === threshold) ?? meatpackingScenarios[0];
  const palette = useChartPalette();
  const chartTitle = "Working-family grocery savings by concentration test";

  return (
    <>
      <Stack as="section" aria-labelledby="meatpacking-outcomes" gap="4" minW="0">
        <Heading as="h2" id="meatpacking-outcomes" size="xl">Where would a new processor enter?</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart label={chartTitle} data={[{
              type: "bar",
              x: meatpackingScenarios.map(row => row.threshold ? `Top ${row.threshold} firms` : "Off"),
              y: meatpackingScenarios.map(row => row.savingsPerHousehold),
              customdata: meatpackingScenarios.map(row => row.sectors.join(", ") || "No sectors"),
              marker: { color: meatpackingScenarios.map(row => row === selected ? palette.teal : palette.gray) },
              hovertemplate: "%{x}<br>%{customdata}<br>$%{y:,.0f} per household per year<extra></extra>",
            }]} layout={{
              yaxis: { title: { text: "Dollars per household per year" }, tickprefix: "$", automargin: true },
              xaxis: { type: "category", automargin: true },
              showlegend: false,
            }} />
          </Card.Body>
        </Card.Root>
        <Text fontSize="sm" color="fg.muted">The notebook applies a 60% combined market-share test. Each scenario checks whether the largest three, four, or five firms together reach that share. The sector mapping and savings are the notebook’s illustrative assumptions. The household figures average those savings across the lower 60% of households by income, using an assumed {HOUSEHOLDS_MILLIONS} million households. The notebook has no estimate by net worth.</Text>
      </Stack>

      <Stack as="section" aria-labelledby="meatpacking-controls" gap="3">
        <Heading as="h2" id="meatpacking-controls" size="xl">Compare the concentration tests</Heading>
        <Box>
          <label htmlFor="meatpacking-threshold">Firms included in the 60% market-share test</label>
          <NativeSelect.Root maxW="22rem" mt="2">
            <NativeSelect.Field id="meatpacking-threshold" value={threshold}
              onChange={event => setThreshold(Number(event.currentTarget.value))}>
              {meatpackingScenarios.map(row => <option key={row.threshold} value={row.threshold}>{row.label}</option>)}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
        <Text role="status">
          {selected.label} · Sectors that qualify in the notebook: {selected.sectors.join(", ") || "none"}.
          {" "}Illustrative annual savings: {dollars.format(selected.savingsPerHousehold)} per household in the lower 60% by income.
        </Text>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Scrollable meatpacking scenario comparison">
          <Table.Root size="sm" striped minW="590px">
            <Table.Caption captionSide="top">Notebook scenarios once a new processor is operating</Table.Caption>
            <Table.Header><Table.Row>
              <Table.ColumnHeader scope="col">Concentration test</Table.ColumnHeader>
              <Table.ColumnHeader scope="col">Qualifying sectors in the notebook</Table.ColumnHeader>
              <Table.ColumnHeader scope="col" textAlign="end">Group savings per year</Table.ColumnHeader>
              <Table.ColumnHeader scope="col" textAlign="end">Savings per household per year</Table.ColumnHeader>
            </Table.Row></Table.Header>
            <Table.Body>
              {meatpackingScenarios.map(row => (
                <Table.Row key={row.threshold} fontWeight={row === selected ? "semibold" : undefined}>
                  <Table.Cell as="th" scope="row">{row.label}{row === selected ? " (selected)" : ""}</Table.Cell>
                  <Table.Cell>{row.sectors.join(", ") || "None"}</Table.Cell>
                  <Table.Cell textAlign="end">${row.savingsBillions} billion</Table.Cell>
                  <Table.Cell textAlign="end">{dollars.format(row.savingsPerHousehold)}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
