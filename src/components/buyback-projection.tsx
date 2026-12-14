"use client";

import { Box, Card, Heading, Stack, Table, Text } from "@chakra-ui/react";
import type { Data } from "plotly.js";
import { useState } from "react";
import { buybackComparison } from "../data/policy-model";
import { PolicySlider } from "./policy-slider";
import { ResponsiveChart, useChartPalette } from "./responsive-chart";

const amounts = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const columns = [
  ["dividendsBillions", "Dividends"],
  ["investmentBillions", "Business investment"],
  ["retainedBillions", "Cash kept by firms"],
  ["dividendReceiptsBillions", "Gross federal tax on added dividends"],
] as const;

export function BuybackProjection() {
  const [restriction, setRestriction] = useState(100);
  const [tax, setTax] = useState(35);
  const comparison = buybackComparison(restriction, tax);
  const scenarios = [
    { name: "Current rules", chartLabel: "Current rules", row: comparison.baseline },
    { name: "Buyback restriction", chartLabel: "Restriction", row: comparison.restriction },
    { name: "Restriction and retained-profit tax", chartLabel: "Restriction + tax", row: comparison.combined },
  ];
  const palette = useChartPalette();
  const colors = [palette.blue, palette.teal, palette.gray];
  const data: Data[] = columns.slice(0, 3).map(([field, name], index) => ({
    type: "bar",
    name,
    x: scenarios.map(({ chartLabel }) => chartLabel),
    y: scenarios.map(({ row }) => row[field]),
    marker: { color: colors[index] },
    hovertemplate: "%{x}<br>$%{y:,.2f} billion per year<extra>%{fullData.name}</extra>",
  }));

  return (
    <>
      <Stack as="section" aria-labelledby="buyback-outcomes" gap="4" minW="0">
        <Heading as="h2" id="buyback-outcomes" size="xl">Where could the money go?</Heading>
        <Card.Root>
          <Card.Body px="2" pt="0">
            <ResponsiveChart label="Where companies could redirect open-market buyback spending"
              data={data} layout={{
                barmode: "stack",
                xaxis: { automargin: true },
                yaxis: { title: { text: "Billions of dollars per year" }, automargin: true },
                showlegend: true,
                legend: { orientation: "h", x: 0, y: -0.24 },
                margin: { b: 96 },
              }} />
          </Card.Body>
        </Card.Root>
        <Text fontSize="sm" color="fg.muted">Current rules show zero because the chart measures cash redirected away from buybacks. The full restriction redirects an assumed $900 billion a year. With the tax off, the notebook sends 35% to dividends, 20% to investment, and 45% to retained cash. At the 35% tax setting, it sends half of that retained share to dividends and half to investment.</Text>
      </Stack>
      <Card.Root as="section" aria-labelledby="buyback-controls">
        <Card.Body>
          <Stack gap="4">
            <Heading as="h2" id="buyback-controls" size="xl">Set the buyback and tax assumptions</Heading>
            <PolicySlider label="Share of modeled buybacks we restrict" value={restriction} max={100} onChange={setRestriction} />
            <PolicySlider label="Tax rate on retained profits" value={tax} max={35} onChange={setTax} />
            <Text role="status">With both settings applied, firms redirect ${amounts.format(comparison.combined.investmentBillions)} billion a year to business investment.</Text>
          </Stack>
        </Card.Body>
      </Card.Root>
      <Stack as="section" aria-labelledby="buyback-table" gap="3" minW="0">
        <Heading as="h2" id="buyback-table" size="xl">Annual scenario comparison</Heading>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Scrollable buyback comparison">
          <Table.Root size="sm" striped minW="640px">
            <Table.Caption captionSide="top">Changes from current rules in billions of dollars per year</Table.Caption>
            <Table.Header><Table.Row>
              <Table.ColumnHeader scope="col">Scenario</Table.ColumnHeader>
              {columns.map(([key, label]) => <Table.ColumnHeader key={key} scope="col" textAlign="end">{label}</Table.ColumnHeader>)}
            </Table.Row></Table.Header>
            <Table.Body>
              {scenarios.map(({ name, row }) => (
                <Table.Row key={name}>
                  <Table.Cell as="th" scope="row">{name}</Table.Cell>
                  {columns.map(([key]) => <Table.Cell key={key} textAlign="end">{amounts.format(row[key])}</Table.Cell>)}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
        <Text fontSize="sm" color="fg.muted">We apply the notebook’s assumed 22% tax rate to additional dividends. A net revenue estimate would also need changes in buyback excise tax, capital gains tax, and any receipts from the proposed retained-profit tax. Here that last tax changes how firms allocate cash.</Text>
      </Stack>
    </>
  );
}
