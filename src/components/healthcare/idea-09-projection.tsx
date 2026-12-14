"use client";

import { Box, Card, Heading, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import {
  HEALTHCARE_PRICE_YEAR,
  outcomeContractModel,
  productiveCapitalInstruments,
} from "@/src/data/healthcare-model";

export function Idea09Projection() {
  const [validatedSavingsMillions, setValidatedSavingsMillions] = useState(250);
  const [investorUpsideSharePct, setInvestorUpsideSharePct] = useState(27);
  const result = outcomeContractModel(validatedSavingsMillions, investorUpsideSharePct);
  const palette = useChartPalette();
  const chartTitle = "$100M population-health outcome contract: risk sharing & savings split";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Payer &amp; public net savings</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              ${result.payerNetSavingsMillions.toFixed(0)}M
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Retained after investor payout on ${result.validatedSavingsMillions}M validated savings ({HEALTHCARE_PRICE_YEAR} dollars).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Total investor payout</Text>
            <Heading as="p" size="2xl" mt="1">${result.investorTotalPayoutMillions.toFixed(0)}M</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              On ${result.upfrontCapitalMillions}M upfront private prevention capital deployed.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Investor net profit / loss</Text>
            <Heading as="p" size="2xl" mt="1" color={result.investorNetProfitMillions >= 0 ? "teal.fg" : "orange.fg"}>
              {result.investorNetProfitMillions >= 0
                ? `+$${result.investorNetProfitMillions.toFixed(0)}M`
                : `-$${Math.abs(result.investorNetProfitMillions).toFixed(0)}M`}
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Investors absorb full downside shortfall when validated savings miss $100M principal.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea09-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea09-controls" size="xl">Test outcome-contract performance &amp; downside risk</Heading>
        <PolicySlider
          label="Independently validated expenditure reduction on $100M diabetes-prevention program"
          value={validatedSavingsMillions}
          min={40}
          max={320}
          step={10}
          format={v => `$${v}M validated savings`}
          onChange={setValidatedSavingsMillions}
        />
        <PolicySlider
          label="Investor share of validated savings above $100M principal"
          value={investorUpsideSharePct}
          min={15}
          max={60}
          step={1}
          onChange={setInvestorUpsideSharePct}
        />
      </Stack>

      <Stack as="section" aria-labelledby="idea09-chart" gap="4" minW="0">
        <Heading as="h2" id="idea09-chart" size="xl">Outcome-contract payout vs. payer savings</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[{
                type: "bar",
                x: [
                  "Upfront investor capital",
                  "Validated savings",
                  "Investor total payout",
                  "Investor net profit / loss",
                  "Payer / public net savings",
                ],
                y: [
                  result.upfrontCapitalMillions,
                  result.validatedSavingsMillions,
                  result.investorTotalPayoutMillions,
                  result.investorNetProfitMillions,
                  result.payerNetSavingsMillions,
                ],
                marker: {
                  color: [
                    palette.gray,
                    palette.blue,
                    palette.green,
                    result.investorNetProfitMillions >= 0 ? palette.green : palette.orange,
                    palette.teal,
                  ],
                },
                hovertemplate: "%{x}<br>$%{y:,.0f}M<extra></extra>",
              }]}
              layout={{
                yaxis: { title: { text: `Millions of ${HEALTHCARE_PRICE_YEAR} dollars` }, tickprefix: "$", ticksuffix: "M", automargin: true },
                xaxis: { type: "category", automargin: true },
                showlegend: false,
              }}
            />
          </Card.Body>
        </Card.Root>

        <Heading as="h2" size="xl" mt="2">Five productive healthcare capital instruments</Heading>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Productive healthcare capital instruments table">
          <Table.Root size="sm" striped minW="620px">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Instrument</Table.ColumnHeader>
                <Table.ColumnHeader scope="col">Productive capital use</Table.ColumnHeader>
                <Table.ColumnHeader scope="col">Return source</Table.ColumnHeader>
                <Table.ColumnHeader scope="col">Patient safeguard</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {productiveCapitalInstruments.map(row => (
                <Table.Row key={row.instrument}>
                  <Table.Cell as="th" scope="row" fontWeight="semibold">{row.instrument}</Table.Cell>
                  <Table.Cell>{row.capitalUse}</Table.Cell>
                  <Table.Cell>{row.returnSource}</Table.Cell>
                  <Table.Cell>{row.patientSafeguard}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
